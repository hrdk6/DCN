import React from 'react';

export const Fig6MuxSuite: React.FC = () => (
  <svg viewBox="0 0 700 310" className="w-full h-auto" role="img" aria-label="FDM Analog Hierarchy, WDM Prism, and Sync vs Statistical TDM">
    {/* Top-Left: Fig 6.9 Analog Hierarchy */}
    <rect x="12" y="10" width="356" height="142" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="190" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Fig 6.9 FDM Analog Carrier Hierarchy</text>
    {[
      { x: 24, w: 68, t: '12 Voice', b: '4 kHz ea' },
      { x: 108, w: 72, t: 'Group', b: '48 kHz (12)' },
      { x: 196, w: 76, t: 'Supergroup', b: '240 kHz (60)' },
      { x: 288, w: 70, t: 'Master→Jumbo', b: '2.52→16.98M' },
    ].map((st, i) => (
      <g key={st.t}>
        <rect x={st.x} y="56" width={st.w} height="52" rx="4" fill={i % 2 === 0 ? '#E6F0FF' : '#CCFBF1'} stroke="#0052CC" strokeWidth="1.5" />
        <text x={st.x + st.w / 2} y="78" textAnchor="middle" fontSize="9.5" fontWeight="700">{st.t}</text>
        <text x={st.x + st.w / 2} y="95" textAnchor="middle" fontSize="8.5" fill="#334155">{st.b}</text>
        {i < 3 && <line x1={st.x + st.w} y1="82" x2={st.x + st.w + 16} y2="82" stroke="#0F172A" strokeWidth="1.8" />}
      </g>
    ))}
    <text x="190" y="136" textAnchor="middle" fontSize="9.5" fill="#475569">×5 → Supergroup (60 ch) · ×10 → Master (600 ch) · ×6 → Jumbo (3600 ch)</text>

    {/* Top-Right: Fig 6.11 WDM Prisms */}
    <rect x="380" y="10" width="308" height="142" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="534" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Fig 6.11 Prisms in WDM</text>
    <polygon points="442,116 468,50 494,116" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
    <polygon points="574,116 600,50 626,116" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
    <line x1="484" y1="84" x2="584" y2="84" stroke="#0F172A" strokeWidth="3.2" />
    <text x="534" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0284C7">λ₁ + λ₂ + λ₃</text>
    <text x="534" y="101" textAnchor="middle" fontSize="9" fill="#475569">Fiber-optic cable</text>
    {[
      { y: 58, lbl: 'λ₁', col: '#DC2626' },
      { y: 84, lbl: 'λ₂', col: '#059669' },
      { y: 110, lbl: 'λ₃', col: '#2563EB' },
    ].map((l) => (
      <g key={l.lbl}>
        <line x1="406" y1={l.y} x2="458" y2="84" stroke={l.col} strokeWidth="2" />
        <text x="394" y={l.y + 4} fontSize="10" fontWeight="700" fill={l.col}>{l.lbl}</text>
        <line x1="610" y1="84" x2="660" y2={l.y} stroke={l.col} strokeWidth="2" />
        <text x="666" y={l.y + 4} fontSize="10" fontWeight="700" fill={l.col}>{l.lbl}</text>
      </g>
    ))}
    <text x="468" y="136" textAnchor="middle" fontSize="9.5" fontWeight="600">MUX</text>
    <text x="600" y="136" textAnchor="middle" fontSize="9.5" fontWeight="600">DEMUX</text>

    {/* Bottom: Fig 6.26 Synchronous vs Statistical TDM */}
    <rect x="12" y="162" width="676" height="138" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="350" y="180" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Fig 6.26 Synchronous TDM vs Statistical TDM Frame Comparison</text>

    {/* Sync TDM */}
    <text x="26" y="216" fontSize="10.5" fontWeight="700" fill="#B45309">a. Synchronous TDM</text>
    <text x="26" y="230" fontSize="9" fill="#475569">(Fixed slots + Sync bit)</text>
    {[
      { lbl: '1', bg: '#0F172A', fg: '#FFF', w: 22 },
      { lbl: 'E1', bg: '#F8FAFC', fg: '#94A3B8', w: 40 },
      { lbl: 'D1', bg: '#CCFBF1', fg: '#0F172A', w: 40 },
      { lbl: '—', bg: '#FEE2E2', fg: '#DC2626', w: 40 },
      { lbl: 'B1', bg: '#E6F0FF', fg: '#0F172A', w: 40 },
      { lbl: 'A1', bg: '#FEF3C7', fg: '#0F172A', w: 40 },
      { lbl: '0', bg: '#0F172A', fg: '#FFF', w: 22 },
      { lbl: 'E2', bg: '#EDE9FE', fg: '#0F172A', w: 40 },
      { lbl: 'D2', bg: '#CCFBF1', fg: '#0F172A', w: 40 },
      { lbl: '—', bg: '#FEE2E2', fg: '#DC2626', w: 40 },
      { lbl: 'B2', bg: '#E6F0FF', fg: '#0F172A', w: 40 },
      { lbl: '—', bg: '#FEE2E2', fg: '#DC2626', w: 40 },
    ].reduce<{ els: React.ReactNode[]; x: number }>(
      (acc, slot, idx) => {
        acc.els.push(
          <g key={idx}>
            <rect x={acc.x} y="200" width={slot.w} height="28" fill={slot.bg} stroke="#64748B" />
            <text x={acc.x + slot.w / 2} y="218" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={slot.fg}>
              {slot.lbl}
            </text>
          </g>
        );
        acc.x += slot.w;
        return acc;
      },
      { els: [], x: 185 }
    ).els}
    <text x="646" y="218" fontSize="9" fill="#DC2626" fontWeight="600">← Empty!</text>

    {/* Statistical TDM */}
    <text x="26" y="268" fontSize="10.5" fontWeight="700" fill="#0D9488">b. Statistical TDM</text>
    <text x="26" y="282" fontSize="9" fill="#475569">(Address + Data, no empty)</text>
    {[
      ['e', 'E2'],
      ['d', 'D2'],
      ['b', 'B2'],
      ['d', 'D1'],
      ['b', 'B1'],
      ['a', 'A1'],
    ].map(([addr, data], i) => (
      <g key={i}>
        <rect x={185 + i * 74} y="252" width="22" height="28" fill="#0F172A" stroke="#0F172A" />
        <text x={196 + i * 74} y="270" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#2DD4BF">{addr}</text>
        <rect x={207 + i * 74} y="252" width="46" height="28" fill="#CCFBF1" stroke="#0D9488" />
        <text x={230 + i * 74} y="270" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">{data}</text>
      </g>
    ))}
  </svg>
);

