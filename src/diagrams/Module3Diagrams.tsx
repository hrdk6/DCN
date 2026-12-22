import React from 'react';

export const Fig6_9FDMHierarchy: React.FC = () => (
  <svg viewBox="0 0 680 138" className="w-full h-auto" role="img" aria-label="Figure 6.9 FDM Analog Carrier Hierarchy">
    <text x="340" y="20" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0F172A">
      Fig 6.9 FDM Analog Carrier System Hierarchy (Telephone Companies)
    </text>
    {[
      { x: 20, w: 108, t: '12 Voice Ch.', b: '4 kHz each', bg: '#E6F0FF' },
      { x: 152, w: 112, t: 'Group (12 ch)', b: '48 kHz', bg: '#CCFBF1' },
      { x: 288, w: 120, t: 'Supergroup (60)', b: '240 kHz (5 Grps)', bg: '#E6F0FF' },
      { x: 432, w: 112, t: 'Master (600)', b: '2.52 MHz (10 SG)', bg: '#FEF3C7' },
      { x: 568, w: 96, t: 'Jumbo (3600)', b: '16.984 MHz', bg: '#CCFBF1' },
    ].map((st, i) => (
      <g key={st.t}>
        <rect x={st.x} y="38" width={st.w} height="58" rx="5" fill={st.bg} stroke="#0052CC" strokeWidth="1.6" />
        <text x={st.x + st.w / 2} y="62" textAnchor="middle" fontSize="10.5" fontWeight="700">{st.t}</text>
        <text x={st.x + st.w / 2} y="80" textAnchor="middle" fontSize="9.2" fill="#334155">{st.b}</text>
        {i < 4 && <line x1={st.x + st.w} y1="67" x2={st.x + st.w + 24} y2="67" stroke="#0F172A" strokeWidth="2" />}
      </g>
    ))}
    <text x="340" y="120" textAnchor="middle" fontSize="10" fill="#475569">
      Extra bandwidth in Master (2.40→2.52 MHz) and Jumbo (15.12→16.984 MHz) accounts for Guard Bands
    </text>
  </svg>
);

export const Fig6_11WDMPrism: React.FC = () => (
  <svg viewBox="0 0 600 148" className="w-full h-auto" role="img" aria-label="Figure 6.11 Prisms in WDM">
    <text x="300" y="20" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0F172A">
      Fig 6.11 Optical Prisms in Wavelength-Division Multiplexing (WDM)
    </text>
    <polygon points="150,114 190,42 230,114" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
    <polygon points="370,114 410,42 450,114" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
    <line x1="210" y1="80" x2="390" y2="80" stroke="#0F172A" strokeWidth="3.8" />
    <text x="300" y="70" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0284C7">λ₁ + λ₂ + λ₃</text>
    <text x="300" y="99" textAnchor="middle" fontSize="10" fill="#475569">Fiber-Optic Cable</text>
    {[
      { y: 50, lbl: 'λ₁', col: '#DC2626' },
      { y: 80, lbl: 'λ₂', col: '#059669' },
      { y: 110, lbl: 'λ₃', col: '#2563EB' },
    ].map((l) => (
      <g key={l.lbl}>
        <line x1="80" y1={l.y} x2="178" y2="80" stroke={l.col} strokeWidth="2.4" />
        <text x="64" y={l.y + 4} fontSize="11.5" fontWeight="700" fill={l.col}>{l.lbl}</text>
        <line x1="422" y1="80" x2="520" y2={l.y} stroke={l.col} strokeWidth="2.4" />
        <text x="530" y={l.y + 4} fontSize="11.5" fontWeight="700" fill={l.col}>{l.lbl}</text>
      </g>
    ))}
    <text x="190" y="135" textAnchor="middle" fontSize="10.5" fontWeight="700">Multiplexer Prism</text>
    <text x="410" y="135" textAnchor="middle" fontSize="10.5" fontWeight="700">Demultiplexer Prism</text>
  </svg>
);

