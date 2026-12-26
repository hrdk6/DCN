import React from 'react';

export const Fig1_1Components: React.FC = () => (
  <svg viewBox="0 0 680 210" className="w-full h-auto" role="img" aria-label="Components of a data communication system">
    <defs>
      <marker id="arrB" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#0052CC" />
      </marker>
      <marker id="arrS" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#0F172A" />
      </marker>
    </defs>
    {/* Sender Protocol */}
    <rect x="40" y="22" width="110" height="82" rx="4" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.8" />
    <text x="95" y="42" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A">Rule 1:</text>
    <text x="95" y="60" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A">Rule 2:</text>
    <text x="95" y="76" textAnchor="middle" fontSize="12" fill="#475569">...</text>
    <text x="95" y="94" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A">Rule n:</text>
    <text x="160" y="68" fontSize="13" fontWeight="700" fill="#0052CC">Protocol</text>

    {/* Receiver Protocol */}
    <rect x="530" y="22" width="110" height="82" rx="4" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.8" />
    <text x="585" y="42" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A">Rule 1:</text>
    <text x="585" y="60" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A">Rule 2:</text>
    <text x="585" y="76" textAnchor="middle" fontSize="12" fill="#475569">...</text>
    <text x="585" y="94" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A">Rule n:</text>
    <text x="466" y="68" fontSize="13" fontWeight="700" fill="#0052CC">Protocol</text>

    {/* Sender & Receiver boxes */}
    <rect x="40" y="130" width="110" height="44" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
    <text x="95" y="157" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">Sender</text>
    <line x1="95" y1="104" x2="95" y2="130" stroke="#0052CC" strokeWidth="1.8" strokeDasharray="4 3" />

    <rect x="530" y="130" width="110" height="44" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
    <text x="585" y="157" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">Receiver</text>
    <line x1="585" y1="104" x2="585" y2="130" stroke="#0052CC" strokeWidth="1.8" strokeDasharray="4 3" />

    {/* Medium & Message */}
    <line x1="150" y1="152" x2="526" y2="152" stroke="#0F172A" strokeWidth="2.5" markerEnd="url(#arrS)" />
    <text x="340" y="176" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">Transmission Medium</text>

    <rect x="285" y="96" width="110" height="34" rx="4" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.8" />
    <text x="340" y="118" textAnchor="middle" fontSize="13" fontWeight="700" fill="#92400E">Message</text>
    <line x1="230" y1="113" x2="278" y2="113" stroke="#0052CC" strokeWidth="2" />
    <line x1="395" y1="113" x2="448" y2="113" stroke="#0052CC" strokeWidth="2" markerEnd="url(#arrB)" />
  </svg>
);

export const Fig1_2DataFlow: React.FC = () => (
  <svg viewBox="0 0 680 265" className="w-full h-auto" role="img" aria-label="Simplex, Half-Duplex, and Full-Duplex data flow">
    <defs>
      <marker id="arR" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#0052CC" />
      </marker>
      <marker id="arL" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto">
        <path d="M7,1 L0,4 L7,7 Z" fill="#0D9488" />
      </marker>
    </defs>
    {/* a. Simplex */}
    <rect x="24" y="12" width="632" height="72" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
    <rect x="46" y="28" width="104" height="38" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
    <text x="98" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Mainframe</text>
    <rect x="530" y="28" width="104" height="38" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
    <text x="582" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Monitor</text>
    <line x1="150" y1="47" x2="522" y2="47" stroke="#0052CC" strokeWidth="2.4" markerEnd="url(#arR)" />
    <text x="340" y="38" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0052CC">Direction of data (one-way only)</text>
    <text x="340" y="76" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">a. Simplex</text>

    {/* b. Half-Duplex */}
    <rect x="24" y="94" width="632" height="82" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
    <rect x="46" y="112" width="104" height="38" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
    <text x="98" y="136" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Station A</text>
    <rect x="530" y="112" width="104" height="38" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
    <text x="582" y="136" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Station B</text>
    <line x1="150" y1="123" x2="522" y2="123" stroke="#0052CC" strokeWidth="2" markerEnd="url(#arR)" />
    <line x1="158" y1="139" x2="530" y2="139" stroke="#0D9488" strokeWidth="2" markerStart="url(#arL)" />
    <text x="340" y="115" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0052CC">Direction of data at Time 1</text>
    <text x="340" y="153" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0D9488">Direction of data at Time 2</text>
    <text x="340" y="170" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">b. Half-Duplex</text>

    {/* c. Full-Duplex */}
    <rect x="24" y="186" width="632" height="70" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
    <rect x="46" y="198" width="104" height="38" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
    <text x="98" y="222" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Station A</text>
    <rect x="530" y="198" width="104" height="38" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
    <text x="582" y="222" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Station B</text>
    <line x1="158" y1="217" x2="522" y2="217" stroke="#0052CC" strokeWidth="2.6" markerStart="url(#arL)" markerEnd="url(#arR)" />
    <text x="340" y="208" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0052CC">Direction of data all the time (simultaneous)</text>
    <text x="340" y="246" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">c. Full-Duplex</text>
  </svg>
);

