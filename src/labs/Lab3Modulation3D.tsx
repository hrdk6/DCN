import React, { useState, useCallback, useMemo } from 'react';
import * as THREE from 'three';
import { ThreeCanvas, ThreeSceneContext } from './ThreeCanvas';

type ModBenchMode = 'line' | 'pcm' | 'd2a';
type LineScheme =
  | 'unipolar-nrz'
  | 'polar-nrz-l'
  | 'polar-nrz-i'
  | 'polar-rz'
  | 'manchester'
  | 'diff-manchester'
  | 'bipolar-ami'
  | 'pseudoternary';
type D2AScheme = 'ask' | 'bfsk' | 'bpsk' | 'qpsk' | 'qam16';

/**
 * Generates exact half-bit voltage levels matching the attached U-2_GCR.ppt Forouzan conventions:
 * - Unipolar NRZ: 0 -> 0, 1 -> +1
 * - Polar NRZ-L: 0 -> +1, 1 -> -1
 * - Polar NRZ-I: 0 -> no transition, 1 -> invert (starts at +1)
 * - Polar RZ: 0 -> (-1, 0), 1 -> (+1, 0)
 * - Manchester (IEEE 802.3): 0 -> (+1, -1), 1 -> (-1, +1)
 * - Diff Manchester: mid-bit always transitions; next bit 0 -> invert at start, next bit 1 -> no inversion at start
 * - Bipolar AMI: 0 -> 0, 1 -> alternating +1 / -1
 * - Pseudoternary: 1 -> 0, 0 -> alternating +1 / -1
 */
export function encodeLineCode(bitsStr: string, scheme: LineScheme): [number, number][] {
  const bits = bitsStr
    .replace(/[^01]/g, '')
    .split('')
    .map((b) => (b === '1' ? 1 : 0));
  const out: [number, number][] = [];
  let level = 1; // assuming positive initial logic as in slides
  let alt = 1;

  for (const b of bits) {
    switch (scheme) {
      case 'unipolar-nrz':
        out.push(b === 1 ? [1, 1] : [0, 0]);
        break;
      case 'polar-nrz-l':
        out.push(b === 0 ? [1, 1] : [-1, -1]);
        break;
      case 'polar-nrz-i':
        if (b === 1) level = -level;
        out.push([level, level]);
        break;
      case 'polar-rz':
        out.push(b === 1 ? [1, 0] : [-1, 0]);
        break;
      case 'manchester':
        out.push(b === 0 ? [1, -1] : [-1, 1]);
        break;
      case 'diff-manchester': {
        if (b === 0) level = -level; // transition at start for 0
        const first = level;
        const second = -level;
        level = second; // end level for next bit reference
        out.push([first, second]);
        break;
      }
      case 'bipolar-ami':
        if (b === 0) out.push([0, 0]);
        else {
          out.push([alt, alt]);
          alt = -alt;
        }
        break;
      case 'pseudoternary':
        if (b === 1) out.push([0, 0]);
        else {
          out.push([alt, alt]);
          alt = -alt;
        }
        break;
    }
  }
  return out;
}

const LINE_META: Record<LineScheme, { name: string; rule: string; r: string; bmin: string; sync: string }> = {
  'unipolar-nrz': { name: 'Unipolar NRZ', rule: '0 → 0 V, 1 → +V (high DC component, poor sync)', r: '1', bmin: 'N/2', sync: 'Poor' },
  'polar-nrz-l': { name: 'Polar NRZ-L', rule: '0 → +V, 1 → −V (Forouzan convention)', r: '1', bmin: 'N/2', sync: 'Poor on long 0s/1s' },
  'polar-nrz-i': { name: 'Polar NRZ-I', rule: '0 → No transition, 1 → Invert level (immune to polarity swap)', r: '1', bmin: 'N/2', sync: 'Poor on long 0s only' },
  'polar-rz': { name: 'Polar RZ', rule: '0 → −V to 0 at mid-bit, 1 → +V to 0 at mid-bit (no DC)', r: '1/2', bmin: 'N', sync: 'Self-synchronizing' },
  manchester: { name: 'Manchester (IEEE 802.3)', rule: '0 → +V to −V, 1 → −V to +V at mid-bit', r: '1/2', bmin: 'N (2× NRZ)', sync: 'Self-sync, no DC' },
  'diff-manchester': { name: 'Differential Manchester', rule: 'Always mid-bit transition; 0 → start inversion, 1 → no start inversion', r: '1/2', bmin: 'N (2× NRZ)', sync: 'Self-sync, no DC' },
  'bipolar-ami': { name: 'Bipolar AMI', rule: '0 → 0 V, 1 → alternating +V / −V (no DC component)', r: '1', bmin: 'N/2', sync: 'Poor on long 0s' },
  pseudoternary: { name: 'Pseudoternary', rule: '1 → 0 V, 0 → alternating +V / −V (no DC component)', r: '1', bmin: 'N/2', sync: 'Poor on long 1s' },
};

