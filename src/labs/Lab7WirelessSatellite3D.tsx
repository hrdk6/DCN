import React, { useState, useCallback } from 'react';
import * as THREE from 'three';
import { ThreeCanvas, ThreeSceneContext } from './ThreeCanvas';

type WirelessMode = 'geo' | 'meo' | 'leo' | 'cellular';

export const Lab7WirelessSatellite3D: React.FC = () => {
  const [mode, setMode] = useState<WirelessMode>('geo');
  const [reuseFactor, setReuseFactor] = useState<4 | 7>(7);
  const [handoffType, setHandoffType] = useState<'hard' | 'soft'>('soft');

  const buildScene = useCallback(
    ({ scene, setTarget }: ThreeSceneContext) => {
      setTarget(0, 0, 0);

      if (mode === 'cellular') {
        const grid = new THREE.GridHelper(18, 18, '#1E3A5F', '#0F1F36');
        grid.position.y = -0.6;
        scene.add(grid);

        // Build 3D hexagonal cellular reuse grid (N=4 or N=7)
        const palette = ['#38BDF8', '#2DD4BF', '#FBBF24', '#A78BFA', '#F97316', '#34D399', '#F472B6'];
        const hexRadius = 1.05;
        const coords: [number, number, number][] = [];
        for (let q = -2; q <= 2; q++) {
          for (let r = -2; r <= 2; r++) {
            if (Math.abs(q + r) <= 2) {
              const idx = (((q * 2 + r * 3) % reuseFactor) + reuseFactor) % reuseFactor;
              coords.push([q, r, idx]);
            }
          }
        }

        const towers: THREE.Vector3[] = [];
        coords.forEach(([q, r, colorIdx]) => {
          const x = hexRadius * 1.55 * q;
          const z = hexRadius * Math.sqrt(3) * (r + q / 2) * 1.03;
          const hex = new THREE.Mesh(
            new THREE.CylinderGeometry(hexRadius * 0.94, hexRadius * 0.94, 0.22, 6),
            new THREE.MeshStandardMaterial({
              color: palette[colorIdx],
              roughness: 0.45,
              transparent: true,
              opacity: 0.72,
            })
          );
          hex.position.set(x, -0.3, z);
          scene.add(hex);

          // Base Station (BS) antenna mast in center of cell
          const bs = new THREE.Mesh(
            new THREE.CylinderGeometry(0.05, 0.1, 0.75, 8),
            new THREE.MeshStandardMaterial({ color: '#E2E8F0', emissive: '#38BDF8', emissiveIntensity: 0.25 })
          );
          bs.position.set(x, 0.18, z);
          scene.add(bs);
          if ((q === 0 && r === 0) || (q === 1 && r === 0)) {
            towers.push(new THREE.Vector3(x, 0.55, z));
          }
        });

        // Mobile Station (MS) moving from cell (0,0) to cell (1,0) demonstrating Hard vs Soft Handoff!
        const ms = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 16, 16),
          new THREE.MeshStandardMaterial({ color: '#FFFFFF', emissive: '#FBBF24', emissiveIntensity: 1 })
        );
        scene.add(ms);

        const beam1Geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
        const beam1 = new THREE.Line(beam1Geo, new THREE.LineBasicMaterial({ color: '#2DD4BF' }));
        const beam2Geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
        const beam2 = new THREE.Line(beam2Geo, new THREE.LineBasicMaterial({ color: '#FBBF24' }));
        scene.add(beam1, beam2);

        const tA = towers[0] || new THREE.Vector3(0, 0.55, 0);
        const tB = towers[1] || new THREE.Vector3(1.62, 0.55, 0.92);

        return (elapsed: number) => {
          const u = (Math.sin(elapsed * 0.9) + 1) / 2;
          const pos = new THREE.Vector3().lerpVectors(
            new THREE.Vector3(tA.x, 0.22, tA.z),
            new THREE.Vector3(tB.x, 0.22, tB.z),
            u
          );
          ms.position.copy(pos);

          const p1 = beam1Geo.attributes.position as THREE.BufferAttribute;
          const p2 = beam2Geo.attributes.position as THREE.BufferAttribute;

          if (handoffType === 'hard') {
            // Break before make at boundary u=0.5 (brief gap between 0.46 and 0.54!)
            beam1.visible = u < 0.46;
            beam2.visible = u > 0.54;
          } else {
            // Make before break: both beams connected in overlap zone [0.3, 0.7]!
            beam1.visible = u < 0.72;
            beam2.visible = u > 0.28;
          }

          p1.setXYZ(0, pos.x, pos.y, pos.z);
          p1.setXYZ(1, tA.x, tA.y, tA.z);
          p1.needsUpdate = true;

          p2.setXYZ(0, pos.x, pos.y, pos.z);
          p2.setXYZ(1, tB.x, tB.y, tB.z);
          p2.needsUpdate = true;
        };
      }

      // SATELLITE EARTH CONSTELLATIONS (GEO / MEO GPS / LEO IRIDIUM)
      const earth = new THREE.Mesh(
        new THREE.SphereGeometry(1.75, 40, 40),
        new THREE.MeshStandardMaterial({ color: '#0E3A6B', roughness: 0.5, metalness: 0.15 })
      );
      scene.add(earth);
      const wire = new THREE.LineSegments(
        new THREE.WireframeGeometry(new THREE.SphereGeometry(1.78, 20, 14)),
        new THREE.LineBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.28 })
      );
      scene.add(wire);

      const makeSat = (color: string) => {
        const g = new THREE.Group();
        const body = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.16, 0.16),
          new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.65 })
        );
        const wing = new THREE.Mesh(
          new THREE.BoxGeometry(0.68, 0.03, 0.2),
          new THREE.MeshStandardMaterial({ color: '#93C5FD', metalness: 0.7, roughness: 0.2 })
        );
        g.add(body, wing);
        scene.add(g);
        return g;
      };

      if (mode === 'geo') {
        // 3 Geostationary satellites 120° apart on equatorial orbit with coverage cones!
        const R = 4.35;
        const orbit = new THREE.Mesh(
          new THREE.TorusGeometry(R, 0.02, 10, 96).rotateX(Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: '#FBBF24', transparent: true, opacity: 0.5 })
        );
        scene.add(orbit);

        const sats: { g: THREE.Group; cone: THREE.Mesh; phase: number }[] = [];
        for (let i = 0; i < 3; i++) {
          const g = makeSat('#FBBF24');
          const cone = new THREE.Mesh(
            new THREE.ConeGeometry(1.65, R - 1.3, 24, 1, true),
            new THREE.MeshBasicMaterial({
              color: '#FBBF24',
              transparent: true,
              opacity: 0.13,
              side: THREE.DoubleSide,
            })
          );
          scene.add(cone);
          sats.push({ g, cone, phase: (i * Math.PI * 2) / 3 });
        }

        return (elapsed: number) => {
          // Earth and GEO satellites rotate at IDENTICAL angular speed -> stationary over spot!
          const rot = elapsed * 0.22;
          earth.rotation.y = rot;
          wire.rotation.y = rot;
          sats.forEach((s) => {
            const a = -rot + s.phase;
            const pos = new THREE.Vector3(Math.cos(a) * R, 0, Math.sin(a) * R);
            s.g.position.copy(pos);
            s.g.lookAt(0, 0, 0);

            const mid = pos.clone().multiplyScalar(0.55);
            s.cone.position.copy(mid);
            s.cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pos.clone().normalize());
          });
        };
      }

      if (mode === 'meo') {
        // 24 GPS satellites across 6 inclined orbital planes (55° inclination)
        const R = 3.25;
        const gpsSats: { g: THREE.Group; planeRot: number; phase: number }[] = [];
        for (let p = 0; p < 6; p++) {
          const planeY = (p / 6) * Math.PI * 2;
          const ringGroup = new THREE.Group();
          ringGroup.rotation.y = planeY;
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(R, 0.014, 8, 72),
            new THREE.MeshBasicMaterial({ color: '#2DD4BF', transparent: true, opacity: 0.28 })
          );
          ring.rotation.x = Math.PI / 2 - 0.96; // ~55° inclination
          ringGroup.add(ring);
          scene.add(ringGroup);

          for (let k = 0; k < 4; k++) {
            const g = makeSat('#2DD4BF');
            gpsSats.push({ g, planeRot: planeY, phase: (k / 4) * Math.PI * 2 + p * 0.4 });
          }
        }

        return (elapsed: number) => {
          earth.rotation.y = elapsed * 0.14;
          wire.rotation.y = elapsed * 0.14;
          const inc = 0.96;
          gpsSats.forEach((s) => {
            const a = elapsed * 0.48 + s.phase;
            const x0 = Math.cos(a) * R;
            const z0 = Math.sin(a) * R;
            const y1 = z0 * Math.sin(inc);
            const z1 = z0 * Math.cos(inc);
            const x = x0 * Math.cos(s.planeRot) + z1 * Math.sin(s.planeRot);
            const z = -x0 * Math.sin(s.planeRot) + z1 * Math.cos(s.planeRot);
            s.g.position.set(x, y1, z);
            s.g.lookAt(0, 0, 0);
          });
        };
      }

      // LEO IRIDIUM CONSTELLATION: 6 polar orbits × 11 satellites = 66 satellites @ 750 km
      const R = 2.45;
      const leoSats: { mesh: THREE.Mesh; planeRot: number; phase: number }[] = [];
      for (let p = 0; p < 6; p++) {
        const planeY = (p / 6) * Math.PI;
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(R, 0.012, 8, 72),
          new THREE.MeshBasicMaterial({ color: '#F472B6', transparent: true, opacity: 0.3 })
        );
        ring.rotation.y = planeY;
        scene.add(ring);

        for (let k = 0; k < 11; k++) {
          const sat = new THREE.Mesh(
            new THREE.SphereGeometry(0.085, 10, 10),
            new THREE.MeshStandardMaterial({ color: '#F472B6', emissive: '#EC4899', emissiveIntensity: 0.85 })
          );
          scene.add(sat);
          leoSats.push({ mesh: sat, planeRot: planeY, phase: (k / 11) * Math.PI * 2 });
        }
      }

      return (elapsed: number) => {
        earth.rotation.y = elapsed * 0.14;
        wire.rotation.y = elapsed * 0.14;
        leoSats.forEach((s) => {
          const a = elapsed * 0.85 + s.phase;
          const x0 = Math.cos(a) * R;
          const y = Math.sin(a) * R;
          const x = x0 * Math.cos(s.planeRot);
          const z = -x0 * Math.sin(s.planeRot);
          s.mesh.position.set(x, y, z);
        });
      };
    },
    [mode, reuseFactor, handoffType]
  );

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#1E3250] bg-[#08111F] text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E3250] bg-[#0D1A2D] px-4 py-3">
        <div>
          <h4 className="font-display text-sm font-semibold text-white">
            Interactive 3D Lab: Satellite Orbits (GEO / MEO / LEO) &amp; Cellular Frequency Reuse
          </h4>
          <p className="text-xs text-slate-400">
            Orbit Earth to inspect 3-sat GEO coverage, 24-sat GPS MEO, 66-sat Iridium LEO, or 3D cellular handoff
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['geo', 'GEO (35,786 km)'],
              ['meo', 'MEO GPS (24 sats)'],
              ['leo', 'LEO Iridium (66 sats)'],
              ['cellular', 'Cellular Reuse & Handoff'],
            ] as [WirelessMode, string][]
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

      {mode === 'cellular' && (
        <div className="flex flex-wrap items-center gap-4 border-b border-[#1E3250] bg-[#0C1728] px-4 py-2 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-300">Frequency Reuse Factor:</span>
            {([4, 7] as const).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setReuseFactor(n)}
                className={`rounded px-2.5 py-1 font-mono-tech ${
                  reuseFactor === n ? 'bg-[#0D9488] text-white' : 'bg-[#162742] text-slate-300'
                }`}
              >
                N = {n}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-300">Handoff:</span>
            <button
              type="button"
              onClick={() => setHandoffType('hard')}
              className={`rounded px-2.5 py-1 ${
                handoffType === 'hard' ? 'bg-amber-600 text-white' : 'bg-[#162742] text-slate-300'
              }`}
            >
              Hard Handoff (Break-before-Make)
            </button>
            <button
              type="button"
              onClick={() => setHandoffType('soft')}
              className={`rounded px-2.5 py-1 ${
                handoffType === 'soft' ? 'bg-[#0D9488] text-white' : 'bg-[#162742] text-slate-300'
              }`}
            >
              Soft Handoff (Make-before-Break)
            </button>
          </div>
        </div>
      )}

      <ThreeCanvas
        height={340}
        initialRadius={mode === 'cellular' ? 9.8 : 10.6}
        initialTheta={0.5}
        initialPhi={mode === 'cellular' ? 0.92 : 1.15}
        autoRotateSpeed={0.1}
        onBuildScene={buildScene}
        deps={[mode, reuseFactor, handoffType]}
      />

      <div className="border-t border-[#1E3250] bg-[#0D1A2D] px-4 py-2.5 text-xs text-slate-300">
        {mode === 'geo' &&
          'GEO (Equatorial, 35,786 km): Period = (1/100)·(35786 + 6378)^1.5 = 86,579 s = 24 h (matches Earth rotation). Minimum 3 satellites spaced 120° apart provide global coverage.'}
        {mode === 'meo' &&
          'MEO GPS (18,000 km, between Lower & Upper Van Allen belts): 24 satellites in 6 inclined orbits so at least 4 satellites are visible anywhere on Earth for 3D Trilateration & clock offset correction.'}
        {mode === 'leo' &&
          'LEO (500–2000 km, polar orbits, period 90–120 min, RTT < 20 ms): Iridium uses 66 satellites in 6 orbits (11/orbit) at 750 km using ISL, UML, and GWL links. Teledesic uses 288 satellites in 12 orbits at 1350 km.'}
        {mode === 'cellular' &&
          `Cellular Reuse Pattern N = ${reuseFactor} (${reuseFactor === 4 ? '1 separating cell' : '2 separating cells'} between reusing frequencies). ${handoffType === 'soft' ? 'Soft Handoff: MS communicates with 2 base stations simultaneously before breaking old link.' : 'Hard Handoff: MS breaks old BS connection before connecting to new BS (rough transition).'}`}
      </div>
    </div>
  );
};