export const Fig1_3Connections: React.FC = () => (
  <svg viewBox="0 0 700 250" className="w-full h-auto" role="img" aria-label="Point-to-point vs multipoint and unicast multicast broadcast">
    {/* Left: Point-to-Point & Multipoint */}
    <text x="175" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">Types of Connection (Fig 1.3)</text>
    <rect x="18" y="34" width="314" height="66" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
    <rect x="34" y="48" width="70" height="30" rx="3" fill="#FFF" stroke="#0F172A" strokeWidth="1.6" />
    <text x="69" y="67" textAnchor="middle" fontSize="11" fontWeight="600">Station</text>
    <rect x="246" y="48" width="70" height="30" rx="3" fill="#FFF" stroke="#0F172A" strokeWidth="1.6" />
    <text x="281" y="67" textAnchor="middle" fontSize="11" fontWeight="600">Station</text>
    <line x1="104" y1="63" x2="246" y2="63" stroke="#0052CC" strokeWidth="2.4" />
    <text x="175" y="56" textAnchor="middle" fontSize="11" fill="#0052CC" fontWeight="600">Dedicated Link</text>
    <text x="175" y="92" textAnchor="middle" fontSize="11" fontWeight="700">a. Point-to-Point</text>

    <rect x="18" y="112" width="314" height="122" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
    <rect x="30" y="160" width="72" height="34" rx="3" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.6" />
    <text x="66" y="181" textAnchor="middle" fontSize="11" fontWeight="700">Mainframe</text>
    <line x1="102" y1="177" x2="312" y2="177" stroke="#0F172A" strokeWidth="2.6" />
    <text x="148" y="169" fontSize="10" fontWeight="600" fill="#0F172A">Shared Link</text>
    {[180, 232, 286].map((x, i) => (
      <g key={i}>
        <line x1={x} y1={i === 1 ? 177 : 152} x2={x} y2={i === 1 ? 200 : 177} stroke="#0052CC" strokeWidth="1.8" />
        <rect x={x - 24} y={i === 1 ? 200 : 124} width="48" height="26" rx="3" fill="#FFF" stroke="#0F172A" strokeWidth="1.4" />
        <text x={x} y={i === 1 ? 217 : 141} textAnchor="middle" fontSize="10" fontWeight="600">Stn {i + 1}</text>
      </g>
    ))}
    <text x="106" y="226" fontSize="11" fontWeight="700">b. Multipoint</text>

    {/* Right: Unicast, Multicast, Broadcast */}
    <text x="520" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">Transmission Types</text>
    {[
      { title: 'Unicast (1-to-1)', cx: 405, targets: [0], color: '#0052CC' },
      { title: 'Multicast (1-to-Many)', cx: 520, targets: [0, 1], color: '#0D9488' },
      { title: 'Broadcast (1-to-All)', cx: 635, targets: [0, 1, 2], color: '#B45309' },
    ].map((item, idx) => (
      <g key={idx}>
        <rect x={item.cx - 50} y="34" width="100" height="200" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
        <circle cx={item.cx} cy="62" r="14" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.8" />
        <text x={item.cx} y="66" textAnchor="middle" fontSize="11" fontWeight="700">A</text>
        <ellipse cx={item.cx} cy="122" rx="36" ry="18" fill="#FFF" stroke="#0F172A" strokeWidth="1.5" />
        <text x={item.cx} y="126" textAnchor="middle" fontSize="10" fontWeight="600">Network</text>
        <line x1={item.cx} y1="76" x2={item.cx} y2="104" stroke={item.color} strokeWidth="2" />
        {(['B', 'C', 'D'] as const).map((lbl, ti) => {
          const tx = item.cx - 30 + ti * 30;
          const active = item.targets.includes(ti);
          return (
            <g key={lbl}>
              {active && <line x1={item.cx} y1="140" x2={tx} y2="174" stroke={item.color} strokeWidth="2" />}
              <circle
                cx={tx}
                cy="186"
                r="11"
                fill={active ? item.color : '#FFFFFF'}
                stroke={active ? item.color : '#94A3B8'}
                strokeWidth="1.5"
              />
              <text x={tx} y="190" textAnchor="middle" fontSize="10" fontWeight="700" fill={active ? '#FFF' : '#475569'}>
                {lbl}
              </text>
            </g>
          );
        })}
        <text x={item.cx} y="224" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
          {item.title}
        </text>
      </g>
    ))}
  </svg>
);