export const Fig6SpreadSpectrum: React.FC = () => (
  <svg viewBox="0 0 700 220" className="w-full h-auto" role="img" aria-label="FHSS and DSSS Spread Spectrum diagrams">
    {/* FHSS */}
    <rect x="12" y="12" width="336" height="196" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="180" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">1. Frequency Hopping Spread Spectrum (FHSS)</text>
    <rect x="26" y="48" width="76" height="32" rx="4" fill="#FFF" stroke="#0F172A" />
    <text x="64" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700">Original Sig</text>
    <line x1="102" y1="64" x2="132" y2="64" stroke="#0F172A" strokeWidth="1.6" />
    <rect x="132" y="48" width="84" height="32" rx="4" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.6" />
    <text x="174" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700">Modulator</text>
    <line x1="216" y1="64" x2="254" y2="64" stroke="#0052CC" strokeWidth="1.8" />
    <text x="296" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0052CC">Spread (B_ss)</text>

    <rect x="26" y="138" width="86" height="40" rx="4" fill="#FEF3C7" stroke="#B45309" />
    <text x="69" y="156" textAnchor="middle" fontSize="9" fontWeight="700">Pseudorandom</text>
    <text x="69" y="170" textAnchor="middle" fontSize="8.5">k-bit Generator</text>
    <line x1="112" y1="158" x2="132" y2="158" stroke="#0F172A" strokeWidth="1.5" />
    <rect x="132" y="138" width="84" height="40" rx="4" fill="#CCFBF1" stroke="#0D9488" />
    <text x="174" y="156" textAnchor="middle" fontSize="9" fontWeight="700">Frequency Table</text>
    <text x="174" y="170" textAnchor="middle" fontSize="8.5">&amp; Synthesizer</text>
    <line x1="174" y1="138" x2="174" y2="80" stroke="#0D9488" strokeWidth="1.8" />

    {/* Hopping Grid mini plot */}
    <rect x="236" y="96" width="98" height="92" fill="#FFF" stroke="#CBD5E1" />
    {[
      [244, 166],
      [260, 120],
      [276, 148],
      [292, 108],
      [308, 134],
    ].map(([x, y], i) => (
      <rect key={i} x={x} y={y} width="14" height="10" fill="#0052CC" />
    ))}
    <text x="285" y="198" textAnchor="middle" fontSize="8.5" fill="#475569">Freq hops over time</text>

    {/* DSSS */}
    <rect x="360" y="12" width="328" height="196" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="524" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0D9488">2. Direct Sequence Spread Spectrum (DSSS)</text>
    <text x="376" y="64" fontSize="10" fontWeight="700">Data Bit (B):</text>
    <polyline points="462,72 528,72 528,50 594,50 594,72 660,72" fill="none" stroke="#0052CC" strokeWidth="2.2" />
    <text x="495" y="66" fontSize="9.5" fontFamily="monospace" fontWeight="700">0 (−1)</text>
    <text x="561" y="46" fontSize="9.5" fontFamily="monospace" fontWeight="700">1 (+1)</text>

    <text x="376" y="114" fontSize="10" fontWeight="700">Chip Code (n):</text>
    <text x="464" y="114" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill="#B45309">
      1 0 1 1 0 1 1 1 0 0 0  (11-bit Barker)
    </text>

    <text x="376" y="164" fontSize="10" fontWeight="700" fill="#0D9488">DSSS Output:</text>
    <polyline
      points="462,172 474,172 474,148 486,148 486,172 504,172 504,148 516,148 516,172 528,172 528,148 544,148 544,172 560,172 560,148 576,148 576,172 594,172 594,148 612,148 612,172 630,172 630,148 656,148"
      fill="none"
      stroke="#0D9488"
      strokeWidth="2"
    />
    <text x="524" y="196" textAnchor="middle" fontSize="9.5" fill="#475569">
      Each 1 bit replaced by n chips → Bandwidth expands to B_ss = n × B
    </text>
  </svg>
);

