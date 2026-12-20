import React, { useState, useCallback, useMemo } from 'react';
import * as THREE from 'three';
import { ThreeCanvas, ThreeSceneContext } from './ThreeCanvas';

type MacMode = 'aloha' | 'csmacd' | 'csmaca' | 'token';

function ipToInt(ip: string): number {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((p) => Number.isNaN(p) || p < 0 || p > 255)) return 0;
  return (((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3]) >>> 0;
}

function intToIp(num: number): string {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
}

export const Lab6MacIpSubnet3D: React.FC = () => {
  const [macMode, setMacMode] = useState<MacMode>('csmacd');
  const [baseCidr, setBaseCidr] = useState('14.24.74.0/24');
  const [reqHosts, setReqHosts] = useState('120, 60, 10');

  // VLSM Subnet Calculator (defaults to Exam Example 18.5 from Module 4 slides!)
  const subnetPlan = useMemo(() => {
    const [ipStr, prefixStr] = baseCidr.split('/');
    const prefix = Math.min(30, Math.max(8, Number(prefixStr) || 24));
    const totalAddrs = Math.pow(2, 32 - prefix);
    const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    const netStart = (ipToInt(ipStr || '14.24.74.0') & mask) >>> 0;
    const netEnd = (netStart + totalAddrs - 1) >>> 0;

    const reqs = reqHosts
      .split(/[,\s]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && n > 0)
      .sort((a, b) => b - a); // Largest first rule from Forouzan!

    let cursor = netStart;
    const blocks = reqs.map((req, idx) => {
      const pow = Math.ceil(Math.log2(req));
      const alloc = Math.pow(2, Math.max(1, pow));
      const subPrefix = 32 - Math.max(1, pow);
      // Align cursor to divisibility requirement
      if (cursor % alloc !== 0) {
        cursor = Math.ceil(cursor / alloc) * alloc;
      }
      const first = cursor >>> 0;
      const last = (cursor + alloc - 1) >>> 0;
      const overflow = last > netEnd;
      cursor += alloc;
      return {
        idx: idx + 1,
        requested: req,
        allocated: alloc,
        subPrefix,
        firstIp: intToIp(first),
        lastIp: intToIp(last),
        overflow,
      };
    });
    const used = blocks.reduce((acc, b) => acc + b.allocated, 0);
    return { netStartIp: intToIp(netStart), netEndIp: intToIp(netEnd), totalAddrs, prefix, blocks, unused: Math.max(0, totalAddrs - used) };
  }, [baseCidr, reqHosts]);

  const buildScene = useCallback(
    ({ scene, setTarget }: ThreeSceneContext) => {
      setTarget(0, 0, 0);
      const grid = new THREE.GridHelper(18, 18, '#1E3A5F', '#0F1F36');
      grid.position.y = -2.0;
      scene.add(grid);

      if (macMode === 'csmacd' || macMode === 'aloha') {
        // Shared Bus Channel with stations A, B, C, D and live collision wave!
        const bus = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 10, 12).rotateZ(Math.PI / 2),
          new THREE.MeshStandardMaterial({ color: '#475569' })
        );
        scene.add(bus);

        const xs = [-4.0, -1.3, 1.3, 4.0];
        xs.forEach((x, idx) => {
          const st = new THREE.Mesh(
            new THREE.BoxGeometry(0.85, 0.65, 0.7),
            new THREE.MeshStandardMaterial({
              color: idx === 0 || idx === 2 ? '#38BDF8' : '#64748B',
              emissive: idx === 0 || idx === 2 ? '#0284C7' : '#000000',
              emissiveIntensity: 0.35,
            })
          );
          st.position.set(x, 1.15, 0);
          scene.add(st);

          const drop = new THREE.Mesh(
            new THREE.CylinderGeometry(0.04, 0.04, 1.15, 8),
            new THREE.MeshStandardMaterial({ color: '#94A3B8' })
          );
          drop.position.set(x, 0.55, 0);
          scene.add(drop);
        });

        // Two propagating frame waves from Station A (-4.0) and Station C (+1.3) colliding!
        const waveA = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.22, 1, 14).rotateZ(Math.PI / 2),
          new THREE.MeshStandardMaterial({ color: '#38BDF8', emissive: '#0284C7', emissiveIntensity: 0.7, transparent: true, opacity: 0.75 })
        );
        const waveC = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.22, 1, 14).rotateZ(Math.PI / 2),
          new THREE.MeshStandardMaterial({ color: '#2DD4BF', emissive: '#0D9488', emissiveIntensity: 0.7, transparent: true, opacity: 0.75 })
        );
        const flash = new THREE.Mesh(
          new THREE.SphereGeometry(0.55, 18, 18),
          new THREE.MeshStandardMaterial({ color: '#EF4444', emissive: '#DC2626', emissiveIntensity: 1, transparent: true, opacity: 0 })
        );
        flash.position.set(-1.35, 0, 0);
        scene.add(waveA, waveC, flash);

        return (elapsed: number) => {
          const cycle = (elapsed * 0.26) % 1;
          const lenA = Math.min(5.2, cycle * 8.5);
          waveA.scale.set(Math.max(0.1, lenA), 1, 1);
          waveA.position.set(-4.0 + lenA / 2, 0, 0);

          const tC = Math.max(0, cycle - 0.14);
          const lenC = Math.min(5.2, tC * 8.5);
          waveC.scale.set(Math.max(0.05, lenC), 1, 1);
          waveC.position.set(1.3 - lenC / 2, 0, 0);

          const collided = cycle > 0.38 && cycle < 0.78;
          (flash.material as THREE.MeshStandardMaterial).opacity = collided ? 0.65 + Math.sin(elapsed * 22) * 0.3 : 0;
          flash.scale.setScalar(collided ? 1 + (cycle - 0.38) * 1.4 : 0.1);
        };
      }

      if (macMode === 'csmaca') {
        // Hidden Station Problem (B -> A <- C) solved by RTS/CTS/NAV spheres!
        const posB = new THREE.Vector3(-3.8, 0, 0);
        const posA = new THREE.Vector3(0, 0, 0);
        const posC = new THREE.Vector3(3.8, 0, 0);
        [
          { p: posB, col: '#38BDF8' },
          { p: posA, col: '#2DD4BF' },
          { p: posC, col: '#FBBF24' },
        ].forEach(({ p, col }) => {
          const node = new THREE.Mesh(
            new THREE.CylinderGeometry(0.32, 0.45, 0.9, 16),
            new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.4 })
          );
          node.position.copy(p);
          scene.add(node);
        });

        const rtsRing = new THREE.Mesh(
          new THREE.RingGeometry(0.2, 0.35, 36).rotateX(-Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: '#38BDF8', side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
        );
        rtsRing.position.copy(posB);
        scene.add(rtsRing);

        const ctsRing = new THREE.Mesh(
          new THREE.RingGeometry(0.2, 0.35, 36).rotateX(-Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: '#2DD4BF', side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
        );
        ctsRing.position.copy(posA);
        scene.add(ctsRing);

        const navShield = new THREE.Mesh(
          new THREE.SphereGeometry(0.85, 20, 20),
          new THREE.MeshStandardMaterial({ color: '#F59E0B', transparent: true, opacity: 0.28, wireframe: true })
        );
        navShield.position.copy(posC);
        scene.add(navShield);

        return (elapsed: number) => {
          const t = (elapsed * 0.32) % 1;
          if (t < 0.45) {
            const u = t / 0.45;
            rtsRing.scale.setScalar(1 + u * 11);
            (rtsRing.material as THREE.MeshBasicMaterial).opacity = 0.85 * (1 - u);
            ctsRing.scale.setScalar(0.01);
            navShield.visible = false;
          } else {
            const u = (t - 0.45) / 0.55;
            rtsRing.scale.setScalar(0.01);
            ctsRing.scale.setScalar(1 + u * 12);
            (ctsRing.material as THREE.MeshBasicMaterial).opacity = 0.85 * (1 - u);
            navShield.visible = u > 0.35;
            navShield.rotation.y = elapsed * 2;
          }
        };
      }

      // TOKEN RING / DUAL RING (FDDI)
      const r = 3.2;
      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.055, 10, 64).rotateX(Math.PI / 2),
        new THREE.MeshStandardMaterial({ color: '#2DD4BF', emissive: '#0D9488', emissiveIntensity: 0.5 })
      );
      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(r - 0.35, 0.035, 10, 64).rotateX(Math.PI / 2),
        new THREE.MeshStandardMaterial({ color: '#FBBF24', transparent: true, opacity: 0.45 })
      );
      scene.add(ring1, ring2);

      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const st = new THREE.Mesh(
          new THREE.BoxGeometry(0.68, 0.5, 0.55),
          new THREE.MeshStandardMaterial({ color: '#38BDF8', emissive: '#0284C7', emissiveIntensity: 0.35 })
        );
        st.position.set(Math.cos(a) * r, 0.3, Math.sin(a) * r);
        scene.add(st);
      }

      const token = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.09, 12, 24),
        new THREE.MeshStandardMaterial({ color: '#FBBF24', emissive: '#F59E0B', emissiveIntensity: 1 })
      );
      token.rotation.x = Math.PI / 2;
      scene.add(token);

      return (elapsed: number) => {
        const a = elapsed * 1.4;
        token.position.set(Math.cos(a) * r, 0.72, Math.sin(a) * r);
        token.rotation.z = elapsed * 4;
      };
    },
    [macMode]
  );

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#1E3250] bg-[#08111F] text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E3250] bg-[#0D1A2D] px-4 py-3">
        <div>
          <h4 className="font-display text-sm font-semibold text-white">
            Interactive 3D Lab: MAC Access Protocols &amp; Live CIDR VLSM Subnetting Designer
          </h4>
          <p className="text-xs text-slate-400">
            Visualize CSMA/CD collisions, CSMA/CA hidden-station RTS/CTS/NAV, Dual Token Ring, and solve CIDR subnet problems live
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['aloha', 'ALOHA'],
              ['csmacd', 'CSMA/CD Collision'],
              ['csmaca', 'CSMA/CA (RTS/CTS/NAV)'],
              ['token', 'Token Dual-Ring'],
            ] as [MacMode, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMacMode(id)}
              className={`rounded px-2.5 py-1.5 text-xs font-medium ${
                macMode === id ? 'bg-[#0052CC] text-white' : 'bg-[#162742] text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <ThreeCanvas
        height={290}
        initialRadius={10.5}
        initialTheta={0.3}
        initialPhi={1.08}
        autoRotateSpeed={0.05}
        onBuildScene={buildScene}
        deps={[macMode]}
      />

      <div className="border-t border-[#1E3250] bg-[#0C1728] px-4 py-2 text-xs text-slate-300">
        {macMode === 'aloha' &&
          'Pure ALOHA vulnerable time = 2×T_fr (S_max = 18.4% at G = 0.5). Slotted ALOHA halves vulnerable time to T_fr (S_max = 36.8% at G = 1).'}
        {macMode === 'csmacd' &&
          'CSMA/CD (Wired LAN): Monitors medium while transmitting. Collision creates abnormal (2×) energy → abort + send jamming signal. Requires T_fr ≥ 2·T_p (Min frame = 512 bits / 64 bytes @ 10 Mbps).'}
        {macMode === 'csmaca' &&
          'CSMA/CA (Wireless): Station B sends RTS (reaches A, not hidden C). A replies CTS (reaches both B & C). Station C activates NAV timer and defers, solving the Hidden-Station Problem!'}
        {macMode === 'token' &&
          'Token Passing (Controlled Access): Token circulates along logical ring. Dual Ring (FDDI/CDDI) keeps an auxiliary reverse ring for automatic recovery if a link fails.'}
      </div>

      {/* Interactive CIDR / VLSM Subnetting Designer */}
      <div className="border-t border-[#1E3250] bg-[#0D1A2D] p-4 text-xs">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-display text-sm font-semibold text-[#2DD4BF]">
              Live CIDR / VLSM Subnetting Designer (Preloaded with Exam Example 18.5)
            </div>
            <div className="text-slate-400">
              Allocates largest subblock first, rounds up to power of 2, ensures start address divisibility
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-1.5">
              <span className="text-slate-300">Block:</span>
              <input
                type="text"
                value={baseCidr}
                onChange={(e) => setBaseCidr(e.target.value)}
                className="w-36 rounded border border-[#2B4368] bg-[#08111F] px-2 py-1 font-mono-tech text-sky-300"
              />
            </label>
            <label className="flex items-center gap-1.5">
              <span className="text-slate-300">Subnets needed:</span>
              <input
                type="text"
                value={reqHosts}
                onChange={(e) => setReqHosts(e.target.value)}
                className="w-32 rounded border border-[#2B4368] bg-[#08111F] px-2 py-1 font-mono-tech text-amber-300"
              />
            </label>
          </div>
        </div>

        <div className="overflow-x-auto rounded border border-[#1E3250] bg-[#08111F]">
          <table className="w-full text-left font-mono-tech text-[11px]">
            <thead className="border-b border-[#1E3250] bg-[#112038] text-slate-300">
              <tr>
                <th className="px-3 py-2">Subnet</th>
                <th className="px-3 py-2">Requested</th>
                <th className="px-3 py-2">Allocated (2ᵏ)</th>
                <th className="px-3 py-2">Prefix (n_sub)</th>
                <th className="px-3 py-2">First Address</th>
                <th className="px-3 py-2">Last Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#162742]">
              {subnetPlan.blocks.map((b) => (
                <tr key={b.idx} className={b.overflow ? 'bg-red-950/40 text-red-300' : 'text-slate-200'}>
                  <td className="px-3 py-1.5">Subnet {b.idx}</td>
                  <td className="px-3 py-1.5">{b.requested}</td>
                  <td className="px-3 py-1.5 text-amber-300">{b.allocated}</td>
                  <td className="px-3 py-1.5 text-teal-300">/{b.subPrefix}</td>
                  <td className="px-3 py-1.5 text-sky-300">{b.firstIp}/{b.subPrefix}</td>
                  <td className="px-3 py-1.5 text-sky-300">{b.lastIp}/{b.subPrefix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-2 font-mono-tech text-[11px] text-slate-400">
          Block Range: {subnetPlan.netStartIp}/{subnetPlan.prefix} → {subnetPlan.netEndIp}/{subnetPlan.prefix} ({subnetPlan.totalAddrs} total) · Unused addresses remaining: <span className="text-teal-300">{subnetPlan.unused}</span>
        </div>
      </div>
    </div>
  );
};