export const Fig6_26TDMCompare: React.FC = () => (
  <svg viewBox="0 0 700 148" className="w-full h-auto" role="img" aria-label="Figure 6.26 Synchronous TDM vs Statistical TDM">
    <text x="350" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
      Fig 6.26 Synchronous TDM (Empty Slots + Sync Bit) vs Statistical TDM (Address + Data)
    </text>
    <text x="20" y="58" fontSize="10.5" fontWeight="700" fill="#B45309">a. Synchronous TDM</text>
    <text x="20" y="72" fontSize="9" fill="#475569">(Fixed slots + Sync bit)</text>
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
            <rect x={acc.x} y="42" width={slot.w} height="28" fill={slot.bg} stroke="#64748B" />
            <text x={acc.x + slot.w / 2} y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={slot.fg}>{slot.lbl}</text>
          </g>
        );
        acc.x += slot.w;
        return acc;
      },
      { els: [], x: 180 }
    ).els}
    <text x="642" y="60" fontSize="9" fill="#DC2626" fontWeight="700">← Empty!</text>

    <text x="20" y="114" fontSize="10.5" fontWeight="700" fill="#0D9488">b. Statistical TDM</text>
    <text x="20" y="128" fontSize="9" fill="#475569">(Addr + Data, no sync)</text>
    {[['e', 'E2'], ['d', 'D2'], ['b', 'B2'], ['d', 'D1'], ['b', 'B1'], ['a', 'A1']].map(([addr, data], i) => (
      <g key={i}>
        <rect x={180 + i * 76} y="98" width="24" height="28" fill="#0F172A" stroke="#0F172A" />
        <text x={192 + i * 76} y="116" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#2DD4BF">{addr}</text>
        <rect x={204 + i * 76} y="98" width="46" height="28" fill="#CCFBF1" stroke="#0D9488" />
        <text x={227 + i * 76} y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">{data}</text>
      </g>
    ))}
  </svg>
);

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

export const Fig6FHSS: React.FC = () => (
  <svg viewBox="0 0 600 185" className="w-full h-auto" role="img" aria-label="Frequency Hopping Spread Spectrum (FHSS)">
    <text x="300" y="20" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0052CC">
      Frequency Hopping Spread Spectrum (FHSS) Architecture
    </text>
    <rect x="24" y="42" width="104" height="36" rx="4" fill="#FFF" stroke="#0F172A" strokeWidth="1.5" />
    <text x="76" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700">Original Signal</text>
    <line x1="128" y1="60" x2="178" y2="60" stroke="#0F172A" strokeWidth="1.8" />
    <rect x="178" y="42" width="114" height="36" rx="4" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.8" />
    <text x="235" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700">Modulator</text>
    <line x1="292" y1="60" x2="364" y2="60" stroke="#0052CC" strokeWidth="2" />
    <text x="430" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0052CC">Spread Signal (B_ss)</text>

    <rect x="24" y="122" width="116" height="44" rx="4" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
    <text x="82" y="141" textAnchor="middle" fontSize="10" fontWeight="700">Pseudorandom</text>
    <text x="82" y="156" textAnchor="middle" fontSize="9">k-bit Code Gen</text>
    <line x1="140" y1="144" x2="178" y2="144" stroke="#0F172A" strokeWidth="1.6" />
    <rect x="178" y="122" width="114" height="44" rx="4" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.6" />
    <text x="235" y="141" textAnchor="middle" fontSize="10" fontWeight="700">Frequency Table</text>
    <text x="235" y="156" textAnchor="middle" fontSize="9">&amp; Synthesizer</text>
    <line x1="235" y1="122" x2="235" y2="78" stroke="#0D9488" strokeWidth="2" />

    <rect x="364" y="84" width="204" height="82" fill="#FFF" stroke="#CBD5E1" />
    {[[378, 146], [412, 102], [446, 128], [480, 94], [514, 118]].map(([x, y], i) => (
      <rect key={i} x={x} y={y} width="26" height="12" fill="#0052CC" />
    ))}
    <text x="466" y="178" textAnchor="middle" fontSize="9.5" fill="#475569">Carrier hops across 2ᵏ frequencies per interval</text>
  </svg>
);