export const Fig8Switching: React.FC = () => {
  const pts: Record<string, [number, number]> = {
    A: [42, 108],
    S1: [96, 108],
    S2: [152, 56],
    S3: [152, 160],
    S4: [224, 56],
    S5: [224, 160],
    S6: [278, 108],
    B: [330, 108],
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

  const renderNet = (offsetX: number, isPacket: boolean) => (
    <g transform={`translate(${offsetX}, 0)`}>
      {edges.map(([u, v], i) => {
        const ded = !isPacket && ['A-S1', 'S1-S2', 'S2-S4', 'S4-S6', 'S6-B'].includes(`${u}-${v}`);
        return (
          <line
            key={i}
            x1={pts[u][0]}
            y1={pts[u][1]}
            x2={pts[v][0]}
            y2={pts[v][1]}
            stroke={ded ? '#B45309' : '#94A3B8'}
            strokeWidth={ded ? 3.2 : 1.5}
          />
        );
      })}
      {Object.entries(pts).map(([k, [x, y]]) => {
        const host = k === 'A' || k === 'B';
        return (
          <g key={k}>
            {host ? (
              <rect x={x - 14} y={y - 12} width="28" height="24" rx="3" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.6" />
            ) : (
              <circle cx={x} cy={y} r="13" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.6" />
            )}
            <text x={x} y={y + 4} textAnchor="middle" fontSize="9.5" fontWeight="700">{k}</text>
          </g>
        );
      })}
      {!isPacket ? (
        <g>
          <rect x="164" y="30" width="52" height="16" rx="2" fill="#FEF3C7" stroke="#B45309" />
          <text x="190" y="41" textAnchor="middle" fontSize="8.5" fontWeight="700">Dedicated</text>
          <text x="184" y="198" textAnchor="middle" fontSize="10" fill="#475569">
            3 Phases: Setup → Transfer → Disconnect
          </text>
        </g>
      ) : (
        <g>
          <rect x="178" y="34" width="18" height="14" fill="#FBBF24" stroke="#92400E" />
          <text x="187" y="44" textAnchor="middle" fontSize="9" fontWeight="700">1</text>
          <rect x="180" y="98" width="18" height="14" fill="#2DD4BF" stroke="#0F766E" />
          <text x="189" y="108" textAnchor="middle" fontSize="9" fontWeight="700">2</text>
          <rect x="178" y="166" width="32" height="14" fill="#A78BFA" stroke="#5B21B6" />
          <text x="194" y="176" textAnchor="middle" fontSize="9" fontWeight="700">4, 3</text>
          <text x="184" y="198" textAnchor="middle" fontSize="10" fill="#475569">
            Independent paths → Reassembled at B
          </text>
        </g>
      )}
    </g>
  );

  return (
    <svg viewBox="0 0 700 218" className="w-full h-auto" role="img" aria-label="Circuit Switching vs Packet Switching diagrams">
      <rect x="10" y="10" width="336" height="198" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="178" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#B45309">
        1. Circuit Switching (Dedicated Path A→S1→S2→S4→S6→B)
      </text>
      {renderNet(0, false)}

      <rect x="356" y="10" width="334" height="198" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="523" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">
        2. Packet Switching (Datagram Multi-Path Routing)
      </text>
      {renderNet(346, true)}
    </svg>
  );
};

export const Fig10CRCChecksum: React.FC = () => (
  <svg viewBox="0 0 700 265" className="w-full h-auto" role="img" aria-label="CRC Encoder Decoder and Checksum Architecture">
    <defs>
      <marker id="arC" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    {/* Top: CRC Sender & Receiver */}
    <rect x="12" y="10" width="676" height="132" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="350" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">
      1. CRC (Cyclic Redundancy Check) Encoder &amp; Decoder Architecture
    </text>

    {/* Sender box */}
    <rect x="26" y="40" width="270" height="90" rx="5" fill="#FFF" stroke="#0052CC" strokeWidth="1.5" />
    <text x="161" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0052CC">Sender (Encoder)</text>
    <rect x="38" y="66" width="66" height="24" fill="#E6F0FF" stroke="#0052CC" />
    <text x="71" y="82" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700">1001</text>
    <rect x="104" y="66" width="38" height="24" fill="#FEF3C7" stroke="#B45309" />
    <text x="123" y="82" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700">000</text>
    <line x1="142" y1="78" x2="164" y2="78" stroke="#0F172A" strokeWidth="1.5" markerEnd="url(#arC)" />
    <rect x="166" y="62" width="118" height="32" rx="3" fill="#CCFBF1" stroke="#0D9488" />
    <text x="225" y="76" textAnchor="middle" fontSize="9" fontWeight="700">Mod-2 Div (÷1011)</text>
    <text x="225" y="88" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#0F766E">Rem = 110</text>
    <text x="161" y="116" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#0F172A">
      Codeword = 1001 | 110
    </text>

    {/* Channel */}
    <line x1="296" y1="84" x2="394" y2="84" stroke="#B45309" strokeWidth="2.2" markerEnd="url(#arC)" />
    <text x="345" y="74" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B45309">Unreliable</text>
    <text x="345" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B45309">Channel</text>

    {/* Receiver box */}
    <rect x="398" y="40" width="276" height="90" rx="5" fill="#FFF" stroke="#0D9488" strokeWidth="1.5" />
    <text x="536" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0D9488">Receiver (Checker)</text>
    <rect x="410" y="64" width="112" height="32" rx="3" fill="#CCFBF1" stroke="#0D9488" />
    <text x="466" y="78" textAnchor="middle" fontSize="9" fontWeight="700">Mod-2 Div (÷1011)</text>
    <text x="466" y="90" textAnchor="middle" fontSize="9" fontFamily="monospace">Syndrome?</text>
    <line x1="522" y1="74" x2="554" y2="74" stroke="#059669" strokeWidth="1.5" markerEnd="url(#arC)" />
    <text x="610" y="77" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">000 → Accept 1001</text>
    <line x1="522" y1="90" x2="554" y2="90" stroke="#DC2626" strokeWidth="1.5" markerEnd="url(#arC)" />
    <text x="610" y="94" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#DC2626">≠000 → Discard!</text>
    <text x="536" y="118" textAnchor="middle" fontSize="9.5" fill="#475569">Hamming Distance: Detect s (d_min ≥ s+1) · Correct t (d_min ≥ 2t+1)</text>

    {/* Bottom: Checksum */}
    <rect x="12" y="152" width="676" height="104" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="350" y="170" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">
      2. 1&apos;s-Complement Checksum Flow (Example: 7, 11, 12, 0, 6 → Checksum = 9)
    </text>
    {[
      { x: 26, w: 144, t: 'Data: 7,11,12,0,6', b: 'Sum = 36 (100100₂)', fill: '#E6F0FF' },
      { x: 196, w: 144, t: 'Wrap + Complement', b: '4+2=6 → ~6 = 9 (1001₂)', fill: '#FEF3C7' },
      { x: 366, w: 144, t: 'Receiver Adds All', b: '36+9=45 → Wrap=15(1111₂)', fill: '#CCFBF1' },
      { x: 536, w: 138, t: 'Final Complement', b: '~1111₂ = 0000₂ (ACCEPT)', fill: '#DCFCE7' },
    ].map((box, i) => (
      <g key={box.t}>
        <rect x={box.x} y="186" width={box.w} height="54" rx="4" fill={box.fill} stroke="#475569" strokeWidth="1.4" />
        <text x={box.x + box.w / 2} y="207" textAnchor="middle" fontSize="10" fontWeight="700">{box.t}</text>
        <text x={box.x + box.w / 2} y="226" textAnchor="middle" fontSize="9.2" fontFamily="monospace">{box.b}</text>
        {i < 3 && <line x1={box.x + box.w} y1="213" x2={box.x + box.w + 24} y2="213" stroke="#0F172A" strokeWidth="1.6" markerEnd="url(#arC)" />}
      </g>
    ))}
  </svg>
);