export const Fig1_4Topologies: React.FC = () => {
  const meshPts = [0, 1, 2, 3, 4].map((i) => {
    const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    return [110 + Math.cos(a) * 58, 95 + Math.sin(a) * 58] as [number, number];
  });
  const ringPts = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = (i * 2 * Math.PI) / 6 - Math.PI / 2;
    return [110 + Math.cos(a) * 56, 265 + Math.sin(a) * 56] as [number, number];
  });

  return (
    <svg viewBox="0 0 700 365" className="w-full h-auto" role="img" aria-label="Mesh, Star, Bus, Ring, and Hybrid physical topologies">
      {/* 1. MESH */}
      <rect x="12" y="12" width="198" height="162" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      {meshPts.map((p1, i) =>
        meshPts.slice(i + 1).map((p2, j) => (
          <line key={`${i}-${j}`} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke="#0052CC" strokeWidth="1.4" />
        ))
      )}
      {meshPts.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 12} y={y - 10} width="24" height="20" rx="3" fill="#FFF" stroke="#0F172A" strokeWidth="1.6" />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="9" fontWeight="700">S{i + 1}</text>
        </g>
      ))}
      <text x="111" y="166" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">1. Mesh: n(n-1) links</text>

      {/* 2. STAR */}
      <rect x="224" y="12" width="212" height="162" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      {[
        [270, 52],
        [390, 52],
        [270, 134],
        [390, 134],
      ].map(([x, y], i) => (
        <g key={i}>
          <line x1="330" y1="93" x2={x} y2={y} stroke="#0D9488" strokeWidth="2" />
          <rect x={x - 24} y={y - 12} width="48" height="24" rx="3" fill="#FFF" stroke="#0F172A" strokeWidth="1.6" />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="10" fontWeight="600">Station</text>
        </g>
      ))}
      <rect x="306" y="75" width="48" height="36" rx="5" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
      <text x="330" y="97" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400E">Hub</text>
      <text x="330" y="166" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">2. Star Topology</text>

      {/* 3. BUS */}
      <rect x="450" y="12" width="238" height="162" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      <line x1="472" y1="98" x2="666" y2="98" stroke="#0F172A" strokeWidth="3.2" />
      <rect x="464" y="88" width="10" height="20" fill="#B45309" />
      <rect x="664" y="88" width="10" height="20" fill="#B45309" />
      <text x="476" y="124" fontSize="9" fill="#92400E" fontWeight="600">Terminator</text>
      <text x="615" y="124" fontSize="9" fill="#92400E" fontWeight="600">Terminator</text>
      {[512, 569, 626].map((x, i) => (
        <g key={i}>
          <line x1={x} y1="68" x2={x} y2="98" stroke="#0052CC" strokeWidth="1.8" />
          <circle cx={x} cy="98" r="4" fill="#0052CC" />
          <rect x={x - 22} y="42" width="44" height="26" rx="3" fill="#FFF" stroke="#0F172A" strokeWidth="1.5" />
          <text x={x} y="59" textAnchor="middle" fontSize="10" fontWeight="600">Stn {i + 1}</text>
        </g>
      ))}
      <text x="569" y="138" textAnchor="middle" fontSize="9.5" fill="#0052CC">Drop line + Tap on Backbone Cable</text>
      <text x="569" y="166" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">3. Bus Topology</text>

      {/* 4. RING */}
      <rect x="12" y="186" width="240" height="166" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      <circle cx="110" cy="265" r="56" fill="none" stroke="#0D9488" strokeWidth="2.4" />
      {ringPts.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 13} y={y - 10} width="26" height="20" rx="3" fill="#FFF" stroke="#0F172A" strokeWidth="1.5" />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="9" fontWeight="700">R{i + 1}</text>
        </g>
      ))}
      <text x="206" y="255" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0D9488">Unidirectional</text>
      <text x="206" y="269" textAnchor="middle" fontSize="10" fill="#475569">Token +</text>
      <text x="206" y="283" textAnchor="middle" fontSize="10" fill="#475569">Repeaters</text>
      <text x="132" y="344" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">4. Ring Topology (6 stations)</text>

      {/* 5. HYBRID (Fig 1.9: Star backbone + 3 Bus networks) */}
      <rect x="266" y="186" width="422" height="166" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      <rect x="292" y="246" width="44" height="44" rx="5" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
      <text x="314" y="272" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400E">Hub</text>
      {[224, 268, 312].map((y, row) => (
        <g key={row}>
          <polyline points={`336,268 378,${y} 658,${y}`} fill="none" stroke="#0F172A" strokeWidth="2.2" />
          <rect x="656" y={y - 6} width="7" height="12" fill="#B45309" />
          {[430, 515, 600].map((sx, si) => (
            <g key={si}>
              <line x1={sx} y1={y - 14} x2={sx} y2={y} stroke="#0052CC" strokeWidth="1.6" />
              <rect x={sx - 24} y={y - 30} width="48" height="18" rx="2" fill="#FFF" stroke="#0F172A" strokeWidth="1.3" />
              <text x={sx} y={y - 18} textAnchor="middle" fontSize="8.5" fontWeight="600">Station</text>
            </g>
          ))}
        </g>
      ))}
      <text x="477" y="344" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
        5. Hybrid Topology (Fig 1.9: Star Backbone + 3 Bus Networks)
      </text>
    </svg>
  );
};