export const Lab3Modulation3D: React.FC = () => {
  const [bench, setBench] = useState<ModBenchMode>('line');
  const [bitString, setBitString] = useState('01001101');
  const [lineScheme, setLineScheme] = useState<LineScheme>('manchester');
  const [pcmLevels, setPcmLevels] = useState<4 | 8 | 16>(8);
  const [d2aScheme, setD2aScheme] = useState<D2AScheme>('qpsk');

  const safeBits = useMemo(() => {
    const clean = bitString.replace(/[^01]/g, '').slice(0, 12);
    return clean.length >= 2 ? clean : '01001101';
  }, [bitString]);

  const encoded = useMemo(() => encodeLineCode(safeBits, lineScheme), [safeBits, lineScheme]);

  const nb = Math.log2(pcmLevels);
  const pcmSnr = (6.02 * nb + 1.76).toFixed(2);
  const pcmDelta = (40 / pcmLevels).toFixed(2);

  const buildScene = useCallback(
    ({ scene, setTarget }: ThreeSceneContext) => {
      setTarget(0, 0, 0);
      const grid = new THREE.GridHelper(18, 18, '#1E3A5F', '#0F1F36');
      grid.position.y = -2.2;
      scene.add(grid);

      if (bench === 'line') {
        const n = encoded.length;
        const bitW = Math.min(1.25, 10.2 / n);
        const startX = -(n * bitW) / 2;

        // Zero axis bar
        const axis = new THREE.Mesh(
          new THREE.BoxGeometry(n * bitW + 0.8, 0.04, 0.06),
          new THREE.MeshBasicMaterial({ color: '#64748B' })
        );
        scene.add(axis);

        // Vertical bit boundary guides
        for (let i = 0; i <= n; i++) {
          const x = startX + i * bitW;
          const vLine = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([
              new THREE.Vector3(x, -1.7, -0.35),
              new THREE.Vector3(x, 1.7, -0.35),
            ]),
            new THREE.LineBasicMaterial({ color: '#1E3A5F' })
          );
          scene.add(vLine);
        }

        // Build 3D extruded ribbon segments
        const ribbonMat = new THREE.MeshStandardMaterial({
          color: '#2DD4BF',
          emissive: '#0D9488',
          emissiveIntensity: 0.45,
          roughness: 0.25,
        });
        const vEdgeMat = new THREE.MeshStandardMaterial({
          color: '#38BDF8',
          emissive: '#0284C7',
          emissiveIntensity: 0.5,
        });

        let prevY: number | null = null;
        const trackPoints: THREE.Vector3[] = [];

        encoded.forEach(([h1, h2], i) => {
          const x0 = startX + i * bitW;
          const xm = x0 + bitW / 2;
          const x1 = x0 + bitW;
          const y1 = h1 * 1.25;
          const y2 = h2 * 1.25;

          // Transition from previous bit
          if (prevY !== null && prevY !== y1) {
            const h = Math.abs(y1 - prevY);
            const riser = new THREE.Mesh(new THREE.BoxGeometry(0.08, h + 0.08, 0.45), vEdgeMat);
            riser.position.set(x0, (prevY + y1) / 2, 0);
            scene.add(riser);
          }

          // First half horizontal bar
          const b1 = new THREE.Mesh(new THREE.BoxGeometry(bitW / 2, 0.1, 0.45), ribbonMat);
          b1.position.set((x0 + xm) / 2, y1, 0);
          scene.add(b1);

          // Mid-bit transition
          if (y1 !== y2) {
            const h = Math.abs(y2 - y1);
            const midRiser = new THREE.Mesh(new THREE.BoxGeometry(0.08, h + 0.08, 0.45), vEdgeMat);
            midRiser.position.set(xm, (y1 + y2) / 2, 0);
            scene.add(midRiser);
          }

          // Second half horizontal bar
          const b2 = new THREE.Mesh(new THREE.BoxGeometry(bitW / 2, 0.1, 0.45), ribbonMat);
          b2.position.set((xm + x1) / 2, y2, 0);
          scene.add(b2);

          // Bit indicator bead on top
          const bitVal = safeBits[i] === '1';
          const bead = new THREE.Mesh(
            new THREE.SphereGeometry(0.14, 14, 14),
            new THREE.MeshStandardMaterial({
              color: bitVal ? '#FBBF24' : '#64748B',
              emissive: bitVal ? '#D97706' : '#1E293B',
              emissiveIntensity: 0.6,
            })
          );
          bead.position.set(xm, 1.85, 0);
          scene.add(bead);

          trackPoints.push(new THREE.Vector3(x0, y1, 0.3), new THREE.Vector3(xm, y1, 0.3), new THREE.Vector3(xm, y2, 0.3), new THREE.Vector3(x1, y2, 0.3));
          prevY = y2;
        });

        // Scanning oscilloscope tracer sphere
        const tracer = new THREE.Mesh(
          new THREE.SphereGeometry(0.16, 16, 16),
          new THREE.MeshStandardMaterial({ color: '#FFFFFF', emissive: '#38BDF8', emissiveIntensity: 1 })
        );
        scene.add(tracer);

        return (elapsed: number) => {
          if (trackPoints.length > 1) {
            const u = (elapsed * 0.25) % 1;
            const idxF = u * (trackPoints.length - 1);
            const idx = Math.floor(idxF);
            const frac = idxF - idx;
            tracer.position.lerpVectors(trackPoints[idx], trackPoints[Math.min(trackPoints.length - 1, idx + 1)], frac);
          }
        };
      }

      if (bench === 'pcm') {
        // 3D PCM: Continuous Analog Sine (Back Z=-1.4) -> PAM Samples (Mid Z=0) -> Quantized Staircase (Front Z=+1.5)
        const pts = 160;
        const analogPts: THREE.Vector3[] = [];
        for (let i = 0; i < pts; i++) {
          const u = i / (pts - 1);
          const x = -4.8 + u * 9.6;
          const y = Math.sin(u * Math.PI * 2.2) * 1.65;
          analogPts.push(new THREE.Vector3(x, y, -1.4));
        }
        scene.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(analogPts),
            new THREE.LineBasicMaterial({ color: '#38BDF8' })
          )
        );

        // Quantization zone planes
        const step = 3.6 / pcmLevels;
        for (let z = 0; z <= pcmLevels; z++) {
          const y = -1.8 + z * step;
          const planeLine = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([
              new THREE.Vector3(-4.9, y, 0),
              new THREE.Vector3(4.9, y, 0),
            ]),
            new THREE.LineBasicMaterial({ color: '#1E3A5F', transparent: true, opacity: 0.65 })
          );
          scene.add(planeLine);
        }

        // PAM sample stems & Quantized 3D staircase bars
        const samples = 12;
        const stems: THREE.Mesh[] = [];
        for (let s = 0; s < samples; s++) {
          const u = (s + 0.5) / samples;
          const x = -4.8 + u * 9.6;
          const exactY = Math.sin(u * Math.PI * 2.2) * 1.65;

          // PAM stem at Z = 0
          const stemH = Math.max(0.06, Math.abs(exactY));
          const stem = new THREE.Mesh(
            new THREE.CylinderGeometry(0.055, 0.055, stemH, 10),
            new THREE.MeshStandardMaterial({ color: '#FBBF24', emissive: '#D97706', emissiveIntensity: 0.4 })
          );
          stem.position.set(x, exactY / 2, 0);
          scene.add(stem);
          stems.push(stem);

          // Quantized midpoint level at Z = +1.5
          const zoneIdx = Math.min(pcmLevels - 1, Math.max(0, Math.floor((exactY + 1.8) / step)));
          const qY = -1.8 + (zoneIdx + 0.5) * step;
          const qBox = new THREE.Mesh(
            new THREE.BoxGeometry(9.6 / samples - 0.08, Math.max(0.08, Math.abs(qY)), 0.45),
            new THREE.MeshStandardMaterial({
              color: '#2DD4BF',
              emissive: '#0D9488',
              emissiveIntensity: 0.35,
            })
          );
          qBox.position.set(x, qY / 2, 1.5);
          scene.add(qBox);
        }

        const scanner = new THREE.Mesh(
          new THREE.BoxGeometry(0.06, 3.9, 3.8),
          new THREE.MeshBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.16 })
        );
        scene.add(scanner);

        return (elapsed: number) => {
          scanner.position.x = -4.8 + ((elapsed * 0.22) % 1) * 9.6;
        };
      }

      // DIGITAL-TO-ANALOG MODULATION + 3D I/Q CONSTELLATION
      const wavePts = 220;
      const waveGeo = new THREE.BufferGeometry();
      waveGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(wavePts * 3), 3));
      const waveLine = new THREE.Line(waveGeo, new THREE.LineBasicMaterial({ color: '#2DD4BF' }));
      scene.add(waveLine);

      // Constellation plane at x = -4.6
      const cGroup = new THREE.Group();
      cGroup.position.set(-4.6, 0.2, 0);
      const axI = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, -2.1), new THREE.Vector3(0, 0, 2.1)]),
        new THREE.LineBasicMaterial({ color: '#64748B' })
      );
      const axQ = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -2.1, 0), new THREE.Vector3(0, 2.1, 0)]),
        new THREE.LineBasicMaterial({ color: '#64748B' })
      );
      cGroup.add(axI, axQ);

      const constPoints: [number, number][] =
        d2aScheme === 'ask'
          ? [[0, 0], [1.4, 0]]
          : d2aScheme === 'bpsk'
          ? [[-1.4, 0], [1.4, 0]]
          : d2aScheme === 'bfsk'
          ? [[1.2, 0.8], [1.2, -0.8]]
          : d2aScheme === 'qpsk'
          ? [[1.1, 1.1], [-1.1, 1.1], [-1.1, -1.1], [1.1, -1.1]]
          : [-1.5, -0.5, 0.5, 1.5].flatMap((i) => [-1.5, -0.5, 0.5, 1.5].map((q) => [i, q] as [number, number]));

      const dotMeshes: THREE.Mesh[] = [];
      constPoints.forEach(([iVal, qVal]) => {
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(d2aScheme === 'qam16' ? 0.12 : 0.18, 14, 14),
          new THREE.MeshStandardMaterial({ color: '#FBBF24', emissive: '#D97706', emissiveIntensity: 0.7 })
        );
        dot.position.set(0, qVal, iVal);
        cGroup.add(dot);
        dotMeshes.push(dot);
      });
      scene.add(cGroup);

      const symbols = [1, 0, 1, 1, 0, 1];
      const qpskSyms = [3, 1, 0, 2, 3, 1];

      return (elapsed: number) => {
        const pos = waveGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < wavePts; i++) {
          const u = i / (wavePts - 1);
          const x = -3.4 + u * 8.6;
          const symIdx = Math.min(5, Math.floor(u * 6));
          let amp = 1.3;
          let freq = 22;
          let phase = 0;

          if (d2aScheme === 'ask') {
            amp = symbols[symIdx] === 1 ? 1.4 : 0.05;
          } else if (d2aScheme === 'bfsk') {
            freq = symbols[symIdx] === 1 ? 34 : 15;
          } else if (d2aScheme === 'bpsk') {
            phase = symbols[symIdx] === 1 ? 0 : Math.PI;
          } else if (d2aScheme === 'qpsk') {
            const angles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
            phase = angles[qpskSyms[symIdx]];
          } else {
            // 16-QAM: vary both amplitude and phase
            const pt = constPoints[(symIdx * 3 + 2) % constPoints.length];
            amp = Math.hypot(pt[0], pt[1]) * 0.72;
            phase = Math.atan2(pt[1], pt[0]);
          }
          const arg = u * freq - elapsed * 3.8 + phase;
          const y = Math.sin(arg) * amp;
          const z = d2aScheme === 'qpsk' || d2aScheme === 'qam16' ? Math.cos(arg) * amp : 0;
          pos.setXYZ(i, x, y, z);
        }
        pos.needsUpdate = true;

        // Highlight active constellation dot
        const activeIdx = Math.floor(elapsed * 1.2) % dotMeshes.length;
        dotMeshes.forEach((m, idx) => {
          m.scale.setScalar(idx === activeIdx ? 1.45 : 1.0);
        });
      };
    },
    [bench, encoded, safeBits, pcmLevels, d2aScheme]
  );

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#1E3250] bg-[#08111F] text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E3250] bg-[#0D1A2D] px-4 py-3">
        <div>
          <h4 className="font-display text-sm font-semibold text-white">
            Interactive 3D Lab: Line Coding, PCM Digitization &amp; Digital-to-Analog Modulation
          </h4>
          <p className="text-xs text-slate-400">
            Enter any exam bitstring to verify exact Forouzan waveforms, PCM quantization, or I/Q constellations in 3D
          </p>
        </div>
        <div className="flex gap-1.5">
          {[
            { id: 'line', label: 'Line Coding' },
            { id: 'pcm', label: 'PCM Quantizer' },
            { id: 'd2a', label: 'ASK / FSK / PSK / QAM' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBench(b.id as ModBenchMode)}
              className={`rounded px-2.5 py-1.5 text-xs font-medium ${
                bench === b.id ? 'bg-[#0052CC] text-white' : 'bg-[#162742] text-slate-300'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-b border-[#1E3250] bg-[#0C1728] px-4 py-2.5 text-xs">
        {bench === 'line' && (
          <>
            <label className="flex items-center gap-2">
              <span className="text-slate-300">Bits:</span>
              <input
                type="text"
                value={bitString}
                onChange={(e) => setBitString(e.target.value.replace(/[^01]/g, '').slice(0, 12))}
                className="w-32 rounded border border-[#2B4368] bg-[#08111F] px-2 py-1 font-mono-tech text-sm tracking-widest text-[#FBBF24] focus:border-[#38BDF8] focus:outline-none"
                placeholder="01001101"
              />
            </label>
            <div className="flex flex-wrap gap-1">
              {(Object.keys(LINE_META) as LineScheme[]).map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => setLineScheme(sc)}
                  className={`rounded px-2 py-1 transition-colors ${
                    lineScheme === sc
                      ? 'bg-[#0D9488] font-semibold text-white'
                      : 'bg-[#162742] text-slate-300 hover:bg-[#1E3658]'
                  }`}
                >
                  {LINE_META[sc].name}
                </button>
              ))}
            </div>
          </>
        )}

        {bench === 'pcm' && (
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-slate-300">Quantization Levels (L):</span>
            {([4, 8, 16] as const).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setPcmLevels(lv)}
                className={`rounded px-2.5 py-1 font-mono-tech ${
                  pcmLevels === lv ? 'bg-[#0D9488] text-white' : 'bg-[#162742] text-slate-300'
                }`}
              >
                L = {lv} ({Math.log2(lv)} bits/sample)
              </button>
            ))}
            <span className="font-mono-tech text-teal-300">
              Δ = {pcmDelta} V (−20V to +20V) · SNR<sub>dB</sub> = 6.02({nb}) + 1.76 = {pcmSnr} dB
            </span>
          </div>
        )}

        {bench === 'd2a' && (
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['ask', 'Binary ASK (OOK)'],
                ['bfsk', 'Binary FSK'],
                ['bpsk', 'Binary PSK'],
                ['qpsk', 'QPSK (r=2)'],
                ['qam16', '16-QAM (r=4)'],
              ] as [D2AScheme, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setD2aScheme(id)}
                className={`rounded px-2.5 py-1 ${
                  d2aScheme === id ? 'bg-[#0D9488] font-semibold text-white' : 'bg-[#162742] text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <ThreeCanvas
        height={320}
        initialRadius={11.2}
        initialTheta={bench === 'line' ? 0.16 : 0.42}
        initialPhi={1.28}
        autoRotateSpeed={0.03}
        onBuildScene={buildScene}
        deps={[bench, safeBits, lineScheme, pcmLevels, d2aScheme]}
      />

      <div className="border-t border-[#1E3250] bg-[#0D1A2D] px-4 py-2.5 text-xs text-slate-200">
        {bench === 'line' && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-[#2DD4BF]">{LINE_META[lineScheme].name}:</strong>{' '}
              {LINE_META[lineScheme].rule}
            </span>
            <span className="font-mono-tech text-amber-300">
              r = {LINE_META[lineScheme].r} · B_min = {LINE_META[lineScheme].bmin} · Sync: {LINE_META[lineScheme].sync}
            </span>
          </div>
        )}
        {bench === 'pcm' && (
          <span>
            Back (Blue): Analog Signal → Middle (Gold): PAM Sampled Pulses (f<sub>s</sub> ≥ 2f<sub>max</sub>) → Front (Teal): Quantized Staircase (Bit rate = f<sub>s</sub> × n<sub>b</sub>).
          </span>
        )}
        {bench === 'd2a' && (
          <span>
            Left: I/Q Constellation Diagram (X = In-phase, Y = Quadrature) · Right: Modulated 3D Carrier.{' '}
            {d2aScheme === 'ask' && 'B = (1+d)S, carrier ON for 1, OFF for 0.'}
            {d2aScheme === 'bfsk' && 'B = (1+d)S + 2Δf, switches between f1 and f2.'}
            {d2aScheme === 'bpsk' && 'B = (1+d)S, phase 0° (1) vs 180° (0) — less noise-susceptible than ASK.'}
            {d2aScheme === 'qpsk' && '2 bits/signal (r=2), 4 phases: 45°, 135°, −135°, −45°. Halves baud rate & bandwidth!'}
            {d2aScheme === 'qam16' && 'Combines ASK + PSK (r=4 bits/symbol, 16 points) — dominant high-speed modulation.'}
          </span>
        )}
      </div>
    </div>
  );
};
