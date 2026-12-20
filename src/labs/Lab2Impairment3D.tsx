import React, { useState, useCallback } from 'react';
import * as THREE from 'three';
import { ThreeCanvas, ThreeSceneContext } from './ThreeCanvas';

type ImpairmentMode = 'attenuation' | 'distortion' | 'noise';

export const Lab2Impairment3D: React.FC = () => {
  const [mode, setMode] = useState<ImpairmentMode>('attenuation');
  const [attenDb, setAttenDb] = useState(-3);
  const [ampGainDb, setAmpGainDb] = useState(7);
  const [phaseShift, setPhaseShift] = useState(1.25);
  const [snrDb, setSnrDb] = useState(20);

  // Interactive Nyquist & Shannon Calculator state
  const [bandwidthKhz, setBandwidthKhz] = useState(4);
  const [levels, setLevels] = useState(4);

  const snrLinear = Math.pow(10, snrDb / 10);
  const nyquistBps = Math.round(2 * bandwidthKhz * 1000 * Math.log2(levels));
  const shannonBps = Math.round(bandwidthKhz * 1000 * Math.log2(1 + snrLinear));
  const netDb = attenDb + ampGainDb;

  const buildScene = useCallback(
    ({ scene, setTarget }: ThreeSceneContext) => {
      setTarget(0, 0, 0);
      const grid = new THREE.GridHelper(18, 18, '#1E3A5F', '#0F1F36');
      grid.position.y = -2.2;
      scene.add(grid);

      const pts = 200;

      if (mode === 'attenuation') {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts * 3), 3));
        const wave = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: '#38BDF8' }));
        scene.add(wave);

        // Amplifier prism at x = 0.5
        const amp = new THREE.Mesh(
          new THREE.ConeGeometry(0.95, 1.4, 3).rotateZ(-Math.PI / 2),
          new THREE.MeshStandardMaterial({
            color: '#2DD4BF',
            emissive: '#0D9488',
            emissiveIntensity: 0.4,
            roughness: 0.3,
          })
        );
        amp.position.set(0.5, 0, 0);
        scene.add(amp);

        // Axis
        const axis = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-5.5, 0, 0), new THREE.Vector3(5.5, 0, 0)]),
          new THREE.LineBasicMaterial({ color: '#475569' })
        );
        scene.add(axis);

        const attenFactor = Math.min(1, Math.max(0.18, Math.pow(10, attenDb / 20)));
        const afterAmpFactor = Math.min(2.1, Math.max(0.2, Math.pow(10, (attenDb + ampGainDb) / 20)));

        return (elapsed: number) => {
          const pos = geo.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < pts; i++) {
            const u = i / (pts - 1);
            const x = -5.5 + u * 11;
            let ampScale = 1.4;
            if (x < 0.5) {
              const t = (x + 5.5) / 6.0;
              ampScale = 1.4 * (1 - t * (1 - attenFactor));
            } else {
              const t = (x - 0.5) / 5.0;
              ampScale = 1.4 * afterAmpFactor * (1 - t * 0.18);
            }
            const y = Math.sin(x * 3.8 - elapsed * 4.5) * ampScale;
            pos.setXYZ(i, x, y, 0);
          }
          pos.needsUpdate = true;
        };
      }

      if (mode === 'distortion') {
        // Show 3 harmonic components stacked in Z + composite sum at front Z = +2.4!
        const harmonics = [
          { freq: 1, amp: 0.9, z: -2.4, color: '#38BDF8', speedMult: 1.0 },
          { freq: 3, amp: 0.36, z: -0.9, color: '#818CF8', speedMult: 1.0 + phaseShift * 0.45 },
          { freq: 5, amp: 0.22, z: 0.6, color: '#FBBF24', speedMult: 1.0 + phaseShift * 0.95 },
        ];
        const lines: { geo: THREE.BufferGeometry; h: (typeof harmonics)[number] }[] = [];
        harmonics.forEach((h) => {
          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts * 3), 3));
          scene.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: h.color })));
          lines.push({ geo: g, h });
        });

        const compGeo = new THREE.BufferGeometry();
        compGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts * 3), 3));
        scene.add(new THREE.Line(compGeo, new THREE.LineBasicMaterial({ color: '#2DD4BF' })));

        return (elapsed: number) => {
          const compPos = compGeo.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < pts; i++) {
            const u = i / (pts - 1);
            const x = -5.2 + u * 10.4;
            let sum = 0;
            lines.forEach(({ geo, h }) => {
              // At left (sender, u=0), components are in phase; as u increases toward receiver, phase drifts!
              const drift = u * phaseShift * (h.freq - 1) * 0.9;
              const y = Math.sin(h.freq * (x * 1.4 - elapsed * 2.2) + drift) * h.amp;
              (geo.attributes.position as THREE.BufferAttribute).setXYZ(i, x, y, h.z);
              sum += y;
            });
            compPos.setXYZ(i, x, sum, 2.3);
          }
          lines.forEach(({ geo }) => (geo.attributes.position as THREE.BufferAttribute).needsUpdate = true);
          compPos.needsUpdate = true;
        };
      }

      // NOISE & SNR MODE
      const cleanGeo = new THREE.BufferGeometry();
      cleanGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts * 3), 3));
      scene.add(new THREE.Line(cleanGeo, new THREE.LineBasicMaterial({ color: '#38BDF8' })));

      const noiseGeo = new THREE.BufferGeometry();
      noiseGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts * 3), 3));
      scene.add(new THREE.Line(noiseGeo, new THREE.LineBasicMaterial({ color: '#F97316' })));

      const rxGeo = new THREE.BufferGeometry();
      rxGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts * 3), 3));
      scene.add(new THREE.Line(rxGeo, new THREE.LineBasicMaterial({ color: '#2DD4BF' })));

      const noiseAmp = Math.min(1.6, Math.max(0.06, 1.3 / Math.sqrt(Math.max(1, snrLinear * 0.15))));

      return (elapsed: number) => {
        const cp = cleanGeo.attributes.position as THREE.BufferAttribute;
        const np = noiseGeo.attributes.position as THREE.BufferAttribute;
        const rp = rxGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pts; i++) {
          const u = i / (pts - 1);
          const x = -5.2 + u * 10.4;
          const square = Math.sin(x * 1.8 - elapsed * 2.2) >= 0 ? 1.15 : -1.15;
          const n =
            (Math.sin(i * 1.9 + elapsed * 14) * 0.45 +
              Math.cos(i * 3.7 - elapsed * 21) * 0.35 +
              Math.sin(i * 7.1 + elapsed * 9) * 0.2) *
            noiseAmp;
          cp.setXYZ(i, x, square, -2.0);
          np.setXYZ(i, x, n, 0);
          rp.setXYZ(i, x, square + n, 2.0);
        }
        cp.needsUpdate = true;
        np.needsUpdate = true;
        rp.needsUpdate = true;
      };
    },
    [mode, attenDb, ampGainDb, phaseShift, snrLinear]
  );

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#1E3250] bg-[#08111F] text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E3250] bg-[#0D1A2D] px-4 py-3">
        <div>
          <h4 className="font-display text-sm font-semibold text-white">
            Interactive 3D Lab: Transmission Impairments &amp; Data Rate Limits
          </h4>
          <p className="text-xs text-slate-400">
            Explore Attenuation (dB), 3D Harmonic Phase Distortion, Thermal/Impulse Noise, Nyquist &amp; Shannon limits
          </p>
        </div>
        <div className="flex gap-1.5">
          {[
            { id: 'attenuation', label: '1. Attenuation (dB)' },
            { id: 'distortion', label: '2. Phase Distortion' },
            { id: 'noise', label: '3. Noise & SNR' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id as ImpairmentMode)}
              className={`rounded px-2.5 py-1.5 text-xs font-medium ${
                mode === m.id ? 'bg-[#0052CC] text-white' : 'bg-[#162742] text-slate-300'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5 border-b border-[#1E3250] bg-[#0C1728] px-4 py-2.5 text-xs">
        {mode === 'attenuation' && (
          <>
            <label className="flex items-center gap-2 text-slate-300">
              <span>Medium Loss: <strong className="font-mono-tech text-amber-300">{attenDb} dB</strong></span>
              <input
                type="range"
                min={-12}
                max={-1}
                step={1}
                value={attenDb}
                onChange={(e) => setAttenDb(Number(e.target.value))}
                className="w-24 accent-[#FBBF24]"
              />
            </label>
            <label className="flex items-center gap-2 text-slate-300">
              <span>Amplifier Gain: <strong className="font-mono-tech text-teal-300">+{ampGainDb} dB</strong></span>
              <input
                type="range"
                min={0}
                max={15}
                step={1}
                value={ampGainDb}
                onChange={(e) => setAmpGainDb(Number(e.target.value))}
                className="w-24 accent-[#2DD4BF]"
              />
            </label>
            <span className="font-mono-tech text-sky-300">
              Net Gain = {netDb >= 0 ? `+${netDb}` : netDb} dB (P2/P1 = {Math.pow(10, netDb / 10).toFixed(2)}×)
            </span>
          </>
        )}
        {mode === 'distortion' && (
          <label className="flex items-center gap-3 text-slate-300">
            <span>Propagation Velocity Dispersion: <strong className="font-mono-tech text-teal-300">{phaseShift.toFixed(2)} rad</strong></span>
            <input
              type="range"
              min={0}
              max={2.4}
              step={0.1}
              value={phaseShift}
              onChange={(e) => setPhaseShift(Number(e.target.value))}
              className="w-36 accent-[#2DD4BF]"
            />
            <span className="text-slate-400">(Back→Front: f, 3f, 5f harmonics summing into distorted composite wave)</span>
          </label>
        )}
        {mode === 'noise' && (
          <label className="flex items-center gap-3 text-slate-300">
            <span>SNR<sub>dB</sub>: <strong className="font-mono-tech text-teal-300">{snrDb} dB</strong> (SNR = {snrLinear.toFixed(1)})</span>
            <input
              type="range"
              min={2}
              max={40}
              step={1}
              value={snrDb}
              onChange={(e) => setSnrDb(Number(e.target.value))}
              className="w-36 accent-[#2DD4BF]"
            />
            <span className="text-slate-400">Blue = Sent · Orange = Noise · Teal = Received (Signal + Noise)</span>
          </label>
        )}
      </div>

      <ThreeCanvas
        height={310}
        initialRadius={11.5}
        initialTheta={mode === 'attenuation' ? 0.18 : 0.45}
        initialPhi={1.25}
        autoRotateSpeed={0.04}
        onBuildScene={buildScene}
        deps={[mode, attenDb, ampGainDb, phaseShift, snrDb]}
      />

      {/* Live Nyquist & Shannon Interactive Workbench Strip */}
      <div className="grid gap-3 border-t border-[#1E3250] bg-[#0D1A2D] px-4 py-3 text-xs sm:grid-cols-3">
        <div className="space-y-1.5">
          <div className="font-semibold text-slate-300">Channel Parameters</div>
          <div className="flex items-center gap-2">
            <span className="text-slate-400">B = {bandwidthKhz} kHz</span>
            <input
              type="range"
              min={1}
              max={20}
              value={bandwidthKhz}
              onChange={(e) => setBandwidthKhz(Number(e.target.value))}
              className="w-24 accent-[#38BDF8]"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">Levels L:</span>
            {[2, 4, 8, 16, 128].map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevels(lv)}
                className={`rounded px-1.5 py-0.5 font-mono-tech ${
                  levels === lv ? 'bg-[#0052CC] text-white' : 'bg-[#162742] text-slate-300'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded border border-[#1E3250] bg-[#08111F] p-2.5">
          <div className="text-slate-400">Nyquist Bit Rate (Noiseless): 2·B·log₂(L)</div>
          <div className="mt-1 font-mono-tech text-base font-semibold text-[#38BDF8]">
            {nyquistBps.toLocaleString()} bps
          </div>
        </div>
        <div className="rounded border border-[#1E3250] bg-[#08111F] p-2.5">
          <div className="text-slate-400">Shannon Capacity (Noisy, SNR={snrDb} dB): B·log₂(1+SNR)</div>
          <div className="mt-1 font-mono-tech text-base font-semibold text-[#2DD4BF]">
            {shannonBps.toLocaleString()} bps
          </div>
        </div>
      </div>
    </div>
  );
};