export const Fig1_13ISPHierarchy: React.FC = () => (
  <svg viewBox="0 0 560 250" className="w-full h-auto" role="img" aria-label="Figure 1.13 Hierarchical Organization of the Internet">
    <text x="280" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
      Fig 1.13 Hierarchical Organization of the Internet &amp; ISPs
    </text>
    {[70, 195, 365, 490].map((x, i) => (
      <g key={i}>
        <ellipse cx={x} cy="62" rx="44" ry="15" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.6" />
        <text x={x} y="66" textAnchor="middle" fontSize="10.5" fontWeight="700">Local ISP</text>
        <line x1={x} y1="77" x2={i < 2 ? 155 : 405} y2="112" stroke="#475569" strokeWidth="1.6" />
      </g>
    ))}
    {[155, 405].map((x, i) => (
      <g key={i}>
        <ellipse cx={x} cy="128" rx="68" ry="17" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.7" />
        <text x={x} y="132" textAnchor="middle" fontSize="11" fontWeight="700">Regional ISP</text>
        <line x1={x} y1="145" x2="280" y2="174" stroke="#0F172A" strokeWidth="1.8" />
      </g>
    ))}
    <ellipse cx="280" cy="190" rx="86" ry="18" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
    <text x="280" y="194" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400E">National ISP</text>
    <line x1="280" y1="208" x2="280" y2="220" stroke="#0F172A" strokeWidth="2" />
    <rect x="170" y="220" width="220" height="24" rx="4" fill="#0F172A" />
    <text x="280" y="236" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFF">
      NAP (Network Access Point — Interconnects National ISPs)
    </text>
  </svg>
);

