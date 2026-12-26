import React, { useState, useCallback } from 'react';
import * as THREE from 'three';
import { ThreeCanvas, ThreeSceneContext } from './ThreeCanvas';

type HeroMode = 'stack' | 'signal' | 'orbital';

export const Hero3DWorkbench: React.FC = () => {
  const [mode, setMode] = useState<HeroMode>('stack');

  const buildScene = useCallback(
    ({ scene, setTarget }: ThreeSceneContext) => {
      setTarget(0, 0.2, 0);

      // Subtle floor telemetry grid
      const grid = new THREE.GridHelper(22, 22, '#1E3A5F', '#11223A');
      grid.position.y = -2.4;
      scene.add(grid);

      if (mode === 'stack') {
        const layers = [
          { name: 'L7 App', color: '#38BDF8', y: 2.1 },
          { name: 'L6 Pres', color: '#60A5FA', y: 1.4 },
          { name: 'L5 Sess', color: '#818CF8', y: 0.7 },
          { name: 'L4 Trans', color: '#2DD4BF', y: 0.0 },
          { name: 'L3 Net', color: '#34D399', y: -0.7 },
          { name: 'L2 Link', color: '#FBBF24', y: -1.4 },
          { name: 'L1 Phys', color: '#F97316', y: -2.1 },
        ];

        const makeTower = (x: number) => {
          const group = new THREE.Group();
          layers.forEach((l) => {
            const mat = new THREE.MeshStandardMaterial({
              color: l.color,
              roughness: 0.35,
              metalness: 0.2,
              transparent: true,
              opacity: 0.88,
            });
            const slab = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.38, 1.3), mat);
            slab.position.set(x, l.y, 0);
            group.add(slab);

            const wire = new THREE.LineSegments(
              new THREE.EdgesGeometry(new THREE.BoxGeometry(2.12, 0.4, 1.32)),
              new THREE.LineBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.25 })
            );
            wire.position.copy(slab.position);
            group.add(wire);
          });
          scene.add(group);
        };

        makeTower(-4.2);
        makeTower(4.2);

        // Intermediate Router (L3-L1 only)
        [layers[4], layers[5], layers[6]].forEach((l) => {
          const slab = new THREE.Mesh(
            new THREE.BoxGeometry(1.5, 0.38, 1.1),
            new THREE.MeshStandardMaterial({
              color: l.color,
              roughness: 0.3,
              metalness: 0.35,
            })
          );
          slab.position.set(0, l.y, 0);
          scene.add(slab);
        });

        // Physical link waveguide
        const linkGeo = new THREE.CylinderGeometry(0.08, 0.08, 8.4, 16);
        linkGeo.rotateZ(Math.PI / 2);
        const link = new THREE.Mesh(
          linkGeo,
          new THREE.MeshStandardMaterial({
            color: '#0EA5E9',
            emissive: '#0284C7',
            emissiveIntensity: 0.6,
          })
        );
        link.position.set(0, -2.1, 0);
        scene.add(link);

        // Animated PDU packet travelling down left tower, across medium, up right tower
        const packetGroup = new THREE.Group();
        const core = new THREE.Mesh(
          new THREE.BoxGeometry(0.45, 0.32, 0.45),
          new THREE.MeshStandardMaterial({
            color: '#FFFFFF',
            emissive: '#38BDF8',
            emissiveIntensity: 0.9,
          })
        );
        packetGroup.add(core);
        const shell = new THREE.Mesh(
          new THREE.BoxGeometry(0.75, 0.46, 0.75),
          new THREE.MeshStandardMaterial({
            color: '#2DD4BF',
            transparent: true,
            opacity: 0.45,
            roughness: 0.2,
          })
        );
        packetGroup.add(shell);
        scene.add(packetGroup);

        // Pulse rings along physical wire
        const bits: THREE.Mesh[] = [];
        for (let i = 0; i < 8; i++) {
          const bit = new THREE.Mesh(
            new THREE.SphereGeometry(0.11, 12, 12),
            new THREE.MeshStandardMaterial({
              color: i % 2 === 0 ? '#2DD4BF' : '#FBBF24',
              emissive: i % 2 === 0 ? '#14B8A6' : '#D97706',
              emissiveIntensity: 0.9,
            })
          );
          scene.add(bit);
          bits.push(bit);
        }

        return (elapsed: number) => {
          const cycle = (elapsed * 0.22) % 1;
          let x = -4.2;
          let y = 2.1;
          let scale = 0.65;
          if (cycle < 0.28) {
            const t = cycle / 0.28;
            x = -4.2;
            y = 2.1 - t * 4.2;
            scale = 0.65 + t * 0.75;
          } else if (cycle < 0.46) {
            const t = (cycle - 0.28) / 0.18;
            x = -4.2 + t * 4.2;
            y = -2.1;
            scale = 1.4;
          } else if (cycle < 0.56) {
            const t = (cycle - 0.46) / 0.1;
            x = 0;
            y = -2.1 + Math.sin(t * Math.PI) * 1.4;
            scale = 1.15;
          } else if (cycle < 0.72) {
            const t = (cycle - 0.56) / 0.16;
            x = t * 4.2;
            y = -2.1;
            scale = 1.4;
          } else {
            const t = (cycle - 0.72) / 0.28;
            x = 4.2;
            y = -2.1 + t * 4.2;
            scale = 1.4 - t * 0.75;
          }
          packetGroup.position.set(x, y, 0.95);
          shell.scale.setScalar(scale);
          packetGroup.rotation.y = elapsed * 1.4;

          bits.forEach((b, idx) => {
            const bt = ((elapsed * 0.55 + idx * 0.125) % 1);
            b.position.set(-4.0 + bt * 8.0, -2.1 + Math.sin(elapsed * 8 + idx) * 0.16, 0);
          });
        };
      }

      if (mode === 'signal') {
        // 3D Quadrature Carrier Helix + Modulated Wave
        const count = 180;
        const helixPositions = new Float32Array(count * 3);
        const helixGeo = new THREE.BufferGeometry();
        helixGeo.setAttribute('position', new THREE.BufferAttribute(helixPositions, 3));
        const helixLine = new THREE.Line(
          helixGeo,
          new THREE.LineBasicMaterial({ color: '#2DD4BF' })
        );
        scene.add(helixLine);

        const iPositions = new Float32Array(count * 3);
        const iGeo = new THREE.BufferGeometry();
        iGeo.setAttribute('position', new THREE.BufferAttribute(iPositions, 3));
        const iLine = new THREE.Line(iGeo, new THREE.LineBasicMaterial({ color: '#38BDF8' }));
        scene.add(iLine);

        const qPositions = new Float32Array(count * 3);
        const qGeo = new THREE.BufferGeometry();
        qGeo.setAttribute('position', new THREE.BufferAttribute(qPositions, 3));
        const qLine = new THREE.Line(qGeo, new THREE.LineBasicMaterial({ color: '#FBBF24' }));
        scene.add(qLine);

        // Digital NRZ bit blocks along center axis
        const bits = [1, 0, 1, 1, 0, 1, 0, 0];
        bits.forEach((b, i) => {
          const bar = new THREE.Mesh(
            new THREE.BoxGeometry(1.15, b ? 0.9 : 0.2, 0.25),
            new THREE.MeshStandardMaterial({
              color: b ? '#38BDF8' : '#334155',
              emissive: b ? '#0284C7' : '#000000',
              emissiveIntensity: 0.45,
            })
          );
          bar.position.set(-4.2 + i * 1.2, -1.7 + (b ? 0.45 : 0.1), 0);
          scene.add(bar);
        });

        return (elapsed: number) => {
          const hp = helixGeo.attributes.position as THREE.BufferAttribute;
          const ip = iGeo.attributes.position as THREE.BufferAttribute;
          const qp = qGeo.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < count; i++) {
            const u = i / (count - 1);
            const x = -5.2 + u * 10.4;
            const sym = Math.floor(u * 8);
            const phaseShift = (sym % 4) * (Math.PI / 2);
            const angle = u * Math.PI * 16 - elapsed * 3.5 + phaseShift;
            const amp = 1.35;
            const y = Math.sin(angle) * amp + 0.5;
            const z = Math.cos(angle) * amp;
            hp.setXYZ(i, x, y, z);
            ip.setXYZ(i, x, y, -2.2);
            qp.setXYZ(i, x, -2.0, z);
          }
          hp.needsUpdate = true;
          ip.needsUpdate = true;
          qp.needsUpdate = true;
        };
      }

      // Orbital Satellite Link mode
      const earth = new THREE.Mesh(
        new THREE.SphereGeometry(1.85, 36, 36),
        new THREE.MeshStandardMaterial({
          color: '#0E3A6B',
          roughness: 0.55,
          metalness: 0.15,
        })
      );
      scene.add(earth);

      const wireEarth = new THREE.LineSegments(
        new THREE.WireframeGeometry(new THREE.SphereGeometry(1.88, 18, 12)),
        new THREE.LineBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.25 })
      );
      scene.add(wireEarth);

      const sats: { mesh: THREE.Group; radius: number; speed: number; tilt: number; phase: number }[] = [];
      const rings = [
        { r: 4.1, tilt: 0, count: 3, color: '#FBBF24', speed: 0.32 },
        { r: 3.0, tilt: Math.PI / 3.2, count: 4, color: '#2DD4BF', speed: 0.65 },
        { r: 2.35, tilt: Math.PI / 2.05, count: 5, color: '#38BDF8', speed: 1.05 },
      ];

      rings.forEach((ring) => {
        const orbitGeo = new THREE.TorusGeometry(ring.r, 0.015, 8, 96);
        const orbitMat = new THREE.MeshBasicMaterial({
          color: ring.color,
          transparent: true,
          opacity: 0.35,
        });
        const torus = new THREE.Mesh(orbitGeo, orbitMat);
        torus.rotation.x = Math.PI / 2 + ring.tilt;
        scene.add(torus);

        for (let i = 0; i < ring.count; i++) {
          const g = new THREE.Group();
          const body = new THREE.Mesh(
            new THREE.BoxGeometry(0.24, 0.14, 0.14),
            new THREE.MeshStandardMaterial({
              color: ring.color,
              emissive: ring.color,
              emissiveIntensity: 0.45,
            })
          );
          const panel = new THREE.Mesh(
            new THREE.BoxGeometry(0.62, 0.03, 0.18),
            new THREE.MeshStandardMaterial({ color: '#93C5FD', metalness: 0.7, roughness: 0.2 })
          );
          g.add(body, panel);
          scene.add(g);
          sats.push({
            mesh: g,
            radius: ring.r,
            speed: ring.speed,
            tilt: ring.tilt,
            phase: (i / ring.count) * Math.PI * 2,
          });
        }
      });

      return (elapsed: number) => {
        earth.rotation.y = elapsed * 0.14;
        wireEarth.rotation.y = elapsed * 0.14;
        sats.forEach((s) => {
          const a = elapsed * s.speed + s.phase;
          const x = Math.cos(a) * s.radius;
          const z0 = Math.sin(a) * s.radius;
          const y = z0 * Math.sin(s.tilt);
          const z = z0 * Math.cos(s.tilt);
          s.mesh.position.set(x, y, z);
          s.mesh.lookAt(0, 0, 0);
        });
      };
    },
    [mode]
  );

  return (
    <div className="overflow-hidden rounded-xl border border-[#1E3250] bg-[#08111F] text-white shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E3250] bg-[#0D1A2D] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#2DD4BF]" />
          <span className="font-display text-xs font-semibold text-slate-200">
            Live 3D Telecommunications Bench
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'stack', label: 'OSI 7-Layer Flow' },
            { id: 'signal', label: 'I/Q Carrier Helix' },
            { id: 'orbital', label: 'GEO / MEO / LEO Orbits' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id as HeroMode)}
              className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                mode === tab.id
                  ? 'bg-[#0052CC] text-white'
                  : 'bg-[#152640] text-slate-300 hover:bg-[#1D3558]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <ThreeCanvas
        height={360}
        initialRadius={mode === 'orbital' ? 9.5 : 11.2}
        initialTheta={0.42}
        initialPhi={1.18}
        autoRotateSpeed={mode === 'orbital' ? 0.14 : 0.08}
        onBuildScene={buildScene}
        deps={[mode]}
      />

      <div className="border-t border-[#1E3250] bg-[#0C1728] px-4 py-2 text-xs text-slate-300">
        {mode === 'stack' &&
          'Watch a message descend Layers 7→1 (encapsulation), cross the physical medium via an L3 router, and decapsulate at the destination.'}
        {mode === 'signal' &&
          '3D Quadrature carrier helix: In-phase (I) projection on the back wall, Quadrature (Q) on the floor, modulated by binary data.'}
        {mode === 'orbital' &&
          'Simultaneous GEO (equatorial, 35,786 km), MEO (inclined GPS), and LEO (polar Iridium) constellations orbiting Earth.'}
      </div>
    </div>
  );
};
