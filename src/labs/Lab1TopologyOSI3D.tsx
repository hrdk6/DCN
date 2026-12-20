import React, { useState, useCallback } from 'react';
import * as THREE from 'three';
import { ThreeCanvas, ThreeSceneContext } from './ThreeCanvas';

type TopologyType = 'mesh' | 'star' | 'bus' | 'ring' | 'hybrid';
type LabTab = 'topology' | 'osi';

export const Lab1TopologyOSI3D: React.FC = () => {
  const [tab, setTab] = useState<LabTab>('topology');
  const [topology, setTopology] = useState<TopologyType>('mesh');
  const [nodeCount, setNodeCount] = useState(5);
  const [injectFault, setInjectFault] = useState(false);
  const [osiStep, setOsiStep] = useState<number>(7);

  const linkFormula =
    topology === 'mesh'
      ? `${nodeCount}×(${nodeCount}-1)/2 = ${(nodeCount * (nodeCount - 1)) / 2} duplex (${nodeCount * (nodeCount - 1)} simplex channels)`
      : topology === 'star'
      ? `${nodeCount} dedicated links + 1 central Hub (${injectFault ? 'HUB FAILED → ENTIRE NETWORK DOWN!' : 'Hub active'})`
      : topology === 'bus'
      ? `1 backbone cable + ${nodeCount} drop lines & taps (${injectFault ? 'BACKBONE BREAK → ALL TRANSMISSION STOPS!' : 'Terminated'})`
      : topology === 'ring'
      ? `${nodeCount} point-to-point unidirectional links with repeaters (${injectFault ? 'RING BREAK → UNIDIRECTIONAL RING HALTS!' : 'Token circulating'})`
      : `Star backbone + 3 Bus subnetworks (9 stations)`;

  const buildScene = useCallback(
    ({ scene, setTarget }: ThreeSceneContext) => {
      setTarget(0, 0, 0);
      const grid = new THREE.GridHelper(18, 18, '#1E3A5F', '#0F1F36');
      grid.position.y = -2.2;
      scene.add(grid);

      if (tab === 'osi') {
        const layers = [
          { n: 7, name: 'Application', pdu: 'Message (H7+D7)', color: '#38BDF8', y: 2.4 },
          { n: 6, name: 'Presentation', pdu: 'H6 + D6', color: '#60A5FA', y: 1.6 },
          { n: 5, name: 'Session', pdu: 'H5 + syn + D5', color: '#818CF8', y: 0.8 },
          { n: 4, name: 'Transport', pdu: 'Segments (H4+D4)', color: '#2DD4BF', y: 0.0 },
          { n: 3, name: 'Network', pdu: 'Packet (H3+D3)', color: '#34D399', y: -0.8 },
          { n: 2, name: 'Data Link', pdu: 'Frame (H2+D2+T2)', color: '#FBBF24', y: -1.6 },
          { n: 1, name: 'Physical', pdu: '010101... Bits', color: '#F97316', y: -2.4 },
        ];

        const makeStack = (x: number) => {
          layers.forEach((l) => {
            const active = l.n === osiStep;
            const slab = new THREE.Mesh(
              new THREE.BoxGeometry(2.3, 0.44, 1.4),
              new THREE.MeshStandardMaterial({
                color: l.color,
                emissive: l.color,
                emissiveIntensity: active ? 0.55 : 0.08,
                roughness: 0.35,
                transparent: true,
                opacity: active ? 1 : 0.65,
              })
            );
            slab.position.set(x, l.y, 0);
            scene.add(slab);
          });
        };
        makeStack(-3.8);
        makeStack(3.8);

        // Peer-to-peer logical dashed bridge at selected layer
        const selLayer = layers.find((l) => l.n === osiStep) ?? layers[0];
        const peerGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-2.6, selLayer.y, 0),
          new THREE.Vector3(2.6, selLayer.y, 0),
        ]);
        const peerLine = new THREE.Line(
          peerGeo,
          new THREE.LineDashedMaterial({ color: selLayer.color, dashSize: 0.25, gapSize: 0.15 })
        );
        peerLine.computeLineDistances();
        scene.add(peerLine);

        // Animated nested encapsulation block
        const encapGroup = new THREE.Group();
        const headerCount = 8 - osiStep; // 1 at L7, 7 at L1
        for (let i = 0; i < headerCount; i++) {
          const col = layers[i].color;
          const piece = new THREE.Mesh(
            new THREE.BoxGeometry(0.28, 0.34, 0.44),
            new THREE.MeshStandardMaterial({
              color: col,
              emissive: col,
              emissiveIntensity: 0.4,
            })
          );
          piece.position.x = -((headerCount - 1) * 0.16) + i * 0.32;
          encapGroup.add(piece);
        }
        // Data payload core
        const payload = new THREE.Mesh(
          new THREE.BoxGeometry(0.65, 0.36, 0.46),
          new THREE.MeshStandardMaterial({ color: '#FFFFFF', emissive: '#E0F2FE', emissiveIntensity: 0.3 })
        );
        payload.position.x = headerCount * 0.16 + 0.35;
        encapGroup.add(payload);

        // Add T2 trailer at L2 or L1
        if (osiStep <= 2) {
          const trailer = new THREE.Mesh(
            new THREE.BoxGeometry(0.32, 0.34, 0.44),
            new THREE.MeshStandardMaterial({ color: '#F59E0B', emissive: '#D97706', emissiveIntensity: 0.5 })
          );
          trailer.position.x = payload.position.x + 0.52;
          encapGroup.add(trailer);
        }
        encapGroup.position.set(0, selLayer.y, 1.35);
        scene.add(encapGroup);

        // Physical link
        const cable = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.06, 7.6, 12).rotateZ(Math.PI / 2),
          new THREE.MeshStandardMaterial({ color: '#F97316', emissive: '#EA580C', emissiveIntensity: 0.5 })
        );
        cable.position.set(0, -2.4, 0);
        scene.add(cable);

        return (elapsed: number) => {
          encapGroup.position.x = Math.sin(elapsed * 1.1) * 1.65;
          encapGroup.rotation.y = Math.sin(elapsed * 0.8) * 0.25;
        };
      }

      // TOPOLOGY MODE
      const nodePositions: THREE.Vector3[] = [];
      const pulseSpheres: { mesh: THREE.Mesh; from: THREE.Vector3; to: THREE.Vector3; phase: number }[] = [];

      const addNode = (pos: THREE.Vector3, color = '#38BDF8', isHub = false) => {
        const mesh = new THREE.Mesh(
          isHub ? new THREE.CylinderGeometry(0.65, 0.75, 0.55, 24) : new THREE.BoxGeometry(0.75, 0.55, 0.65),
          new THREE.MeshStandardMaterial({
            color,
            emissive: color,
            emissiveIntensity: 0.28,
            roughness: 0.35,
            metalness: 0.25,
          })
        );
        mesh.position.copy(pos);
        scene.add(mesh);
        return mesh;
      };

      const addLink = (a: THREE.Vector3, b: THREE.Vector3, color = '#2DD4BF', broken = false) => {
        if (broken) {
          const mid = a.clone().lerp(b, 0.42);
          const mid2 = a.clone().lerp(b, 0.58);
          [
            [a, mid],
            [mid2, b],
          ].forEach(([p1, p2]) => {
            const g = new THREE.BufferGeometry().setFromPoints([p1, p2]);
            scene.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: '#EF4444' })));
          });
          const faultMarker = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.22),
            new THREE.MeshStandardMaterial({ color: '#EF4444', emissive: '#DC2626', emissiveIntensity: 0.9 })
          );
          faultMarker.position.copy(a.clone().lerp(b, 0.5));
          scene.add(faultMarker);
          return;
        }
        const dir = new THREE.Vector3().subVectors(b, a);
        const len = dir.length();
        const cyl = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.045, len, 8),
          new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.25 })
        );
        cyl.position.copy(a).addScaledVector(dir, 0.5);
        cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        scene.add(cyl);
      };

      if (topology === 'mesh') {
        const r = 3.2;
        for (let i = 0; i < nodeCount; i++) {
          const ang = (i / nodeCount) * Math.PI * 2;
          const p = new THREE.Vector3(Math.cos(ang) * r, 0, Math.sin(ang) * r);
          nodePositions.push(p);
          addNode(p, '#38BDF8');
        }
        for (let i = 0; i < nodeCount; i++) {
          for (let j = i + 1; j < nodeCount; j++) {
            const broken = injectFault && i === 0 && j === 1;
            addLink(nodePositions[i], nodePositions[j], '#2DD4BF', broken);
            if (!broken && (i + j) % 2 === 0) {
              const s = new THREE.Mesh(
                new THREE.SphereGeometry(0.11, 10, 10),
                new THREE.MeshStandardMaterial({ color: '#FBBF24', emissive: '#F59E0B', emissiveIntensity: 0.9 })
              );
              scene.add(s);
              pulseSpheres.push({ mesh: s, from: nodePositions[i], to: nodePositions[j], phase: (i + j) * 0.27 });
            }
          }
        }
      } else if (topology === 'star') {
        const hubPos = new THREE.Vector3(0, 0.3, 0);
        addNode(hubPos, injectFault ? '#EF4444' : '#FBBF24', true);
        const r = 3.5;
        for (let i = 0; i < nodeCount; i++) {
          const ang = (i / nodeCount) * Math.PI * 2;
          const p = new THREE.Vector3(Math.cos(ang) * r, -0.3, Math.sin(ang) * r);
          addNode(p, injectFault ? '#64748B' : '#38BDF8');
          addLink(hubPos, p, injectFault ? '#EF4444' : '#2DD4BF', false);
          if (!injectFault) {
            const s = new THREE.Mesh(
              new THREE.SphereGeometry(0.12, 10, 10),
              new THREE.MeshStandardMaterial({ color: '#34D399', emissive: '#10B981', emissiveIntensity: 0.9 })
            );
            scene.add(s);
            pulseSpheres.push({ mesh: s, from: p, to: hubPos, phase: i * 0.2 });
          }
        }
      } else if (topology === 'bus') {
        const left = new THREE.Vector3(-4.5, 0, 0);
        const right = new THREE.Vector3(4.5, 0, 0);
        addLink(left, right, '#FBBF24', injectFault);
        // Terminators
        [-4.65, 4.65].forEach((tx) => {
          const term = new THREE.Mesh(
            new THREE.CylinderGeometry(0.16, 0.16, 0.3, 12).rotateZ(Math.PI / 2),
            new THREE.MeshStandardMaterial({ color: '#F97316', emissive: '#EA580C', emissiveIntensity: 0.4 })
          );
          term.position.set(tx, 0, 0);
          scene.add(term);
        });
        for (let i = 0; i < nodeCount; i++) {
          const x = -3.6 + (i / Math.max(1, nodeCount - 1)) * 7.2;
          const tap = new THREE.Vector3(x, 0, 0);
          const st = new THREE.Vector3(x, 0, i % 2 === 0 ? 1.85 : -1.85);
          addNode(st, injectFault ? '#64748B' : '#38BDF8');
          addLink(tap, st, '#38BDF8');
          const tapMesh = new THREE.Mesh(
            new THREE.SphereGeometry(0.14, 12, 12),
            new THREE.MeshStandardMaterial({ color: '#FBBF24' })
          );
          tapMesh.position.copy(tap);
          scene.add(tapMesh);
        }
        if (!injectFault) {
          const s = new THREE.Mesh(
            new THREE.SphereGeometry(0.16, 12, 12),
            new THREE.MeshStandardMaterial({ color: '#2DD4BF', emissive: '#14B8A6', emissiveIntensity: 1 })
          );
          scene.add(s);
          pulseSpheres.push({ mesh: s, from: left, to: right, phase: 0 });
        }
      } else if (topology === 'ring') {
        const r = 3.3;
        for (let i = 0; i < nodeCount; i++) {
          const ang = (i / nodeCount) * Math.PI * 2;
          const p = new THREE.Vector3(Math.cos(ang) * r, 0, Math.sin(ang) * r);
          nodePositions.push(p);
          addNode(p, injectFault ? '#94A3B8' : '#38BDF8');
        }
        for (let i = 0; i < nodeCount; i++) {
          const next = (i + 1) % nodeCount;
          addLink(nodePositions[i], nodePositions[next], '#2DD4BF', injectFault && i === 0);
        }
        if (!injectFault) {
          const token = new THREE.Mesh(
            new THREE.TorusGeometry(0.24, 0.08, 12, 24),
            new THREE.MeshStandardMaterial({ color: '#FBBF24', emissive: '#F59E0B', emissiveIntensity: 0.9 })
          );
          token.rotation.x = Math.PI / 2;
          scene.add(token);
          pulseSpheres.push({ mesh: token, from: nodePositions[0], to: nodePositions[1], phase: -1 });
        }
      } else {
        // Hybrid: Star hub connected to 3 Bus segments (Figure 1.9!)
        const hub = new THREE.Vector3(-3.8, 0.2, 0);
        addNode(hub, '#FBBF24', true);
        [-2.2, 0, 2.2].forEach((zOff, bi) => {
          const bStart = new THREE.Vector3(-1.2, 0, zOff);
          const bEnd = new THREE.Vector3(4.2, 0, zOff);
          addLink(hub, bStart, '#FBBF24');
          addLink(bStart, bEnd, '#2DD4BF', injectFault && bi === 1);
          [0, 1, 2].forEach((si) => {
            const x = -0.2 + si * 1.9;
            const tap = new THREE.Vector3(x, 0, zOff);
            const st = new THREE.Vector3(x, 0.95, zOff);
            addNode(st, injectFault && bi === 1 ? '#64748B' : '#38BDF8');
            addLink(tap, st, '#60A5FA');
          });
        });
      }

      return (elapsed: number) => {
        pulseSpheres.forEach((ps) => {
          if (ps.phase === -1 && topology === 'ring') {
            const ang = elapsed * 1.35;
            ps.mesh.position.set(Math.cos(ang) * 3.3, 0.35, Math.sin(ang) * 3.3);
            ps.mesh.rotation.z = elapsed * 3;
          } else {
            const t = (elapsed * 0.65 + ps.phase) % 1;
            ps.mesh.position.lerpVectors(ps.from, ps.to, t);
          }
        });
      };
    },
    [tab, topology, nodeCount, injectFault, osiStep]
  );

  const osiDescriptions: Record<number, { title: string; pdu: string; duty: string }> = {
    7: { title: 'Layer 7: Application', pdu: 'Message (H7 + Data)', duty: 'Provides user interface & network services (HTTP, FTP, SMTP, DNS, TELNET).' },
    6: { title: 'Layer 6: Presentation', pdu: 'H6 + Data', duty: 'Translation (ASCII ↔ EBCDIC), Compression (Lossy/Lossless), Encryption (SSL/TLS).' },
    5: { title: 'Layer 5: Session', pdu: 'H5 + syn + Data', duty: 'Dialog control (half/full duplex) and synchronization checkpoints (syn).' },
    4: { title: 'Layer 4: Transport (Heart of OSI)', pdu: 'Segments (H4 + Data)', duty: 'Process-to-process delivery via 16-bit Port Addresses (TCP / UDP / SCTP), segmentation, flow & error control.' },
    3: { title: 'Layer 3: Network', pdu: 'Packets / Datagrams (H3 + Data)', duty: 'Source-to-destination (host-to-host) delivery across multiple networks using Logical (IP) addresses & routing.' },
    2: { title: 'Layer 2: Data Link', pdu: 'Frames (H2 + Data + T2)', duty: 'Hop-to-hop (node-to-node) delivery using 48-bit Physical (MAC) addresses, framing, flow/error/access control.' },
    1: { title: 'Layer 1: Physical', pdu: 'Individual Bits (010101...)', duty: 'Mechanical, electrical, and functional transmission of raw bits as electromagnetic signals over media.' },
  };

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#1E3250] bg-[#08111F] text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E3250] bg-[#0D1A2D] px-4 py-3">
        <div>
          <h4 className="font-display text-sm font-semibold text-white">
            Interactive 3D Lab: Network Topologies &amp; OSI 7-Layer Stack
          </h4>
          <p className="text-xs text-slate-400">
            Test fault tolerance on topologies or step through OSI layer encapsulation
          </p>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab('topology')}
            className={`rounded px-3 py-1.5 text-xs font-medium ${
              tab === 'topology' ? 'bg-[#0052CC] text-white' : 'bg-[#162742] text-slate-300'
            }`}
          >
            3D Topologies
          </button>
          <button
            type="button"
            onClick={() => setTab('osi')}
            className={`rounded px-3 py-1.5 text-xs font-medium ${
              tab === 'osi' ? 'bg-[#0052CC] text-white' : 'bg-[#162742] text-slate-300'
            }`}
          >
            3D OSI Encapsulation
          </button>
        </div>
      </div>

      {tab === 'topology' ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E3250] bg-[#0C1728] px-4 py-2.5 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {(['mesh', 'star', 'bus', 'ring', 'hybrid'] as TopologyType[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopology(t)}
                className={`rounded px-2.5 py-1 capitalize transition-colors ${
                  topology === t
                    ? 'bg-[#0D9488] font-semibold text-white'
                    : 'bg-[#162742] text-slate-300 hover:bg-[#1E3658]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {topology !== 'hybrid' && (
              <label className="flex items-center gap-2 text-slate-300">
                <span>Nodes n={nodeCount}</span>
                <input
                  type="range"
                  min={3}
                  max={7}
                  value={nodeCount}
                  onChange={(e) => setNodeCount(Number(e.target.value))}
                  className="w-20 accent-[#2DD4BF]"
                />
              </label>
            )}
            <button
              type="button"
              onClick={() => setInjectFault((f) => !f)}
              className={`rounded border px-2.5 py-1 font-medium transition-colors ${
                injectFault
                  ? 'border-red-400 bg-red-500/20 text-red-200'
                  : 'border-slate-600 bg-[#162742] text-slate-200 hover:border-amber-400'
              }`}
            >
              {injectFault ? 'Fault Active (Click to Repair)' : 'Simulate Link / Hub Fault'}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-1.5 border-b border-[#1E3250] bg-[#0C1728] px-4 py-2.5 text-xs">
          {[7, 6, 5, 4, 3, 2, 1].map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setOsiStep(l)}
              className={`rounded px-2.5 py-1 font-mono-tech transition-colors ${
                osiStep === l
                  ? 'bg-[#0D9488] font-semibold text-white'
                  : 'bg-[#162742] text-slate-300 hover:bg-[#1E3658]'
              }`}
            >
              L{l}
            </button>
          ))}
        </div>
      )}

      <ThreeCanvas
        height={340}
        initialRadius={tab === 'osi' ? 11.5 : 10.2}
        initialTheta={0.55}
        initialPhi={tab === 'osi' ? 1.32 : 1.02}
        autoRotateSpeed={tab === 'osi' ? 0.04 : 0.14}
        onBuildScene={buildScene}
        deps={[tab, topology, nodeCount, injectFault, osiStep]}
      />

      <div className="border-t border-[#1E3250] bg-[#0D1A2D] px-4 py-2.5 text-xs text-slate-200">
        {tab === 'topology' ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[#2DD4BF]">{linkFormula}</span>
            <span className="text-slate-400">
              {topology === 'mesh' && 'Fault impact: Single link break only affects 1 pair; traffic re-routes (high robustness).'}
              {topology === 'star' && 'Fault impact: Single drop link only affects 1 station; Hub failure is a single point of failure.'}
              {topology === 'bus' && 'Fault impact: Backbone cable break stops all transmission; tap reflections degrade signal.'}
              {topology === 'ring' && 'Fault impact: Single cable/device break halts unidirectional ring unless dual-ring is used.'}
              {topology === 'hybrid' && 'Combines Star central backbone with 3 Bus LANs (Forouzan Figure 1.9).'}
            </span>
          </div>
        ) : (
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display font-semibold text-[#38BDF8]">
                {osiDescriptions[osiStep].title}
              </span>
              <span className="rounded bg-[#162742] px-2 py-0.5 font-mono-tech text-[11px] text-[#FBBF24]">
                PDU: {osiDescriptions[osiStep].pdu}
              </span>
            </div>
            <p className="text-slate-300">{osiDescriptions[osiStep].duty}</p>
          </div>
        )}
      </div>
    </div>
  );
};