export const Fig6DSSS: React.FC = () => (
  <svg viewBox="0 0 600 175" className="w-full h-auto" role="img" aria-label="Direct Sequence Spread Spectrum (DSSS)">
    <text x="300" y="20" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0D9488">
      Direct Sequence Spread Spectrum (DSSS — Chip Spreading)
    </text>
    <text x="26" y="56" fontSize="11" fontWeight="700">Data Bit (B):</text>
    <polyline points="150,64 260,64 260,40 370,40 370,64 540,64" fill="none" stroke="#0052CC" strokeWidth="2.4" />
    <text x="205" y="56" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700">0 (−1)</text>
    <text x="315" y="34" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700">1 (+1)</text>
    <text x="455" y="56" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700">0 (−1)</text>

    <text x="26" y="102" fontSize="11" fontWeight="700">Chip Code (n):</text>
    <text x="152" y="102" fontSize="11.5" fontFamily="monospace" fontWeight="700" fill="#B45309">
      1 0 1 1 0 1 1 1 0 0 0   (11-bit IEEE 802.11 Barker sequence)
    </text>

    <text x="26" y="144" fontSize="11" fontWeight="700" fill="#0D9488">Spread Output:</text>
    <polyline
      points="150,150 170,150 170,126 190,126 190,150 220,150 220,126 240,126 240,150 260,150 260,126 290,126 290,150 320,150 320,126 350,126 350,150 370,150 370,126 400,126 400,150 430,150 430,126 460,126 460,150 490,150 490,126 540,126"
      fill="none"
      stroke="#0D9488"
      strokeWidth="2.2"
    />
    <text x="300" y="168" textAnchor="middle" fontSize="10" fill="#475569">
      Each 1 data bit is replaced by n chips → Bandwidth expands to B_ss = n × B
    </text>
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

const SWITCH_PTS: Record<string, [number, number]> = {
  A: [42, 108],
  S1: [96, 108],
  S2: [152, 56],
  S3: [152, 160],
  S4: [224, 56],
  S5: [224, 160],
  S6: [278, 108],
  B: [330, 108],
};

const SWITCH_EDGES: [string, string][] = [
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

const renderSwitchNet = (offsetX: number, isPacket: boolean) => (
  <g transform={`translate(${offsetX}, 0)`}>
    {SWITCH_EDGES.map(([u, v], i) => {
      const ded = !isPacket && ['A-S1', 'S1-S2', 'S2-S4', 'S4-S6', 'S6-B'].includes(`${u}-${v}`);
      return (
        <line
          key={i}
          x1={SWITCH_PTS[u][0]}
          y1={SWITCH_PTS[u][1]}
          x2={SWITCH_PTS[v][0]}
          y2={SWITCH_PTS[v][1]}
          stroke={ded ? '#B45309' : '#94A3B8'}
          strokeWidth={ded ? 3.2 : 1.5}
        />
      );
    })}
    {Object.entries(SWITCH_PTS).map(([k, [x, y]]) => {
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

export const Fig8CircuitSwitch: React.FC = () => (
  <svg viewBox="0 0 460 218" className="w-full h-auto" role="img" aria-label="Circuit Switching Dedicated Path Diagram">
    <text x="230" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B45309">
      Circuit Switching — Dedicated Physical Path (A → S1 → S2 → S4 → S6 → B)
    </text>
    {renderSwitchNet(46, false)}
  </svg>
);

export const Fig8PacketSwitch: React.FC = () => (
  <svg viewBox="0 0 700 218" className="w-full h-auto" role="img" aria-label="Packet Switching Datagram Multi-Path and Virtual-Circuit VCI Swapping">
    <rect x="10" y="10" width="360" height="198" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="190" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">
      A. Datagram Packet Switching (Multi-Path Routing)
    </text>
    {renderSwitchNet(8, true)}

    <rect x="382" y="10" width="308" height="198" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="536" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0D9488">
      B. Virtual-Circuit (VC) Switch VCI Swapping
    </text>
    <rect x="404" y="42" width="264" height="24" fill="#0F172A" />
    <text x="438" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">In Port</text>
    <text x="504" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">In VCI</text>
    <text x="570" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">Out Port</text>
    <text x="636" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">Out VCI</text>
    {[
      ['1', '14', '3', '66'],
      ['2', '77', '4', '22'],
      ['1', '21', '2', '45'],
    ].map((row, i) => (
      <g key={i} fontSize="10" fontFamily="monospace">
        <rect x="404" y={66 + i * 24} width="264" height="24" fill={i % 2 === 0 ? '#FFF' : '#F1F5F9'} stroke="#CBD5E1" />
        <text x="438" y={82 + i * 24} textAnchor="middle">{row[0]}</text>
        <text x="504" y={82 + i * 24} textAnchor="middle" fontWeight="700" fill="#0052CC">{row[1]}</text>
        <text x="570" y={82 + i * 24} textAnchor="middle">{row[2]}</text>
        <text x="636" y={82 + i * 24} textAnchor="middle" fontWeight="700" fill="#0D9488">{row[3]}</text>
      </g>
    ))}
    <text x="536" y="160" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">
      Setup → Data Transfer (local VCI label) → Teardown
    </text>
    <text x="536" y="178" textAnchor="middle" fontSize="9" fill="#475569">
      All packets follow the exact same logical path &amp; arrive in order
    </text>
    <text x="536" y="194" textAnchor="middle" fontSize="9" fill="#475569">
      Used in Frame Relay &amp; ATM WANs
    </text>
  </svg>
);

export const Fig8Switching: React.FC = () => {
  return (
    <svg viewBox="0 0 700 218" className="w-full h-auto" role="img" aria-label="Circuit Switching vs Packet Switching diagrams">
      <rect x="10" y="10" width="336" height="198" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="178" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#B45309">
        1. Circuit Switching (Dedicated Path A→S1→S2→S4→S6→B)
      </text>
      {renderSwitchNet(0, false)}

      <rect x="356" y="10" width="334" height="198" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="523" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">
        2. Packet Switching (Datagram Multi-Path Routing)
      </text>
      {renderSwitchNet(346, true)}
    </svg>
  );
};

export const Fig10CRCOnly: React.FC = () => (
  <svg viewBox="0 0 700 138" className="w-full h-auto" role="img" aria-label="CRC Encoder and Decoder">
    <defs>
      <marker id="arCR" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    <text x="350" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0052CC">
      CRC (Cyclic Redundancy Check) Encoder &amp; Decoder Architecture
    </text>
    <rect x="20" y="34" width="276" height="92" rx="5" fill="#FFF" stroke="#0052CC" strokeWidth="1.6" />
    <text x="158" y="50" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0052CC">Sender (Encoder)</text>
    <rect x="32" y="60" width="66" height="24" fill="#E6F0FF" stroke="#0052CC" />
    <text x="65" y="76" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700">1001</text>
    <rect x="98" y="60" width="38" height="24" fill="#FEF3C7" stroke="#B45309" />
    <text x="117" y="76" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700">000</text>
    <line x1="136" y1="72" x2="162" y2="72" stroke="#0F172A" strokeWidth="1.5" markerEnd="url(#arCR)" />
    <rect x="164" y="56" width="120" height="32" rx="3" fill="#CCFBF1" stroke="#0D9488" />
    <text x="224" y="70" textAnchor="middle" fontSize="9.2" fontWeight="700">Mod-2 Div (÷1011)</text>
    <text x="224" y="82" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#0F766E">Rem = 110</text>
    <text x="158" y="112" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="700">Codeword = 1001 | 110</text>

    <line x1="296" y1="78" x2="394" y2="78" stroke="#B45309" strokeWidth="2.4" markerEnd="url(#arCR)" />
    <text x="345" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B45309">Unreliable Channel</text>

    <rect x="398" y="34" width="282" height="92" rx="5" fill="#FFF" stroke="#0D9488" strokeWidth="1.6" />
    <text x="539" y="50" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0D9488">Receiver (Checker)</text>
    <rect x="410" y="58" width="114" height="32" rx="3" fill="#CCFBF1" stroke="#0D9488" />
    <text x="467" y="72" textAnchor="middle" fontSize="9.2" fontWeight="700">Mod-2 Div (÷1011)</text>
    <text x="467" y="84" textAnchor="middle" fontSize="9" fontFamily="monospace">Syndrome?</text>
    <line x1="524" y1="68" x2="554" y2="68" stroke="#059669" strokeWidth="1.5" markerEnd="url(#arCR)" />
    <text x="614" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">000 → Accept 1001</text>
    <line x1="524" y1="84" x2="554" y2="84" stroke="#DC2626" strokeWidth="1.5" markerEnd="url(#arCR)" />
    <text x="614" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#DC2626">≠000 → Discard!</text>
    <text x="539" y="114" textAnchor="middle" fontSize="9.2" fill="#475569">Detect s errors: d_min ≥ s+1 · Correct t: d_min ≥ 2t+1</text>
  </svg>
);

export const Fig10ChecksumOnly: React.FC = () => (
  <svg viewBox="0 0 700 106" className="w-full h-auto" role="img" aria-label="1s-Complement Checksum Flow">
    <defs>
      <marker id="arCK" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    <text x="350" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
      1&apos;s-Complement Checksum Flow (Example: 7, 11, 12, 0, 6 → Checksum = 9)
    </text>
    {[
      { x: 18, w: 148, t: 'Data: 7,11,12,0,6', b: 'Sum = 36 (100100₂)', fill: '#E6F0FF' },
      { x: 192, w: 148, t: 'Wrap + Complement', b: '4+2=6 → ~6 = 9 (1001₂)', fill: '#FEF3C7' },
      { x: 366, w: 148, t: 'Receiver Adds All', b: '36+9=45 → Wrap=15(1111₂)', fill: '#CCFBF1' },
      { x: 540, w: 142, t: 'Final Complement', b: '~1111₂ = 0000₂ (ACCEPT)', fill: '#DCFCE7' },
    ].map((box, i) => (
      <g key={box.t}>
        <rect x={box.x} y="36" width={box.w} height="56" rx="5" fill={box.fill} stroke="#475569" strokeWidth="1.5" />
        <text x={box.x + box.w / 2} y="58" textAnchor="middle" fontSize="10.2" fontWeight="700">{box.t}</text>
        <text x={box.x + box.w / 2} y="78" textAnchor="middle" fontSize="9.2" fontFamily="monospace">{box.b}</text>
        {i < 3 && <line x1={box.x + box.w} y1="64" x2={box.x + box.w + 24} y2="64" stroke="#0F172A" strokeWidth="1.7" markerEnd="url(#arCK)" />}
      </g>
    ))}
  </svg>
);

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
