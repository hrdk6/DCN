import React, { useState, useCallback } from 'react';
import * as THREE from 'three';
import { ThreeCanvas, ThreeSceneContext } from './ThreeCanvas';

type MuxSwitchMode = 'wdm' | 'fdm' | 'tdm' | 'circuit' | 'packet';

export const Lab4MuxSwitch3D: React.FC = () => {
  const [mode, setMode] = useState<MuxSwitchMode>('wdm');
  const [statTdm, setStatTdm] = useState(false);

  const buildScene = useCallback(
    ({ scene, setTarget }: ThreeSceneContext) => {
      setTarget(0, 0, 0);
      const grid = new THREE.GridHelper(18, 18, '#1E3A5F', '#0F1F36');
      grid.position.y = -2.3;
      scene.add(grid);

      if (mode === 'wdm') {
        // 3D Glass Prisms combining λ1, λ2, λ3 into fiber optic core and demultiplexing!
        const prismGeo = new THREE.CylinderGeometry(1.15, 1.15, 1.6, 3);
        const prismMat = new THREE.MeshPhysicalMaterial({
          color: '#7DD3FC',
          roughness: 0.1,
          metalness: 0.05,
          transparent: true,
          opacity: 0.52,
          transmission: 0.4,
        });
        const muxPrism = new THREE.Mesh(prismGeo, prismMat);
        muxPrism.position.set(-2.6, 0, 0);
        muxPrism.rotation.x = Math.PI / 2;
        scene.add(muxPrism);

        const demuxPrism = new THREE.Mesh(prismGeo, prismMat);
        demuxPrism.position.set(2.6, 0, 0);
        demuxPrism.rotation.x = Math.PI / 2;
        demuxPrism.rotation.z = Math.PI;
        scene.add(demuxPrism);

        // Fiber optic core between prisms
        const fiber = new THREE.Mesh(
          new THREE.CylinderGeometry(0.12, 0.12, 5.2, 16).rotateZ(Math.PI / 2),
          new THREE.MeshStandardMaterial({
            color: '#E0F2FE',
            emissive: '#38BDF8',
            emissiveIntensity: 0.75,
          })
        );
        scene.add(fiber);

        const lambdas = [
          { y: 1.4, color: '#EF4444' },
          { y: 0.0, color: '#22C55E' },
          { y: -1.4, color: '#3B82F6' },
        ];

        const photons: { mesh: THREE.Mesh; y: number; phase: number }[] = [];

        lambdas.forEach((l, idx) => {
          // Input ray to MUX prism
          const inLine = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([
              new THREE.Vector3(-5.8, l.y, 0),
              new THREE.Vector3(-2.6, 0, 0),
            ]),
            new THREE.LineBasicMaterial({ color: l.color })
          );
          scene.add(inLine);

          // Output ray from DEMUX prism
          const outLine = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([
              new THREE.Vector3(2.6, 0, 0),
              new THREE.Vector3(5.8, l.y, 0),
            ]),
            new THREE.LineBasicMaterial({ color: l.color })
          );
          scene.add(outLine);

          for (let k = 0; k < 2; k++) {
            const p = new THREE.Mesh(
              new THREE.SphereGeometry(0.14, 12, 12),
              new THREE.MeshStandardMaterial({
                color: l.color,
                emissive: l.color,
                emissiveIntensity: 1,
              })
            );
            scene.add(p);
            photons.push({ mesh: p, y: l.y, phase: idx * 0.15 + k * 0.5 });
          }
        });

        return (elapsed: number) => {
          photons.forEach((p) => {
            const t = (elapsed * 0.42 + p.phase) % 1;
            if (t < 0.3) {
              const u = t / 0.3;
              p.mesh.position.set(-5.8 + u * 3.2, p.y * (1 - u), 0);
            } else if (t < 0.7) {
              const u = (t - 0.3) / 0.4;
              p.mesh.position.set(-2.6 + u * 5.2, Math.sin(u * Math.PI * 6) * 0.08, 0);
            } else {
              const u = (t - 0.7) / 0.3;
              p.mesh.position.set(2.6 + u * 3.2, p.y * u, 0);
            }
          });
        };
      }

      if (mode === 'fdm') {
        // 3D Frequency-stacked modulated channels with guard bands
        const bands = [
          { label: 'Ch1 (20-24 kHz)', y: -1.4, color: '#38BDF8', freq: 14 },
          { label: 'Ch2 (24-28 kHz)', y: 0.0, color: '#2DD4BF', freq: 24 },
          { label: 'Ch3 (28-32 kHz)', y: 1.4, color: '#FBBF24', freq: 34 },
        ];
        const geos: { geo: THREE.BufferGeometry; y: number; freq: number }[] = [];
        bands.forEach((b) => {
          // Guard band slab divider
          const slab = new THREE.Mesh(
            new THREE.BoxGeometry(9.2, 0.04, 1.2),
            new THREE.MeshBasicMaterial({ color: '#1E3A5F', transparent: true, opacity: 0.45 })
          );
          slab.position.set(0, b.y - 0.65, 0);
          scene.add(slab);

          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(160 * 3), 3));
          scene.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: b.color })));
          geos.push({ geo: g, y: b.y, freq: b.freq });
        });

        // MUX / DEMUX trapezoids
        [-4.9, 4.9].forEach((x) => {
          const box = new THREE.Mesh(
            new THREE.BoxGeometry(0.55, 3.8, 1.2),
            new THREE.MeshStandardMaterial({ color: '#1E293B', metalness: 0.4, roughness: 0.4 })
          );
          box.position.set(x, 0, 0);
          scene.add(box);
        });

        return (elapsed: number) => {
          geos.forEach(({ geo, y, freq }) => {
            const p = geo.attributes.position as THREE.BufferAttribute;
            for (let i = 0; i < 160; i++) {
              const u = i / 159;
              const x = -4.5 + u * 9.0;
              const env = 0.35 + 0.16 * Math.sin(u * Math.PI * 4 - elapsed * 2);
              const val = Math.sin(u * freq - elapsed * 5) * env;
              p.setXYZ(i, x, y + val, 0);
            }
            p.needsUpdate = true;
          });
        };
      }

      if (mode === 'tdm') {
        // Rotating TDM commutator wheel + multiplexed frames traveling down channel
        const muxWheel = new THREE.Mesh(
          new THREE.CylinderGeometry(1.1, 1.1, 0.25, 24).rotateZ(Math.PI / 2),
          new THREE.MeshStandardMaterial({ color: '#1E3A5F', metalness: 0.5, roughness: 0.3 })
        );
        muxWheel.position.set(-3.4, 0, 0);
        scene.add(muxWheel);

        const arm = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 1.0, 0.12),
          new THREE.MeshStandardMaterial({ color: '#FBBF24', emissive: '#D97706', emissiveIntensity: 0.8 })
        );
        arm.position.y = 0.45;
        const rotor = new THREE.Group();
        rotor.position.set(-3.4, 0, 0);
        rotor.add(arm);
        scene.add(rotor);

        // Input lines A, B, C, D
        const colors = ['#38BDF8', '#2DD4BF', '#FBBF24', '#A78BFA'];
        colors.forEach((col, i) => {
          const y = 1.5 - i * 1.0;
          const line = new THREE.Mesh(
            new THREE.CylinderGeometry(0.05, 0.05, 2.2, 8).rotateZ(Math.PI / 2),
            new THREE.MeshStandardMaterial({ color: col })
          );
          line.position.set(-4.8, y, 0);
          scene.add(line);
        });

        // Frames moving along output link
        const slots: { mesh: THREE.Mesh; offset: number }[] = [];
        const slotCount = statTdm ? 6 : 8;
        for (let i = 0; i < slotCount; i++) {
          const isEmpty = !statTdm && (i === 2 || i === 5); // Synchronous TDM wastes empty slots!
          const col = isEmpty ? '#1E293B' : colors[i % colors.length];
          const box = new THREE.Mesh(
            new THREE.BoxGeometry(0.75, 0.55, 0.55),
            new THREE.MeshStandardMaterial({
              color: col,
              emissive: isEmpty ? '#000000' : col,
              emissiveIntensity: isEmpty ? 0 : 0.38,
              transparent: isEmpty,
              opacity: isEmpty ? 0.35 : 1,
            })
          );
          scene.add(box);
          slots.push({ mesh: box, offset: i / slotCount });
        }

        return (elapsed: number) => {
          rotor.rotation.x = elapsed * 3.2;
          slots.forEach((s) => {
            const t = (elapsed * 0.28 + s.offset) % 1;
            s.mesh.position.set(-2.8 + t * 7.8, 0, 0);
          });
        };
      }

      // CIRCUIT VS PACKET SWITCHING 3D 6-NODE FABRIC (Exact topology from U-1-ch-1 p.44 & p.50!)
      const nodes: Record<string, THREE.Vector3> = {
        A: new THREE.Vector3(-4.8, 0, 0),
        S1: new THREE.Vector3(-3.0, 0, 0),
        S2: new THREE.Vector3(-1.0, 1.6, -1.0),
        S3: new THREE.Vector3(-1.0, -1.6, 1.0),
        S4: new THREE.Vector3(1.5, 1.6, -1.0),
        S5: new THREE.Vector3(1.5, -1.6, 1.0),
        S6: new THREE.Vector3(3.2, 0, 0),
        B: new THREE.Vector3(4.8, 0, 0),
      };

      const edges: [string, string][] = [
        ['A', 'S1'],
        ['S1', 'S2'],
        ['S1', 'S3'],
        ['S2', 'S4'],
        ['S2', 'S3'],
        ['S3', 'S4'],
        ['S3', 'S5'],
        ['S4', 'S5'],
        ['S4', 'S6'],
        ['S5', 'S6'],
        ['S6', 'B'],
      ];

      Object.entries(nodes).forEach(([k, pos]) => {
        const isHost = k === 'A' || k === 'B';
        const m = new THREE.Mesh(
          isHost ? new THREE.BoxGeometry(0.8, 0.7, 0.7) : new THREE.CylinderGeometry(0.42, 0.42, 0.32, 20),
          new THREE.MeshStandardMaterial({
            color: isHost ? '#34D399' : '#38BDF8',
            emissive: isHost ? '#059669' : '#0284C7',
            emissiveIntensity: 0.35,
          })
        );
        m.position.copy(pos);
        scene.add(m);
      });

      const dedicatedCircuit = new Set(['A-S1', 'S1-S2', 'S2-S4', 'S4-S6', 'S6-B']);

      edges.forEach(([u, v]) => {
        const isDed = mode === 'circuit' && dedicatedCircuit.has(`${u}-${v}`);
        const dir = new THREE.Vector3().subVectors(nodes[v], nodes[u]);
        const cyl = new THREE.Mesh(
          new THREE.CylinderGeometry(isDed ? 0.09 : 0.035, isDed ? 0.09 : 0.035, dir.length(), 8),
          new THREE.MeshStandardMaterial({
            color: isDed ? '#FBBF24' : '#334155',
            emissive: isDed ? '#F59E0B' : '#000000',
            emissiveIntensity: isDed ? 0.8 : 0,
          })
        );
        cyl.position.copy(nodes[u]).addScaledVector(dir, 0.5);
        cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        scene.add(cyl);
      });

      const paths =
        mode === 'circuit'
          ? [
              ['A', 'S1', 'S2', 'S4', 'S6', 'B'],
              ['A', 'S1', 'S2', 'S4', 'S6', 'B'],
              ['A', 'S1', 'S2', 'S4', 'S6', 'B'],
            ]
          : [
              ['A', 'S1', 'S2', 'S4', 'S6', 'B'], // Packet 1 (top)
              ['A', 'S1', 'S3', 'S4', 'S5', 'S6', 'B'], // Packet 2 (middle diagonal)
              ['A', 'S1', 'S3', 'S5', 'S6', 'B'], // Packet 3 (bottom)
              ['A', 'S1', 'S2', 'S3', 'S5', 'S6', 'B'], // Packet 4 (rerouted)
            ];

      const packetColors = ['#FBBF24', '#2DD4BF', '#F97316', '#A78BFA'];
      const movers = paths.map((path, idx) => {
        const mesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.36, 0.28, 0.28),
          new THREE.MeshStandardMaterial({
            color: packetColors[idx % packetColors.length],
            emissive: packetColors[idx % packetColors.length],
            emissiveIntensity: 0.8,
          })
        );
        scene.add(mesh);
        return { mesh, path, phase: idx * 0.24 };
      });

      return (elapsed: number) => {
        movers.forEach(({ mesh, path, phase }) => {
          const totalSegs = path.length - 1;
          const u = ((elapsed * 0.3 + phase) % 1) * totalSegs;
          const seg = Math.min(totalSegs - 1, Math.floor(u));
          const frac = u - seg;
          mesh.position.lerpVectors(nodes[path[seg]], nodes[path[seg + 1]], frac);
          mesh.rotation.y = elapsed * 2;
        });
      };
    },
    [mode, statTdm]
  );

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#1E3250] bg-[#08111F] text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E3250] bg-[#0D1A2D] px-4 py-3">
        <div>
          <h4 className="font-display text-sm font-semibold text-white">
            Interactive 3D Lab: Multiplexing (WDM / FDM / TDM) &amp; Switching Fabrics
          </h4>
          <p className="text-xs text-slate-400">
            Compare optical prism WDM, FDM channels, Synchronous vs Statistical TDM slots, and Circuit vs Packet Switching
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['wdm', 'WDM Prism'],
              ['fdm', 'FDM Channels'],
              ['tdm', 'TDM Interleaver'],
              ['circuit', 'Circuit Switching'],
              ['packet', 'Packet Switching'],
            ] as [MuxSwitchMode, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`rounded px-2.5 py-1.5 text-xs font-medium ${
                mode === id ? 'bg-[#0052CC] text-white' : 'bg-[#162742] text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {mode === 'tdm' && (
        <div className="flex items-center gap-3 border-b border-[#1E3250] bg-[#0C1728] px-4 py-2 text-xs">
          <span className="text-slate-300">TDM Scheme:</span>
          <button
            type="button"
            onClick={() => setStatTdm(false)}
            className={`rounded px-2.5 py-1 ${!statTdm ? 'bg-[#0D9488] text-white' : 'bg-[#162742] text-slate-300'}`}
          >
            Synchronous TDM (Fixed slots — dark blocks = wasted empty slots)
          </button>
          <button
            type="button"
            onClick={() => setStatTdm(true)}
            className={`rounded px-2.5 py-1 ${statTdm ? 'bg-[#0D9488] text-white' : 'bg-[#162742] text-slate-300'}`}
          >
            Statistical TDM (Dynamic slots + address tag — zero empty slots!)
          </button>
        </div>
      )}

      <ThreeCanvas
        height={320}
        initialRadius={11.5}
        initialTheta={0.25}
        initialPhi={1.25}
        autoRotateSpeed={0.05}
        onBuildScene={buildScene}
        deps={[mode, statTdm]}
      />

      <div className="border-t border-[#1E3250] bg-[#0D1A2D] px-4 py-2.5 text-xs text-slate-300">
        {mode === 'wdm' &&
          'WDM (Forouzan Fig 6.11): Optical prism refracts distinct light wavelengths λ₁, λ₂, λ₃ into a single high-capacity fiber-optic cable and separates them at the receiver.'}
        {mode === 'fdm' &&
          'FDM (Analog): Sources modulate separate carrier frequencies (f₁, f₂, f₃) separated by unused Guard Bands so channels never overlap.'}
        {mode === 'tdm' &&
          (statTdm
            ? 'Statistical TDM: Allocates slots dynamically in round-robin order only to active lines; each slot includes destination address (log₂N bits) and no sync bit is required.'
            : 'Synchronous TDM: Rotating synchronized switches interleave 1 unit per input per frame (Output slot duration = T/n, Frame duration = T). Idle sources leave empty slots.')}
        {mode === 'circuit' &&
          'Circuit Switching: Reserves a dedicated end-to-end physical path (A→S1→S2→S4→S6→B) in 3 phases (Establishment, Data Transfer, Disconnect). Fixed bandwidth; idle time is wasted.'}
        {mode === 'packet' &&
          'Packet Switching: Message splits into numbered packets routed independently along shortest/available paths (S1..S6), arriving potentially out of order and reassembled at B.'}
      </div>
    </div>
  );
};