export const Fig1_16RFCOnly: React.FC = () => (
  <svg viewBox="0 0 600 255" className="w-full h-auto" role="img" aria-label="Figure 1.16 Maturity Levels of an RFC">
    <defs>
      <marker id="arrRfc" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    <text x="300" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
      Fig 1.16 Maturity Levels of an RFC
    </text>
    <rect x="218" y="34" width="164" height="28" rx="14" fill="#0052CC" />
    <text x="300" y="52" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFF">Internet Draft (6-month lifetime)</text>

    <rect x="44" y="86" width="128" height="30" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
    <text x="108" y="105" textAnchor="middle" fontSize="11" fontWeight="700">Experimental</text>

    <rect x="222" y="86" width="156" height="30" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
    <text x="300" y="105" textAnchor="middle" fontSize="11" fontWeight="700">Proposed Standard</text>

    <rect x="428" y="86" width="128" height="30" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
    <text x="492" y="105" textAnchor="middle" fontSize="11" fontWeight="700">Informational</text>

    <rect x="222" y="138" width="156" height="30" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
    <text x="300" y="157" textAnchor="middle" fontSize="11" fontWeight="700">Draft Standard</text>
    <text x="388" y="132" fontSize="10" fill="#0052CC" fontWeight="600">Six months &amp; two tries</text>

    <rect x="222" y="188" width="156" height="28" rx="4" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
    <text x="300" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Internet Standard</text>
    <text x="388" y="182" fontSize="10" fill="#0052CC" fontWeight="600">Four months &amp; two tries</text>

    <rect x="222" y="226" width="156" height="24" rx="4" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
    <text x="300" y="242" textAnchor="middle" fontSize="11" fontWeight="700">Historic</text>

    <line x1="300" y1="62" x2="300" y2="84" stroke="#0F172A" strokeWidth="1.7" markerEnd="url(#arrRfc)" />
    <line x1="218" y1="48" x2="108" y2="84" stroke="#475569" strokeWidth="1.4" strokeDasharray="3 2" markerEnd="url(#arrRfc)" />
    <line x1="382" y1="48" x2="492" y2="84" stroke="#475569" strokeWidth="1.4" strokeDasharray="3 2" markerEnd="url(#arrRfc)" />
    <line x1="300" y1="116" x2="300" y2="136" stroke="#0F172A" strokeWidth="1.7" markerEnd="url(#arrRfc)" />
    <line x1="300" y1="168" x2="300" y2="186" stroke="#0F172A" strokeWidth="1.7" markerEnd="url(#arrRfc)" />
    <line x1="300" y1="216" x2="300" y2="224" stroke="#0F172A" strokeWidth="1.7" markerEnd="url(#arrRfc)" />
    <polyline points="108,116 108,238 220,238" fill="none" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 2" markerEnd="url(#arrRfc)" />
  </svg>
);

export const Fig1_16RFC: React.FC = () => (
  <svg viewBox="0 0 700 285" className="w-full h-auto" role="img" aria-label="ISP Hierarchy and RFC Maturity Levels">
    <defs>
      <marker id="arrD" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    {/* Left: Figure 1.13 ISP Hierarchy */}
    <rect x="12" y="14" width="290" height="258" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="157" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Fig 1.13 Hierarchical Internet / ISPs</text>
    {[50, 118, 194, 260].map((x, i) => (
      <g key={i}>
        <ellipse cx={x} cy="66" rx="24" ry="12" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.4" />
        <text x={x} y="70" textAnchor="middle" fontSize="9.5" fontWeight="700">Local ISP</text>
        <line x1={x} y1="78" x2={i < 2 ? 95 : 220} y2="112" stroke="#475569" strokeWidth="1.4" />
      </g>
    ))}
    {[95, 220].map((x, i) => (
      <g key={i}>
        <ellipse cx={x} cy="126" rx="46" ry="15" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
        <text x={x} y="130" textAnchor="middle" fontSize="10" fontWeight="700">Regional ISP</text>
        <line x1={x} y1="141" x2="157" y2="174" stroke="#0F172A" strokeWidth="1.6" />
      </g>
    ))}
    <ellipse cx="157" cy="190" rx="58" ry="17" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.8" />
    <text x="157" y="194" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400E">National ISP</text>
    <line x1="157" y1="207" x2="157" y2="232" stroke="#0F172A" strokeWidth="2" />
    <rect x="87" y="232" width="140" height="28" rx="4" fill="#0F172A" />
    <text x="157" y="250" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFF">NAP (Peering Switch)</text>

    {/* Right: Figure 1.16 RFC Maturity Levels */}
    <rect x="316" y="14" width="372" height="258" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="502" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Fig 1.16 Maturity Levels of an RFC</text>

    {/* Internet Draft */}
    <rect x="444" y="46" width="116" height="26" rx="13" fill="#0052CC" />
    <text x="502" y="63" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFF">Internet Draft (6 mo)</text>

    {/* Proposed, Experimental, Informational */}
    <rect x="330" y="96" width="94" height="28" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
    <text x="377" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700">Experimental</text>

    <rect x="444" y="96" width="116" height="28" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
    <text x="502" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700">Proposed Standard</text>

    <rect x="580" y="96" width="96" height="28" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
    <text x="628" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700">Informational</text>

    {/* Draft Standard */}
    <rect x="444" y="148" width="116" height="28" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
    <text x="502" y="166" textAnchor="middle" fontSize="10.5" fontWeight="700">Draft Standard</text>
    <text x="568" y="140" fontSize="9.5" fill="#0052CC" fontWeight="600">6 months &amp; 2 tries</text>

    {/* Internet Standard */}
    <rect x="444" y="198" width="116" height="28" rx="4" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
    <text x="502" y="216" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">Internet Standard</text>
    <text x="568" y="191" fontSize="9.5" fill="#0052CC" fontWeight="600">4 months &amp; 2 tries</text>

    {/* Historic */}
    <rect x="444" y="240" width="116" height="24" rx="4" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
    <text x="502" y="256" textAnchor="middle" fontSize="10.5" fontWeight="700">Historic</text>

    {/* Arrows */}
    <line x1="502" y1="72" x2="502" y2="94" stroke="#0F172A" strokeWidth="1.6" markerEnd="url(#arrD)" />
    <line x1="444" y1="59" x2="377" y2="94" stroke="#475569" strokeWidth="1.3" strokeDasharray="3 2" markerEnd="url(#arrD)" />
    <line x1="560" y1="59" x2="628" y2="94" stroke="#475569" strokeWidth="1.3" strokeDasharray="3 2" markerEnd="url(#arrD)" />
    <line x1="502" y1="124" x2="502" y2="146" stroke="#0F172A" strokeWidth="1.6" markerEnd="url(#arrD)" />
    <line x1="502" y1="176" x2="502" y2="196" stroke="#0F172A" strokeWidth="1.6" markerEnd="url(#arrD)" />
    <line x1="502" y1="226" x2="502" y2="238" stroke="#0F172A" strokeWidth="1.6" markerEnd="url(#arrD)" />
    <polyline points="377,124 377,252 442,252" fill="none" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 2" markerEnd="url(#arrD)" />
  </svg>
);

export const Fig2_4OSIEncap: React.FC = () => {
  const layers = [
    { n: 7, name: 'Application', hdr: 'H7', bg: '#DBEAFE', stroke: '#1D4ED8', pdu: 'Message' },
    { n: 6, name: 'Presentation', hdr: 'H6', bg: '#E0E7FF', stroke: '#4338CA', pdu: 'Data' },
    { n: 5, name: 'Session', hdr: 'H5', bg: '#EDE9FE', stroke: '#6D28D9', pdu: 'Data (syn)' },
    { n: 4, name: 'Transport', hdr: 'H4', bg: '#CCFBF1', stroke: '#0F766E', pdu: 'Segments' },
    { n: 3, name: 'Network', hdr: 'H3', bg: '#D1FAE5', stroke: '#047857', pdu: 'Packets' },
    { n: 2, name: 'Data Link', hdr: 'H2', bg: '#FEF3C7', stroke: '#B45309', pdu: 'Frames (+T2)' },
    { n: 1, name: 'Physical', hdr: 'Bits', bg: '#FFEDD5', stroke: '#C2410C', pdu: '010101... Bits' },
  ];
  return (
    <svg viewBox="0 0 700 320" className="w-full h-auto" role="img" aria-label="OSI 7-Layer Encapsulation and Peer-to-Peer Interaction">
      <text x="125" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Sender (Device A)</text>
      <text x="350" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">Encapsulation (Fig 2.4) &amp; Intermediate Router</text>
      <text x="575" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Receiver (Device B)</text>

      {layers.map((l, idx) => {
        const y = 30 + idx * 36;
        const isLower = l.n <= 3;
        return (
          <g key={l.n}>
            {/* Sender Layer */}
            <rect x="34" y={y} width="182" height="28" rx="3" fill={l.bg} stroke={l.stroke} strokeWidth="1.5" />
            <text x="125" y={y + 18} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
              {l.n}. {l.name}
            </text>

            {/* Receiver Layer */}
            <rect x="484" y={y} width="182" height="28" rx="3" fill={l.bg} stroke={l.stroke} strokeWidth="1.5" />
            <text x="575" y={y + 18} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
              {l.n}. {l.name}
            </text>

            {/* Peer dashed line */}
            <line x1="216" y1={y + 14} x2="484" y2={y + 14} stroke={l.stroke} strokeWidth="1.1" strokeDasharray="4 3" opacity="0.65" />

            {/* Encapsulation PDU strip in center */}
            {l.n >= 2 ? (
              <g>
                <rect x={305 - idx * 8} y={y + 4} width={90 + idx * 16 + (l.n === 2 ? 22 : 0)} height="20" rx="2" fill="#FFF" stroke={l.stroke} strokeWidth="1.3" />
                <text x="350" y={y + 18} textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
                  {l.n === 2 ? `H2 | D2 | T2 (${l.pdu})` : `${l.hdr} | D${l.n} (${l.pdu})`}
                </text>
              </g>
            ) : (
              <g>
                <rect x="242" y={y + 4} width="216" height="20" rx="2" fill="#0F172A" />
                <text x="350" y={y + 18} textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#2DD4BF">
                  010101101001011000101011
                </text>
              </g>
            )}

            {/* Intermediate Router note on Layers 3-1 */}
            {isLower && (
              <text x="16" y={y + 18} fontSize="9.5" fontWeight="700" fill="#B45309">
                HW
              </text>
            )}
          </g>
        );
      })}
      {/* Bracket labels */}
      <text x="350" y="298" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
        Transmission Medium (Physical Bit Stream) — Intermediate Routers implement ONLY Layers 1, 2 &amp; 3
      </text>
      <text x="680" y="88" fontSize="9.5" fontWeight="700" fill="#1D4ED8" transform="rotate(90, 680, 88)">Software</text>
      <text x="680" y="152" fontSize="9.5" fontWeight="700" fill="#0F766E" transform="rotate(90, 680, 152)">Heart</text>
      <text x="680" y="226" fontSize="9.5" fontWeight="700" fill="#B45309" transform="rotate(90, 680, 226)">Hardware</text>
    </svg>
  );
};

export const Fig2_16TCPIPAddr: React.FC = () => (
  <svg viewBox="0 0 700 265" className="w-full h-auto" role="img" aria-label="TCP/IP vs OSI model and four addressing levels">
    <text x="80" y="20" textAnchor="middle" fontSize="12" fontWeight="700">OSI Model</text>
    <text x="315" y="20" textAnchor="middle" fontSize="12" fontWeight="700">TCP/IP Protocol Suite (Fig 2.16)</text>
    <text x="580" y="20" textAnchor="middle" fontSize="12" fontWeight="700">Address Level (Fig 2.18)</text>

    {/* OSI L7-L5 -> TCP/IP App */}
    {['7. Application', '6. Presentation', '5. Session'].map((lbl, i) => (
      <g key={lbl}>
        <rect x="18" y={30 + i * 28} width="124" height="24" rx="3" fill="#E0E7FF" stroke="#4338CA" strokeWidth="1.4" />
        <text x="80" y={46 + i * 28} textAnchor="middle" fontSize="10.5" fontWeight="600">{lbl}</text>
      </g>
    ))}
    <rect x="166" y="30" width="298" height="80" rx="4" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
    <text x="315" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">Application Layer</text>
    <text x="315" y="76" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#0F172A">SMTP · FTP · HTTP · DNS · SNMP · TELNET</text>
    <text x="315" y="96" textAnchor="middle" fontSize="10" fill="#475569">User processes &amp; applications</text>
    <line x1="464" y1="70" x2="496" y2="70" stroke="#1D4ED8" strokeWidth="2" />
    <rect x="498" y="48" width="184" height="44" rx="4" fill="#FFF" stroke="#1D4ED8" strokeWidth="1.6" />
    <text x="590" y="67" textAnchor="middle" fontSize="11" fontWeight="700">Specific Addresses</text>
    <text x="590" y="83" textAnchor="middle" fontSize="9.5" fill="#475569">URL / Email (user@host)</text>

    {/* Transport */}
    <rect x="18" y="118" width="124" height="36" rx="3" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.4" />
    <text x="80" y="140" textAnchor="middle" fontSize="10.5" fontWeight="600">4. Transport</text>
    <rect x="166" y="118" width="298" height="36" rx="4" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.8" />
    <text x="315" y="140" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Transport: SCTP · TCP · UDP</text>
    <line x1="464" y1="136" x2="496" y2="136" stroke="#0F766E" strokeWidth="2" />
    <rect x="498" y="118" width="184" height="36" rx="4" fill="#FFF" stroke="#0F766E" strokeWidth="1.6" />
    <text x="590" y="135" textAnchor="middle" fontSize="11" fontWeight="700">Port Addresses (16-bit)</text>
    <text x="590" y="149" textAnchor="middle" fontSize="9.5" fill="#475569">End-to-End process (e.g. 80, 753)</text>

    {/* Network */}
    <rect x="18" y="162" width="124" height="40" rx="3" fill="#D1FAE5" stroke="#047857" strokeWidth="1.4" />
    <text x="80" y="186" textAnchor="middle" fontSize="10.5" fontWeight="600">3. Network</text>
    <rect x="166" y="162" width="298" height="40" rx="4" fill="#D1FAE5" stroke="#047857" strokeWidth="1.8" />
    <text x="315" y="179" textAnchor="middle" fontSize="11.5" fontWeight="700">Internet / Network Layer (IP)</text>
    <text x="315" y="195" textAnchor="middle" fontSize="10" fontFamily="monospace">ICMP · IGMP · ARP · RARP</text>
    <line x1="464" y1="182" x2="496" y2="182" stroke="#047857" strokeWidth="2" />
    <rect x="498" y="162" width="184" height="40" rx="4" fill="#FFF" stroke="#047857" strokeWidth="1.6" />
    <text x="590" y="180" textAnchor="middle" fontSize="11" fontWeight="700">Logical Addresses (IP)</text>
    <text x="590" y="195" textAnchor="middle" fontSize="9.5" fill="#475569">32-bit IPv4 · Same end-to-end</text>

    {/* Data Link + Physical */}
    <rect x="18" y="210" width="124" height="22" rx="3" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.4" />
    <text x="80" y="225" textAnchor="middle" fontSize="10" fontWeight="600">2. Data Link</text>
    <rect x="18" y="234" width="124" height="22" rx="3" fill="#FFEDD5" stroke="#C2410C" strokeWidth="1.4" />
    <text x="80" y="249" textAnchor="middle" fontSize="10" fontWeight="600">1. Physical</text>
    <rect x="166" y="210" width="298" height="46" rx="4" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.8" />
    <text x="315" y="231" textAnchor="middle" fontSize="11.5" fontWeight="700">Host-to-Network (Underlying LAN/WAN)</text>
    <text x="315" y="248" textAnchor="middle" fontSize="10" fill="#475569">Ethernet, Wi-Fi, PPP, SONET, etc.</text>
    <line x1="464" y1="233" x2="496" y2="233" stroke="#B45309" strokeWidth="2" />
    <rect x="498" y="210" width="184" height="46" rx="4" fill="#FFF" stroke="#B45309" strokeWidth="1.6" />
    <text x="590" y="229" textAnchor="middle" fontSize="11" fontWeight="700">Physical (MAC) Addr</text>
    <text x="590" y="246" textAnchor="middle" fontSize="9.5" fill="#475569">48-bit hex · Changes hop-to-hop!</text>
  </svg>
);

export const Fig3_25Impairments: React.FC = () => (
  <svg viewBox="0 0 700 280" className="w-full h-auto" role="img" aria-label="Attenuation, Distortion, and Noise transmission impairments">
    {/* 1. Attenuation */}
    <rect x="14" y="12" width="672" height="78" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="#0052CC">1. Attenuation (Energy Loss → Compensated by Amplifier) · dB = 10 log₁₀(P₂/P₁)</text>
    <path d="M35,58 Q48,28 60,58 T85,58 T110,58 T135,58" fill="none" stroke="#0052CC" strokeWidth="2.2" />
    <text x="85" y="83" textAnchor="middle" fontSize="9.5" fill="#475569">Original (P₁)</text>
    <line x1="150" y1="58" x2="235" y2="58" stroke="#64748B" strokeWidth="1.6" strokeDasharray="4 2" />
    <text x="192" y="51" textAnchor="middle" fontSize="9.5" fill="#475569">Medium (−dB)</text>
    <path d="M245,58 Q257,46 270,58 T295,58 T320,58 T345,58" fill="none" stroke="#B45309" strokeWidth="2.2" />
    <text x="295" y="83" textAnchor="middle" fontSize="9.5" fill="#92400E">Attenuated (P₂)</text>
    <polygon points="375,40 375,76 420,58" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
    <text x="392" y="61" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F766E">Amp</text>
    <line x1="420" y1="58" x2="465" y2="58" stroke="#0D9488" strokeWidth="1.8" />
    <path d="M475,58 Q488,28 500,58 T525,58 T550,58 T575,58" fill="none" stroke="#0D9488" strokeWidth="2.2" />
    <text x="525" y="83" textAnchor="middle" fontSize="9.5" fill="#0F766E">Amplified (+dB)</text>

    {/* 2. Distortion */}
    <rect x="14" y="100" width="328" height="168" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="178" y="118" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">2. Distortion (Composite Signal Shape Changes)</text>
    {/* Sender side */}
    <polyline points="28,175 40,175 40,145 78,145 78,175 110,175 110,145 148,145 148,175" fill="none" stroke="#0052CC" strokeWidth="2.2" />
    <text x="88" y="192" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0052CC">Sent (In Phase)</text>
    <path d="M32,226 Q58,204 84,226 T136,226" fill="none" stroke="#0D9488" strokeWidth="1.5" />
    <path d="M32,248 Q45,234 58,248 T84,248 T110,248 T136,248" fill="none" stroke="#6366F1" strokeWidth="1.5" />
    <text x="88" y="262" textAnchor="middle" fontSize="9" fill="#475569">Components aligned at Sender</text>
    {/* Receiver side */}
    <line x1="178" y1="128" x2="178" y2="260" stroke="#CBD5E1" strokeDasharray="3 3" />
    <path d="M196,175 C208,136 226,184 242,148 C258,190 278,138 296,174 C308,150 322,184 330,170" fill="none" stroke="#B45309" strokeWidth="2.2" />
    <text x="262" y="192" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#B45309">Received (Deformed)</text>
    <path d="M196,226 Q222,204 248,226 T300,226" fill="none" stroke="#0D9488" strokeWidth="1.5" />
    <path d="M210,248 Q223,234 236,248 T262,248 T288,248 T314,248" fill="none" stroke="#6366F1" strokeWidth="1.5" />
    <text x="262" y="262" textAnchor="middle" fontSize="9" fill="#475569">Components out of phase</text>

    {/* 3. Noise & SNR */}
    <rect x="356" y="100" width="330" height="168" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="521" y="118" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">3. Noise &amp; Signal-to-Noise Ratio (SNR)</text>
    {/* Large SNR */}
    <text x="368" y="140" fontSize="10" fontWeight="700" fill="#0D9488">a. Large SNR (Readable)</text>
    <polyline points="368,168 388,168 388,148 416,148 416,168 442,168" fill="none" stroke="#0052CC" strokeWidth="2" />
    <text x="454" y="162" fontSize="12" fontWeight="700">+</text>
    <path d="M468,160 L476,156 L484,164 L492,157 L500,163 L508,158 L516,162" fill="none" stroke="#B45309" strokeWidth="1.5" />
    <text x="528" y="162" fontSize="12" fontWeight="700">=</text>
    <polyline points="544,168 556,165 564,170 564,149 576,145 592,151 592,168 618,166" fill="none" stroke="#0D9488" strokeWidth="2" />

    {/* Small SNR */}
    <text x="368" y="206" fontSize="10" fontWeight="700" fill="#DC2626">b. Small SNR (Corrupted!)</text>
    <polyline points="368,236 388,236 388,224 416,224 416,236 442,236" fill="none" stroke="#0052CC" strokeWidth="1.8" />
    <text x="454" y="232" fontSize="12" fontWeight="700">+</text>
    <path d="M468,230 L476,214 L484,246 L492,216 L500,244 L508,214 L516,242" fill="none" stroke="#DC2626" strokeWidth="1.8" />
    <text x="528" y="232" fontSize="12" fontWeight="700">=</text>
    <path d="M544,234 L554,212 L566,246 L576,210 L588,248 L600,214 L616,244" fill="none" stroke="#DC2626" strokeWidth="2" />
    <text x="521" y="262" textAnchor="middle" fontSize="9.5" fill="#475569">Noise Types: Thermal · Induced · Crosstalk · Impulse</text>
  </svg>
);

export const Fig3BdpPipe: React.FC = () => (
  <svg viewBox="0 0 680 185" className="w-full h-auto" role="img" aria-label="Bandwidth, Throughput, Latency, and Bandwidth-Delay Product pipe model">
    <text x="340" y="20" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0F172A">
      Performance Pipe Analogy: Bandwidth × Delay = Bits Filling the Link
    </text>
    <text x="86" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">Source</text>
    <text x="594" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0D9488">Destination</text>

    {/* Outer Cylinder = Bandwidth */}
    <rect x="130" y="58" width="420" height="76" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
    <ellipse cx="130" cy="96" rx="16" ry="38" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
    <ellipse cx="550" cy="96" rx="16" ry="38" fill="#FEF9C3" stroke="#B45309" strokeWidth="2" />

    {/* Inner Stream = Throughput */}
    <rect x="130" y="80" width="420" height="32" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" strokeDasharray="5 3" />
    <text x="340" y="100" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">
      Throughput (Actual data passing) · Volume = Bandwidth × Delay
    </text>

    {/* Bandwidth height indicator */}
    <line x1="78" y1="58" x2="78" y2="134" stroke="#B45309" strokeWidth="1.8" />
    <line x1="72" y1="58" x2="84" y2="58" stroke="#B45309" strokeWidth="1.8" />
    <line x1="72" y1="134" x2="84" y2="134" stroke="#B45309" strokeWidth="1.8" />
    <text x="72" y="99" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#92400E">Bandwidth</text>

    {/* Latency length indicator */}
    <line x1="130" y1="154" x2="550" y2="154" stroke="#0F172A" strokeWidth="1.8" />
    <line x1="130" y1="148" x2="130" y2="160" stroke="#0F172A" strokeWidth="1.8" />
    <line x1="550" y1="148" x2="550" y2="160" stroke="#0F172A" strokeWidth="1.8" />
    <text x="340" y="172" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
      Length = Latency (Propagation + Transmission + Queuing + Processing)
    </text>
  </svg>
);
