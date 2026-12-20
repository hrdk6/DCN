import React, { useState, useMemo, useCallback } from 'react';
import * as THREE from 'three';
import { ThreeCanvas, ThreeSceneContext } from './ThreeCanvas';

function mod2Div(dividend: string, divisor: string) {
  const arr = dividend.split('').map(Number);
  const div = divisor.split('').map(Number);
  const k = div.length;
  const steps: { pos: number; quotientBit: number; windowBefore: string; xorUsed: string; windowAfter: string }[] = [];

  for (let i = 0; i <= arr.length - k; i++) {
    const q = arr[i];
    const before = arr.slice(i, i + k).join('');
    const xorBits = q === 1 ? div : new Array(k).fill(0);
    for (let j = 0; j < k; j++) {
      arr[i + j] = arr[i + j] ^ xorBits[j];
    }
    const after = arr.slice(i, i + k).join('');
    steps.push({
      pos: i,
      quotientBit: q,
      windowBefore: before,
      xorUsed: xorBits.join(''),
      windowAfter: after,
    });
  }
  const remainder = arr.slice(arr.length - (k - 1)).join('');
  return { remainder, steps };
}

export const Lab5ErrorControlLab: React.FC = () => {
  const [dataword, setDataword] = useState('1001');
  const [divisor, setDivisor] = useState('1011');
  const [flipBitIdx, setFlipBitIdx] = useState<number | null>(null);
  const [checksumInputs, setChecksumInputs] = useState('7, 11, 12, 0, 6');

  const safeData = useMemo(() => {
    const s = dataword.replace(/[^01]/g, '').slice(0, 8);
    return s.length >= 2 ? s : '1001';
  }, [dataword]);

  const safeDiv = useMemo(() => {
    const s = divisor.replace(/[^01]/g, '').slice(0, 5);
    return s.length >= 3 && s[0] === '1' && s[s.length - 1] === '1' ? s : '1011';
  }, [divisor]);

  const crcResult = useMemo(() => {
    const zeros = '0'.repeat(safeDiv.length - 1);
    const augmented = safeData + zeros;
    const enc = mod2Div(augmented, safeDiv);
    const codeword = safeData + enc.remainder;
    const receivedArr = codeword.split('');
    if (flipBitIdx !== null && flipBitIdx >= 0 && flipBitIdx < receivedArr.length) {
      receivedArr[flipBitIdx] = receivedArr[flipBitIdx] === '1' ? '0' : '1';
    }
    const received = receivedArr.join('');
    const dec = mod2Div(received, safeDiv);
    const hasError = dec.remainder.includes('1');
    return { augmented, enc, codeword, received, dec, hasError };
  }, [safeData, safeDiv, flipBitIdx]);

  // 4-bit 1's complement Checksum calculation (Forouzan Ch 10.4 classic example: 7, 11, 12, 0, 6)
  const checksumCalc = useMemo(() => {
    const nums = checksumInputs
      .split(/[,\s]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && n >= 0 && n <= 15)
      .slice(0, 8);
    const list = nums.length > 0 ? nums : [7, 11, 12, 0, 6];
    const sum = list.reduce((a, b) => a + b, 0);
    // Wrap 4-bit carries (modulo 15 one's complement wrap)
    let wrapped = sum;
    while (wrapped > 15) {
      wrapped = (wrapped & 0xf) + (wrapped >> 4);
    }
    const checksum = (~wrapped) & 0xf;
    const rxTotal = sum + checksum;
    let rxWrapped = rxTotal;
    while (rxWrapped > 15) {
      rxWrapped = (rxWrapped & 0xf) + (rxWrapped >> 4);
    }
    const rxComplement = (~rxWrapped) & 0xf;
    return { list, sum, wrapped, checksum, rxTotal, rxWrapped, rxComplement };
  }, [checksumInputs]);

  // 3D Bitstream & Error Detector Bar visualization
  const buildScene = useCallback(
    ({ scene, setTarget }: ThreeSceneContext) => {
      setTarget(0, 0, 0);
      const grid = new THREE.GridHelper(16, 16, '#1E3A5F', '#0F1F36');
      grid.position.y = -2.0;
      scene.add(grid);

      const cw = crcResult.codeword;
      const rx = crcResult.received;
      const n = cw.length;
      const gap = 1.05;
      const startX = -((n - 1) * gap) / 2;

      const bitMeshes: THREE.Mesh[] = [];
      for (let i = 0; i < n; i++) {
        const isRedundant = i >= safeData.length;
        const isFlipped = flipBitIdx === i;
        const val = rx[i] === '1';

        const h = val ? 1.5 : 0.45;
        const col = isFlipped ? '#EF4444' : isRedundant ? '#FBBF24' : '#38BDF8';
        const mesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.65, h, 0.65),
          new THREE.MeshStandardMaterial({
            color: col,
            emissive: col,
            emissiveIntensity: isFlipped ? 0.85 : 0.35,
            roughness: 0.3,
          })
        );
        mesh.position.set(startX + i * gap, h / 2 - 1.2, 0);
        scene.add(mesh);
        bitMeshes.push(mesh);
      }

      // Syndrome ring above codeword: Green if syndrome == 000, Red pulsing if error detected!
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.15, 0.08, 14, 48),
        new THREE.MeshStandardMaterial({
          color: crcResult.hasError ? '#EF4444' : '#2DD4BF',
          emissive: crcResult.hasError ? '#DC2626' : '#0D9488',
          emissiveIntensity: 0.85,
        })
      );
      ring.position.set(0, 1.35, 0);
      scene.add(ring);

      return (elapsed: number) => {
        ring.rotation.y = elapsed * 1.1;
        ring.rotation.x = Math.sin(elapsed * 0.9) * 0.35;
        bitMeshes.forEach((m, idx) => {
          if (flipBitIdx === idx) {
            m.scale.setScalar(1 + Math.sin(elapsed * 8) * 0.09);
          }
        });
      };
    },
    [crcResult, safeData.length, flipBitIdx]
  );

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#1E3250] bg-[#08111F] text-white">
      <div className="border-b border-[#1E3250] bg-[#0D1A2D] px-4 py-3">
        <h4 className="font-display text-sm font-semibold text-white">
          Interactive 3D Lab: Live CRC Binary Division &amp; 1&apos;s-Complement Checksum Engine
        </h4>
        <p className="text-xs text-slate-400">
          Enter any exam dataword &amp; divisor, click any transmitted bit to inject a channel error, and verify exact XOR division steps
        </p>
      </div>

      <div className="grid gap-4 border-b border-[#1E3250] bg-[#0C1728] px-4 py-3 text-xs lg:grid-cols-2">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-1.5">
            <span className="text-slate-300">Dataword:</span>
            <input
              type="text"
              value={dataword}
              onChange={(e) => {
                setDataword(e.target.value.replace(/[^01]/g, '').slice(0, 8));
                setFlipBitIdx(null);
              }}
              className="w-24 rounded border border-[#2B4368] bg-[#08111F] px-2 py-1 font-mono-tech text-sky-300"
            />
          </label>
          <label className="flex items-center gap-1.5">
            <span className="text-slate-300">Divisor G(x):</span>
            <input
              type="text"
              value={divisor}
              onChange={(e) => {
                setDivisor(e.target.value.replace(/[^01]/g, '').slice(0, 5));
                setFlipBitIdx(null);
              }}
              className="w-20 rounded border border-[#2B4368] bg-[#08111F] px-2 py-1 font-mono-tech text-amber-300"
            />
          </label>
          <button
            type="button"
            onClick={() => setFlipBitIdx(null)}
            className="rounded bg-[#162742] px-2.5 py-1 text-slate-200 hover:bg-[#1E3658]"
          >
            Clear Bit Error
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-slate-400">Click any bit to corrupt:</span>
          {crcResult.received.split('').map((b, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setFlipBitIdx(flipBitIdx === i ? null : i)}
              className={`h-7 w-7 rounded font-mono-tech text-sm font-bold transition-colors ${
                flipBitIdx === i
                  ? 'border border-red-400 bg-red-600 text-white'
                  : i >= safeData.length
                  ? 'border border-amber-500/40 bg-amber-500/15 text-amber-300'
                  : 'border border-sky-500/40 bg-sky-500/15 text-sky-300'
              }`}
              title={i >= safeData.length ? 'CRC Remainder Bit' : 'Dataword Bit'}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      <ThreeCanvas
        height={240}
        initialRadius={9.5}
        initialTheta={0.22}
        initialPhi={1.2}
        autoRotateSpeed={0.05}
        onBuildScene={buildScene}
        deps={[crcResult, flipBitIdx]}
      />

      <div className="grid gap-4 border-t border-[#1E3250] bg-[#0D1A2D] p-4 text-xs lg:grid-cols-2">
        <div className="rounded-lg border border-[#1E3250] bg-[#08111F] p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-semibold text-sky-300">Sender CRC Encoding (Modulo-2 XOR)</span>
            <span className="font-mono-tech text-amber-300">
              Codeword = {safeData}
              <span className="underline">{crcResult.enc.remainder}</span>
            </span>
          </div>
          <div className="space-y-1 font-mono-tech text-[11px] text-slate-300">
            <div>Augmented Dataword: {crcResult.augmented} ÷ {safeDiv}</div>
            {crcResult.enc.steps.map((st, idx) => (
              <div key={idx} className="text-slate-400">
                Step {idx + 1} (q={st.quotientBit}): {st.windowBefore} ⊕ {st.xorUsed} → <span className="text-teal-300">{st.windowAfter}</span>
              </div>
            ))}
            <div className="pt-1 font-semibold text-amber-300">
              CRC Remainder = {crcResult.enc.remainder} · Receiver Syndrome = {crcResult.dec.remainder}{' '}
              {crcResult.hasError ? (
                <span className="ml-1 rounded bg-red-500/20 px-1.5 py-0.5 text-red-300">ERROR DETECTED → DISCARD</span>
              ) : (
                <span className="ml-1 rounded bg-teal-500/20 px-1.5 py-0.5 text-teal-300">ZERO SYNDROME → ACCEPT</span>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[#1E3250] bg-[#08111F] p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-teal-300">4-Bit 1&apos;s-Complement Checksum Verifier</span>
            <input
              type="text"
              value={checksumInputs}
              onChange={(e) => setChecksumInputs(e.target.value)}
              className="w-40 rounded border border-[#2B4368] bg-[#0D1A2D] px-2 py-0.5 font-mono-tech text-xs text-white"
              title="Enter 4-bit integers 0..15 separated by commas"
            />
          </div>
          <div className="space-y-1 font-mono-tech text-[11px] text-slate-300">
            <div>Data items: [{checksumCalc.list.join(', ')}] → Raw Sum = {checksumCalc.sum} ({checksumCalc.sum.toString(2)})</div>
            <div>Wrapped 4-bit Sum = {checksumCalc.wrapped} ({checksumCalc.wrapped.toString(2).padStart(4, '0')})</div>
            <div className="text-amber-300">
              Sender Checksum (1&apos;s complement) = 15 − {checksumCalc.wrapped} = <strong>{checksumCalc.checksum}</strong> ({checksumCalc.checksum.toString(2).padStart(4, '0')})
            </div>
            <div className="text-teal-300">
              Receiver Sum ({checksumCalc.sum} + {checksumCalc.checksum} = {checksumCalc.rxTotal}) → Wrapped = {checksumCalc.rxWrapped} (1111) → Complement = <strong>{checksumCalc.rxComplement} (0000 → ACCEPT!)</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
