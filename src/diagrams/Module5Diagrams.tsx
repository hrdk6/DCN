import React from 'react';

const HexCell: React.FC<{ cx: number; cy: number; r: number; label: string; fill: string }> = ({
  cx,
  cy,
  r,
  label,
  fill,
}) => {
  const pts = [0, 1, 2, 3, 4, 5]
    .map((i) => {
      const a = (Math.PI / 3) * i;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    })
    .join(' ');
  return (
    <g>
      <polygon points={pts} fill={fill} stroke="#0F172A" strokeWidth="1.3" />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
        {label}
      </text>
    </g>
  );
};

export const Fig16_4WiMAX: React.FC = () => (
  <svg viewBox="0 0 700 98" className="w-full h-auto" role="img" aria-label="Figures 16.4 and 16.5 WiMAX Generic MAC Frame and PHY Subframes">
    <text x="350" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">
      Figs 16.4 &amp; 16.5 WiMAX (IEEE 802.16) Generic MAC Frame (6-Byte Header) &amp; PHY Subframes
    </text>
    {[
      { x: 18, w: 114, t: 'Flags + Length', s: '3 bytes', bg: '#E6F0FF' },
      { x: 132, w: 74, t: 'CID', s: '2 bytes', bg: '#E6F0FF' },
      { x: 206, w: 60, t: 'HCS', s: '1 byte', bg: '#CCFBF1' },
      { x: 266, w: 122, t: 'Payload (≤2038B)', s: 'Variable', bg: '#FFFFFF' },
      { x: 388, w: 58, t: 'CRC', s: '4 bytes', bg: '#0F172A', fg: '#FFF' },
    ].map((f) => (
      <g key={f.t}>
        <rect x={f.x} y="32" width={f.w} height="34" fill={f.bg} stroke="#0F172A" />
        <text x={f.x + f.w / 2} y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={f.fg || '#0F172A'}>{f.t}</text>
        <text x={f.x + f.w / 2} y="82" textAnchor="middle" fontSize="9" fill="#475569">{f.s}</text>
      </g>
    ))}
    <rect x="466" y="32" width="110" height="34" fill="#CCFBF1" stroke="#0D9488" />
    <text x="521" y="47" textAnchor="middle" fontSize="9" fontWeight="700">Downstream</text>
    <text x="521" y="60" textAnchor="middle" fontSize="8.5" fontFamily="monospace">DR|UR|D1..Dn</text>
    <rect x="576" y="32" width="106" height="34" fill="#FEF3C7" stroke="#B45309" />
    <text x="629" y="47" textAnchor="middle" fontSize="9" fontWeight="700">Upstream</text>
    <text x="629" y="60" textAnchor="middle" fontSize="8.5" fontFamily="monospace">C|CR|U1..Un</text>
    <text x="574" y="82" textAnchor="middle" fontSize="9" fill="#475569">Physical Layer Subframes</text>
  </svg>
);

export const Fig16_2Cellular: React.FC = () => (
  <svg viewBox="0 0 700 185" className="w-full h-auto" role="img" aria-label="Figures 16.2 and 16.6 Cellular Architecture and Frequency Reuse Patterns">
    <rect x="12" y="10" width="290" height="166" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="157" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Fig 16.6 Cellular Architecture</text>
    <rect x="34" y="48" width="112" height="36" rx="4" fill="#0052CC" />
    <text x="90" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">MSC (Mobile</text>
    <text x="90" y="77" textAnchor="middle" fontSize="9" fill="#DBEAFE">Switching Center)</text>
    <ellipse cx="90" cy="138" rx="56" ry="22" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
    <text x="90" y="136" textAnchor="middle" fontSize="9.5" fontWeight="700">PSTN</text>
    <text x="90" y="149" textAnchor="middle" fontSize="8.2" fill="#475569">Central Office</text>
    <line x1="90" y1="84" x2="90" y2="116" stroke="#0F172A" strokeWidth="2" />
    <HexCell cx={232} cy={102} r={46} label="" fill="#CCFBF1" />
    <text x="232" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">BS</text>
    <text x="232" y="104" textAnchor="middle" fontSize="9" fill="#0F766E">Antenna</text>
    <text x="232" y="122" textAnchor="middle" fontSize="8.5" fontWeight="600">MS · MS · MS</text>
    <text x="232" y="162" textAnchor="middle" fontSize="9" fontWeight="700">Cell (1–12 mi)</text>
    <line x1="146" y1="66" x2="212" y2="86" stroke="#0F172A" strokeWidth="1.8" />

    <rect x="314" y="10" width="374" height="166" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="501" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0D9488">
      Fig 16.2 Frequency Reuse Patterns (N = 4 &amp; N = 7)
    </text>
    <HexCell cx={376} cy={92} r={19} label="1" fill="#FEF08A" />
    <HexCell cx={405} cy={75} r={19} label="2" fill="#BAE6FD" />
    <HexCell cx={405} cy={109} r={19} label="3" fill="#BBF7D0" />
    <HexCell cx={434} cy={92} r={19} label="4" fill="#FDE68A" />
    <text x="405" y="158" textAnchor="middle" fontSize="10" fontWeight="700">a. N = 4 (1 sep. cell)</text>
    <HexCell cx={586} cy={96} r={18} label="1" fill="#FEF08A" />
    <HexCell cx={586} cy={64} r={18} label="2" fill="#BAE6FD" />
    <HexCell cx={614} cy={80} r={18} label="3" fill="#BBF7D0" />
    <HexCell cx={614} cy={112} r={18} label="4" fill="#FDE68A" />
    <HexCell cx={586} cy={128} r={18} label="5" fill="#DDD6FE" />
    <HexCell cx={558} cy={112} r={18} label="6" fill="#FED7AA" />
    <HexCell cx={558} cy={80} r={18} label="7" fill="#FBCFE8" />
    <text x="586" y="162" textAnchor="middle" fontSize="10" fontWeight="700">b. N = 7 (2 sep. cells)</text>
  </svg>
);

export const Fig16WimaxCellular: React.FC = () => (
  <svg viewBox="0 0 700 280" className="w-full h-auto" role="img" aria-label="WiMAX MAC/PHY Frame, Cellular Architecture, and Frequency Reuse Patterns">
    {/* Top: WiMAX Generic MAC Frame (Fig 16.4) & PHY Frame (Fig 16.5) */}
    <rect x="12" y="10" width="676" height="84" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="350" y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0052CC">
      Figs 16.4 &amp; 16.5 WiMAX (IEEE 802.16) Generic MAC Frame (6-Byte Header) &amp; PHY Subframes
    </text>
    {[
      { x: 24, w: 112, t: 'Flags + Length', s: '3 bytes', bg: '#E6F0FF' },
      { x: 136, w: 74, t: 'CID', s: '2 bytes', bg: '#E6F0FF' },
      { x: 210, w: 60, t: 'HCS', s: '1 byte', bg: '#CCFBF1' },
      { x: 270, w: 120, t: 'Payload (≤2038B)', s: 'Variable', bg: '#FFFFFF' },
      { x: 390, w: 58, t: 'CRC', s: '4 bytes', bg: '#0F172A', fg: '#FFF' },
    ].map((f) => (
      <g key={f.t}>
        <rect x={f.x} y="36" width={f.w} height="30" fill={f.bg} stroke="#0F172A" />
        <text x={f.x + f.w / 2} y="55" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={f.fg || '#0F172A'}>{f.t}</text>
        <text x={f.x + f.w / 2} y="80" textAnchor="middle" fontSize="8.5" fill="#475569">{f.s}</text>
      </g>
    ))}
    {/* PHY Subframe mini strip */}
    <rect x="468" y="36" width="106" height="30" fill="#CCFBF1" stroke="#0D9488" />
    <text x="521" y="50" textAnchor="middle" fontSize="8.5" fontWeight="700">Downstream</text>
    <text x="521" y="62" textAnchor="middle" fontSize="8" fontFamily="monospace">DR|UR|D1..Dn</text>
    <rect x="574" y="36" width="102" height="30" fill="#FEF3C7" stroke="#B45309" />
    <text x="625" y="50" textAnchor="middle" fontSize="8.5" fontWeight="700">Upstream</text>
    <text x="625" y="62" textAnchor="middle" fontSize="8" fontFamily="monospace">C|CR|U1..Un</text>
    <text x="574" y="80" textAnchor="middle" fontSize="8.5" fill="#475569">Physical Layer Subframes</text>

    {/* Bottom Left: Cellular System (Fig 16.6) */}
    <rect x="12" y="104" width="290" height="166" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="157" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Fig 16.6 Cellular Architecture</text>
    <rect x="34" y="142" width="112" height="36" rx="4" fill="#0052CC" />
    <text x="90" y="158" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">MSC (Mobile</text>
    <text x="90" y="171" textAnchor="middle" fontSize="9" fill="#DBEAFE">Switching Center)</text>
    <ellipse cx="90" cy="232" rx="56" ry="22" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
    <text x="90" y="230" textAnchor="middle" fontSize="9.5" fontWeight="700">PSTN</text>
    <text x="90" y="243" textAnchor="middle" fontSize="8.2" fill="#475569">Central Office</text>
    <line x1="90" y1="178" x2="90" y2="210" stroke="#0F172A" strokeWidth="2" />

    <HexCell cx={232} cy={196} r={46} label="" fill="#CCFBF1" />
    <text x="232" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">BS</text>
    <text x="232" y="198" textAnchor="middle" fontSize="9" fill="#0F766E">Antenna</text>
    <text x="232" y="216" textAnchor="middle" fontSize="8.5" fontWeight="600">MS · MS · MS</text>
    <text x="232" y="256" textAnchor="middle" fontSize="9" fontWeight="700">Cell (1–12 mi)</text>
    <line x1="146" y1="160" x2="212" y2="180" stroke="#0F172A" strokeWidth="1.8" />

    {/* Bottom Right: Frequency Reuse N=4 & N=7 (Fig 16.2) */}
    <rect x="314" y="104" width="374" height="166" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="501" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0D9488">
      Fig 16.2 Frequency Reuse Patterns (N = 4 &amp; N = 7)
    </text>

    {/* N=4 Cluster */}
    <HexCell cx={376} cy={186} r={19} label="1" fill="#FEF08A" />
    <HexCell cx={405} cy={169} r={19} label="2" fill="#BAE6FD" />
    <HexCell cx={405} cy={203} r={19} label="3" fill="#BBF7D0" />
    <HexCell cx={434} cy={186} r={19} label="4" fill="#FDE68A" />
    <text x="405" y="252" textAnchor="middle" fontSize="10" fontWeight="700">a. N = 4 (1 sep. cell)</text>

    {/* N=7 Cluster */}
    <HexCell cx={586} cy={190} r={18} label="1" fill="#FEF08A" />
    <HexCell cx={586} cy={158} r={18} label="2" fill="#BAE6FD" />
    <HexCell cx={614} cy={174} r={18} label="3" fill="#BBF7D0" />
    <HexCell cx={614} cy={206} r={18} label="4" fill="#FDE68A" />
    <HexCell cx={586} cy={222} r={18} label="5" fill="#DDD6FE" />
    <HexCell cx={558} cy={206} r={18} label="6" fill="#FED7AA" />
    <HexCell cx={558} cy={174} r={18} label="7" fill="#FBCFE8" />
    <text x="586" y="256" textAnchor="middle" fontSize="10" fontWeight="700">b. N = 7 (2 sep. cells)</text>
  </svg>
);

export const Fig16Satellites: React.FC = () => (
  <svg viewBox="0 0 700 250" className="w-full h-auto" role="img" aria-label="Satellite altitudes, 3 GEO satellites, and LEO ISL UML GWL links">
    {/* 1. Altitudes & Van Allen Belts (Fig 16.15) */}
    <rect x="12" y="10" width="212" height="230" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="118" y="27" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0052CC">Fig 16.15 Orbit Altitudes</text>
    <rect x="26" y="206" width="184" height="22" fill="#0D9488" />
    <text x="118" y="221" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">Earth Surface (R = 6378 km)</text>

    <rect x="26" y="182" width="184" height="20" fill="#DBEAFE" stroke="#2563EB" />
    <text x="118" y="196" textAnchor="middle" fontSize="9" fontWeight="700">LEO (500–2000 km)</text>

    <rect x="26" y="156" width="184" height="22" fill="#FEE2E2" stroke="#DC2626" strokeDasharray="3 2" />
    <text x="118" y="171" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="#991B1B">Lower Van Allen Belt</text>

    <rect x="26" y="114" width="184" height="36" fill="#CCFBF1" stroke="#0D9488" />
    <text x="118" y="131" textAnchor="middle" fontSize="9.5" fontWeight="700">MEO (5,000–18,000 km)</text>
    <text x="118" y="144" textAnchor="middle" fontSize="8.2" fill="#0F766E">GPS (24 sats, 6 orbits)</text>

    <rect x="26" y="84" width="184" height="24" fill="#FEE2E2" stroke="#DC2626" strokeDasharray="3 2" />
    <text x="118" y="100" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="#991B1B">Upper Van Allen Belt</text>

    <rect x="26" y="42" width="184" height="32" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
    <text x="118" y="57" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">GEO (35,786 km)</text>
    <text x="118" y="69" textAnchor="middle" fontSize="8.2" fill="#92400E">Period = 24h (Equatorial)</text>

    {/* 2. 3 GEO Satellites 120° apart (Fig 16.16) */}
    <rect x="236" y="10" width="214" height="230" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="343" y="27" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#B45309">Fig 16.16 3 GEO Satellites (120°)</text>
    <circle cx="343" cy="134" r="72" fill="none" stroke="#B45309" strokeWidth="1.5" strokeDasharray="4 3" />
    <circle cx="343" cy="134" r="24" fill="#0E3A6B" stroke="#0F172A" strokeWidth="1.5" />
    <text x="343" y="137" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFF">Earth</text>
    {[-90, 30, 150].map((deg, i) => {
      const rad = (deg * Math.PI) / 180;
      const sx = 343 + Math.cos(rad) * 72;
      const sy = 134 + Math.sin(rad) * 72;
      return (
        <g key={i}>
          <line x1={sx} y1={sy} x2="343" y2="134" stroke="#B45309" strokeWidth="1.4" strokeDasharray="3 2" />
          <rect x={sx - 12} y={sy - 8} width="24" height="16" rx="2" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
          <text x={sx} y={sy + 3} textAnchor="middle" fontSize="8" fontWeight="700">S{i + 1}</text>
        </g>
      );
    })}
    <text x="343" y="228" textAnchor="middle" fontSize="9" fill="#475569">Min 3 GEO sats cover whole Earth</text>

    {/* 3. LEO System ISL/UML/GWL (Fig 16.19) */}
    <rect x="462" y="10" width="226" height="230" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="575" y="27" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0D9488">Fig 16.19 LEO Satellite Links</text>
    <rect x="498" y="48" width="46" height="22" rx="3" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
    <text x="521" y="63" textAnchor="middle" fontSize="9" fontWeight="700">LEO 1</text>
    <rect x="606" y="48" width="46" height="22" rx="3" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
    <text x="629" y="63" textAnchor="middle" fontSize="9" fontWeight="700">LEO 2</text>

    <line x1="544" y1="59" x2="606" y2="59" stroke="#0052CC" strokeWidth="2.2" />
    <text x="575" y="53" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0052CC">ISL</text>

    {/* Footprints */}
    <ellipse cx="526" cy="186" rx="52" ry="20" fill="#CCFBF1" stroke="#0D9488" strokeDasharray="3 2" opacity="0.7" />
    <ellipse cx="624" cy="186" rx="52" ry="20" fill="#CCFBF1" stroke="#0D9488" strokeDasharray="3 2" opacity="0.7" />

    <line x1="510" y1="70" x2="492" y2="178" stroke="#0D9488" strokeWidth="1.6" />
    <text x="488" y="128" fontSize="8.8" fontWeight="700" fill="#0D9488">UML</text>
    <line x1="532" y1="70" x2="550" y2="178" stroke="#B45309" strokeWidth="1.6" />
    <text x="550" y="128" fontSize="8.8" fontWeight="700" fill="#B45309">GWL</text>

    <line x1="618" y1="70" x2="602" y2="178" stroke="#B45309" strokeWidth="1.6" />
    <text x="590" y="128" fontSize="8.8" fontWeight="700" fill="#B45309">GWL</text>
    <line x1="640" y1="70" x2="658" y2="178" stroke="#0D9488" strokeWidth="1.6" />
    <text x="655" y="128" fontSize="8.8" fontWeight="700" fill="#0D9488">UML</text>

    <text x="492" y="192" textAnchor="middle" fontSize="8.5" fontWeight="700">Mobile</text>
    <text x="575" y="192" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#92400E">Gateways</text>
    <text x="658" y="192" textAnchor="middle" fontSize="8.5" fontWeight="700">Mobile</text>
    <text x="575" y="226" textAnchor="middle" fontSize="8.8" fill="#475569">Iridium: 66 sats (750 km) · Teledesic: 288</text>
  </svg>
);

export const Fig19_2IPv4Header: React.FC = () => (
  <svg viewBox="0 0 700 285" className="w-full h-auto" role="img" aria-label="Figures 19.2 and 19.6 IPv4 Header and Fragmentation">
    <rect x="12" y="10" width="388" height="266" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="206" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">
      Fig 19.2 IPv4 Header (20–60 Bytes, 32 Bits Wide)
    </text>
    <text x="30" y="42" fontSize="8.5" fontFamily="monospace" fill="#475569">0</text>
    <text x="72" y="42" fontSize="8.5" fontFamily="monospace" fill="#475569">4</text>
    <text x="116" y="42" fontSize="8.5" fontFamily="monospace" fill="#475569">8</text>
    <text x="204" y="42" fontSize="8.5" fontFamily="monospace" fill="#475569">16</text>
    <text x="374" y="42" fontSize="8.5" fontFamily="monospace" fill="#475569">31</text>
    <g transform="translate(26, 48)" fontSize="9.2" fontWeight="600">
      <rect x="0" y="0" width="46" height="32" fill="#E6F0FF" stroke="#0F172A" />
      <text x="23" y="15" textAnchor="middle">VER</text>
      <text x="23" y="27" textAnchor="middle" fontSize="8">4b</text>
      <rect x="46" y="0" width="46" height="32" fill="#E6F0FF" stroke="#0F172A" />
      <text x="69" y="15" textAnchor="middle">HLEN</text>
      <text x="69" y="27" textAnchor="middle" fontSize="8">4b</text>
      <rect x="92" y="0" width="88" height="32" fill="#FFF" stroke="#0F172A" />
      <text x="136" y="15" textAnchor="middle">Service Type</text>
      <text x="136" y="27" textAnchor="middle" fontSize="8">8 bits</text>
      <rect x="180" y="0" width="180" height="32" fill="#CCFBF1" stroke="#0F172A" />
      <text x="270" y="15" textAnchor="middle">Total Length (16 bits)</text>
      <text x="270" y="27" textAnchor="middle" fontSize="8">Header + Data (≤ 65,535 B)</text>
      <rect x="0" y="32" width="180" height="32" fill="#FFF" stroke="#0F172A" />
      <text x="90" y="52" textAnchor="middle">Identification (16 bits)</text>
      <rect x="180" y="32" width="48" height="32" fill="#FEF3C7" stroke="#0F172A" />
      <text x="204" y="46" textAnchor="middle">Flags</text>
      <text x="204" y="58" textAnchor="middle" fontSize="8">0|D|M</text>
      <rect x="228" y="32" width="132" height="32" fill="#FEF3C7" stroke="#0F172A" />
      <text x="294" y="46" textAnchor="middle">Frag. Offset (13b)</text>
      <text x="294" y="58" textAnchor="middle" fontSize="8">Units of 8 bytes</text>
      <rect x="0" y="64" width="90" height="32" fill="#FFF" stroke="#0F172A" />
      <text x="45" y="84" textAnchor="middle">TTL (8 bits)</text>
      <rect x="90" y="64" width="90" height="32" fill="#E6F0FF" stroke="#0F172A" />
      <text x="135" y="78" textAnchor="middle">Protocol (8b)</text>
      <text x="135" y="90" textAnchor="middle" fontSize="7.5">1,2,6,17,89</text>
      <rect x="180" y="64" width="180" height="32" fill="#FFF" stroke="#0F172A" />
      <text x="270" y="84" textAnchor="middle">Header Checksum (16 bits)</text>
      <rect x="0" y="96" width="360" height="30" fill="#DCFCE7" stroke="#0F172A" />
      <text x="180" y="115" textAnchor="middle">Source IP Address (32 bits)</text>
      <rect x="0" y="126" width="360" height="30" fill="#DCFCE7" stroke="#0F172A" />
      <text x="180" y="145" textAnchor="middle">Destination IP Address (32 bits)</text>
      <rect x="0" y="156" width="360" height="36" fill="#F1F5F9" stroke="#0F172A" strokeDasharray="4 2" />
      <text x="180" y="172" textAnchor="middle">Options + Padding (0 to 40 bytes)</text>
      <text x="180" y="185" textAnchor="middle" fontSize="8" fill="#475569">NOP, EOO, Record Route, Strict/Loose Src Route, Timestamp</text>
    </g>
    <text x="206" y="264" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">
      Base = 20B (HLEN=5) · Max = 60B (HLEN=15)
    </text>

    <rect x="412" y="10" width="276" height="266" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="550" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#B45309">Fig 19.6 Fragmentation (4000B ÷ 1400B)</text>
    <rect x="426" y="54" width="248" height="30" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
    <text x="550" y="73" textAnchor="middle" fontSize="9.5" fontWeight="700">Original Payload: Bytes 0000 – 3999</text>
    {[
      { y: 102, txt: 'Frag 1: 0–1399 (M=1, Offset = 0/8 = 0)' },
      { y: 142, txt: 'Frag 2: 1400–2799 (M=1, Offset = 175)' },
      { y: 182, txt: 'Frag 3: 2800–3999 (M=0, Offset = 350)' },
    ].map((fr) => (
      <g key={fr.y}>
        <rect x="426" y={fr.y} width="248" height="28" rx="3" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.4" />
        <text x="550" y={fr.y + 18} textAnchor="middle" fontSize="9.2" fontFamily="monospace" fontWeight="700">{fr.txt}</text>
      </g>
    ))}
    <text x="550" y="236" textAnchor="middle" fontSize="9.2" fill="#334155">Fragmentation: Source or Any Router</text>
    <text x="550" y="254" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0052CC">Reassembly: Destination Host ONLY</text>
  </svg>
);

export const Fig19_8ICMPv4: React.FC = () => (
  <svg viewBox="0 0 600 148" className="w-full h-auto" role="img" aria-label="Figure 19.8 ICMPv4 General Message Format">
    <text x="300" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0D9488">
      Fig 19.8 ICMPv4 General Format (Encapsulated in IPv4 with Protocol = 1)
    </text>
    <g transform="translate(80, 32)" fontSize="10" fontWeight="700">
      <rect x="0" y="0" width="110" height="26" fill="#CCFBF1" stroke="#0F172A" />
      <text x="55" y="17" textAnchor="middle">Type (8 bits)</text>
      <rect x="110" y="0" width="110" height="26" fill="#CCFBF1" stroke="#0F172A" />
      <text x="165" y="17" textAnchor="middle">Code (8 bits)</text>
      <rect x="220" y="0" width="220" height="26" fill="#E6F0FF" stroke="#0F172A" />
      <text x="330" y="17" textAnchor="middle">Checksum (16 bits)</text>
      <rect x="0" y="26" width="440" height="26" fill="#FFF" stroke="#0F172A" />
      <text x="220" y="43" textAnchor="middle" fontSize="9.5">Rest of Header (Unused / Pointer) — or Identifier + Sequence No. (Query)</text>
      <rect x="0" y="52" width="440" height="26" fill="#F1F5F9" stroke="#0F172A" />
      <text x="220" y="69" textAnchor="middle" fontSize="9.5">Data Section (Original IP Header + first 8 bytes of payload / Timestamps)</text>
    </g>
    <text x="300" y="126" textAnchor="middle" fontSize="9.5" fill="#334155">
      Error Types: 3 (Dest Unreach), 4 (Source Quench), 5 (Redirect), 11 (Time Exceeded), 12 (Param Problem)
    </text>
    <text x="300" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0D9488">
      Query Pairs: Type 8/0 (Echo Req/Reply — Ping) · Type 13/14 (Timestamp Req/Reply)
    </text>
  </svg>
);

export const Fig19IPv4ICMP: React.FC = () => (
  <svg viewBox="0 0 700 295" className="w-full h-auto" role="img" aria-label="IPv4 20-60 byte header, fragmentation offsets, and ICMPv4 message format">
    {/* Left: IPv4 Header (Fig 19.2) */}
    <rect x="12" y="10" width="388" height="274" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="206" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">
      Fig 19.2 IPv4 Header (20–60 Bytes, 32 Bits Wide)
    </text>
    <text x="30" y="42" fontSize="8.5" fontFamily="monospace" fill="#475569">0</text>
    <text x="72" y="42" fontSize="8.5" fontFamily="monospace" fill="#475569">4</text>
    <text x="116" y="42" fontSize="8.5" fontFamily="monospace" fill="#475569">8</text>
    <text x="204" y="42" fontSize="8.5" fontFamily="monospace" fill="#475569">16</text>
    <text x="374" y="42" fontSize="8.5" fontFamily="monospace" fill="#475569">31</text>

    <g transform="translate(26, 48)" fontSize="9.2" fontWeight="600">
      {/* Row 1 */}
      <rect x="0" y="0" width="46" height="32" fill="#E6F0FF" stroke="#0F172A" />
      <text x="23" y="15" textAnchor="middle">VER</text>
      <text x="23" y="27" textAnchor="middle" fontSize="8">4b</text>
      <rect x="46" y="0" width="46" height="32" fill="#E6F0FF" stroke="#0F172A" />
      <text x="69" y="15" textAnchor="middle">HLEN</text>
      <text x="69" y="27" textAnchor="middle" fontSize="8">4b</text>
      <rect x="92" y="0" width="88" height="32" fill="#FFF" stroke="#0F172A" />
      <text x="136" y="15" textAnchor="middle">Service Type</text>
      <text x="136" y="27" textAnchor="middle" fontSize="8">8 bits</text>
      <rect x="180" y="0" width="180" height="32" fill="#CCFBF1" stroke="#0F172A" />
      <text x="270" y="15" textAnchor="middle">Total Length (16 bits)</text>
      <text x="270" y="27" textAnchor="middle" fontSize="8">Header + Data (≤ 65,535 B)</text>

      {/* Row 2 */}
      <rect x="0" y="32" width="180" height="32" fill="#FFF" stroke="#0F172A" />
      <text x="90" y="52" textAnchor="middle">Identification (16 bits)</text>
      <rect x="180" y="32" width="48" height="32" fill="#FEF3C7" stroke="#0F172A" />
      <text x="204" y="46" textAnchor="middle">Flags</text>
      <text x="204" y="58" textAnchor="middle" fontSize="8">0|D|M</text>
      <rect x="228" y="32" width="132" height="32" fill="#FEF3C7" stroke="#0F172A" />
      <text x="294" y="46" textAnchor="middle">Frag. Offset (13b)</text>
      <text x="294" y="58" textAnchor="middle" fontSize="8">Units of 8 bytes</text>

      {/* Row 3 */}
      <rect x="0" y="64" width="90" height="32" fill="#FFF" stroke="#0F172A" />
      <text x="45" y="84" textAnchor="middle">TTL (8 bits)</text>
      <rect x="90" y="64" width="90" height="32" fill="#E6F0FF" stroke="#0F172A" />
      <text x="135" y="78" textAnchor="middle">Protocol (8b)</text>
      <text x="135" y="90" textAnchor="middle" fontSize="7.5">1,2,6,17,89</text>
      <rect x="180" y="64" width="180" height="32" fill="#FFF" stroke="#0F172A" />
      <text x="270" y="84" textAnchor="middle">Header Checksum (16 bits)</text>

      {/* Row 4 & 5 */}
      <rect x="0" y="96" width="360" height="30" fill="#DCFCE7" stroke="#0F172A" />
      <text x="180" y="115" textAnchor="middle">Source IP Address (32 bits)</text>
      <rect x="0" y="126" width="360" height="30" fill="#DCFCE7" stroke="#0F172A" />
      <text x="180" y="145" textAnchor="middle">Destination IP Address (32 bits)</text>

      {/* Options */}
      <rect x="0" y="156" width="360" height="36" fill="#F1F5F9" stroke="#0F172A" strokeDasharray="4 2" />
      <text x="180" y="172" textAnchor="middle">Options + Padding (0 to 40 bytes)</text>
      <text x="180" y="185" textAnchor="middle" fontSize="8" fill="#475569">NOP, EOO, Record Route, Strict/Loose Src Route, Timestamp</text>
    </g>
    <text x="206" y="268" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">
      Base Header = 20 Bytes (HLEN = 5) · Max Header = 60 Bytes (HLEN = 15)
    </text>

    {/* Right Top: Fragmentation Example (Fig 19.6) */}
    <rect x="412" y="10" width="276" height="122" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="550" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B45309">Fig 19.6 Fragmentation (4000B ÷ 1400B)</text>
    <rect x="426" y="38" width="248" height="20" fill="#E6F0FF" stroke="#0052CC" />
    <text x="550" y="52" textAnchor="middle" fontSize="9" fontWeight="700">Original Payload: Bytes 0000 – 3999 (4000B)</text>
    {[
      { y: 66, txt: 'Frag 1: 0–1399 (M=1, Offset = 0/8 = 0)' },
      { y: 86, txt: 'Frag 2: 1400–2799 (M=1, Offset = 1400/8 = 175)' },
      { y: 106, txt: 'Frag 3: 2800–3999 (M=0, Offset = 2800/8 = 350)' },
    ].map((fr) => (
      <g key={fr.y}>
        <rect x="426" y={fr.y} width="248" height="16" fill="#FEF3C7" stroke="#B45309" />
        <text x="550" y={fr.y + 11.5} textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700">{fr.txt}</text>
      </g>
    ))}

    {/* Right Bottom: ICMPv4 Format (Fig 19.8) */}
    <rect x="412" y="142" width="276" height="142" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="550" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0D9488">Fig 19.8 ICMPv4 General Format</text>
    <g transform="translate(426, 170)" fontSize="9" fontWeight="700">
      <rect x="0" y="0" width="62" height="24" fill="#CCFBF1" stroke="#0F172A" />
      <text x="31" y="15" textAnchor="middle">Type (8b)</text>
      <rect x="62" y="0" width="62" height="24" fill="#CCFBF1" stroke="#0F172A" />
      <text x="93" y="15" textAnchor="middle">Code (8b)</text>
      <rect x="124" y="0" width="124" height="24" fill="#E6F0FF" stroke="#0F172A" />
      <text x="186" y="15" textAnchor="middle">Checksum (16b)</text>
      <rect x="0" y="24" width="248" height="24" fill="#FFF" stroke="#0F172A" />
      <text x="124" y="39" textAnchor="middle" fontSize="8.5">Rest of Header (or ID + Seq for Query)</text>
      <rect x="0" y="48" width="248" height="24" fill="#F1F5F9" stroke="#0F172A" />
      <text x="124" y="63" textAnchor="middle" fontSize="8.5">Data Section (Orig IP Hdr + 8B / Timestamp)</text>
    </g>
    <text x="550" y="262" textAnchor="middle" fontSize="8.4" fill="#334155">Error: 3(Dest), 4(Quench), 5(Redir), 11(TTL), 12(Param)</text>
    <text x="550" y="276" textAnchor="middle" fontSize="8.4" fill="#0D9488" fontWeight="700">Query: 8/0 (Echo/Ping), 13/14 (Timestamp)</text>
  </svg>
);

export const Fig19MobileIP: React.FC = () => (
  <svg viewBox="0 0 700 250" className="w-full h-auto" role="img" aria-label="Mobile IP Three Phases and Double Crossing Inefficiency">
    <defs>
      <marker id="arMob" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    {/* Left: 3 Phases Sequence (Fig 19.14) */}
    <rect x="12" y="10" width="388" height="230" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="206" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0052CC">
      Fig 19.14 Mobile IP: Three Phases
    </text>
    {[
      { x: 54, lbl: 'Home Agent' },
      { x: 162, lbl: 'Foreign Agent' },
      { x: 268, lbl: 'Mobile Host' },
      { x: 356, lbl: 'Remote Host' },
    ].map((c) => (
      <g key={c.lbl}>
        <text x={c.x} y="46" textAnchor="middle" fontSize="9" fontWeight="700">{c.lbl}</text>
        <line x1={c.x} y1="52" x2={c.x} y2="226" stroke="#64748B" strokeWidth="1.5" />
      </g>
    ))}

    {/* Phase 1 */}
    <line x1="268" y1="68" x2="166" y2="76" stroke="#0052CC" strokeWidth="1.5" markerEnd="url(#arMob)" />
    <text x="216" y="68" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#0052CC">1. Agent Solicitation</text>
    <line x1="162" y1="86" x2="264" y2="94" stroke="#0052CC" strokeWidth="1.5" markerEnd="url(#arMob)" />
    <text x="216" y="87" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#0052CC">2. Agent Adv (Care-of)</text>

    {/* Phase 2 */}
    <line x1="268" y1="114" x2="166" y2="122" stroke="#0D9488" strokeWidth="1.5" markerEnd="url(#arMob)" />
    <line x1="162" y1="124" x2="58" y2="132" stroke="#0D9488" strokeWidth="1.5" markerEnd="url(#arMob)" />
    <text x="160" y="116" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0D9488">Phase 2: Registration Request (MH→FA→HA)</text>

    <line x1="54" y1="144" x2="158" y2="152" stroke="#0D9488" strokeWidth="1.5" markerEnd="url(#arMob)" />
    <line x1="162" y1="154" x2="264" y2="162" stroke="#0D9488" strokeWidth="1.5" markerEnd="url(#arMob)" />
    <text x="160" y="148" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0D9488">Registration Reply (HA→FA→MH)</text>

    {/* Phase 3 */}
    <line x1="356" y1="184" x2="58" y2="184" stroke="#B45309" strokeWidth="1.8" markerEnd="url(#arMob)" />
    <text x="206" y="180" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#B45309">Phase 3: Remote → Home Agent (Home IP)</text>
    <line x1="54" y1="202" x2="158" y2="202" stroke="#DC2626" strokeWidth="2.2" markerEnd="url(#arMob)" />
    <text x="106" y="198" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#DC2626">Tunnel (CoA)</text>
    <line x1="162" y1="206" x2="264" y2="206" stroke="#0F172A" strokeWidth="1.6" markerEnd="url(#arMob)" />
    <line x1="268" y1="220" x2="352" y2="220" stroke="#059669" strokeWidth="1.6" markerEnd="url(#arMob)" />
    <text x="312" y="216" textAnchor="middle" fontSize="8" fontWeight="700" fill="#059669">Direct Reply</text>

    {/* Right: Double Crossing (Fig 19.19) */}
    <rect x="412" y="10" width="276" height="230" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="550" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#DC2626">
      Fig 19.19 Double Crossing (2X) Inefficiency
    </text>
    <rect x="424" y="96" width="66" height="44" rx="4" fill="#E6F0FF" stroke="#0052CC" />
    <text x="457" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700">Home</text>
    <text x="457" y="128" textAnchor="middle" fontSize="9">Agent</text>

    <ellipse cx="536" cy="118" rx="34" ry="22" fill="#FFF" stroke="#64748B" />
    <text x="536" y="121" textAnchor="middle" fontSize="9" fontWeight="600">Internet</text>

    <rect x="586" y="70" width="90" height="106" rx="6" fill="#FEF3C7" stroke="#B45309" strokeDasharray="3 2" />
    <text x="631" y="85" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#92400E">Foreign Network</text>
    <rect x="598" y="94" width="66" height="22" rx="3" fill="#FFF" stroke="#0F172A" />
    <text x="631" y="108" textAnchor="middle" fontSize="8.5" fontWeight="700">Remote Host</text>
    <rect x="598" y="144" width="66" height="22" rx="3" fill="#CCFBF1" stroke="#0D9488" />
    <text x="631" y="158" textAnchor="middle" fontSize="8.5" fontWeight="700">Mobile Host</text>

    {/* Crossing twice arrows */}
    <path d="M598,100 Q528,50 458,94" fill="none" stroke="#DC2626" strokeWidth="1.8" markerEnd="url(#arMob)" />
    <text x="528" y="64" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#DC2626">1. Crosses Internet to HA</text>
    <path d="M458,142 Q528,196 598,158" fill="none" stroke="#DC2626" strokeWidth="1.8" markerEnd="url(#arMob)" />
    <text x="528" y="188" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#DC2626">2. Tunnels BACK across Internet!</text>

    <text x="550" y="218" textAnchor="middle" fontSize="8.8" fill="#334155">Triangle Routing: Remote (3rd net) → HA → FA → MH</text>
    <text x="550" y="232" textAnchor="middle" fontSize="8.5" fill="#059669" fontWeight="600">(MH → Remote goes direct in both cases)</text>
  </svg>
);

export const Fig22_6IPv6Header: React.FC = () => (
  <svg viewBox="0 0 700 190" className="w-full h-auto" role="img" aria-label="Figures 22.6 and 22.7 IPv6 Base Header and Extension Header Chain">
    <rect x="12" y="10" width="388" height="172" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="206" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">
      Fig 22.6 IPv6 Base Header (Fixed 40 Bytes)
    </text>
    <g transform="translate(26, 38)" fontSize="9.2" fontWeight="600">
      <rect x="0" y="0" width="46" height="28" fill="#E6F0FF" stroke="#0F172A" />
      <text x="23" y="18" textAnchor="middle">Ver(4)</text>
      <rect x="46" y="0" width="84" height="28" fill="#CCFBF1" stroke="#0F172A" />
      <text x="88" y="18" textAnchor="middle">Traffic Class(8)</text>
      <rect x="130" y="0" width="230" height="28" fill="#FEF3C7" stroke="#0F172A" />
      <text x="245" y="18" textAnchor="middle">Flow Label (20 bits)</text>
      <rect x="0" y="28" width="180" height="28" fill="#FFF" stroke="#0F172A" />
      <text x="90" y="46" textAnchor="middle">Payload Length (16 bits)</text>
      <rect x="180" y="28" width="90" height="28" fill="#E6F0FF" stroke="#0F172A" />
      <text x="225" y="46" textAnchor="middle">Next Hdr(8)</text>
      <rect x="270" y="28" width="90" height="28" fill="#FFF" stroke="#0F172A" />
      <text x="315" y="46" textAnchor="middle">Hop Limit(8)</text>
      <rect x="0" y="56" width="360" height="38" fill="#DCFCE7" stroke="#0F172A" />
      <text x="180" y="79" textAnchor="middle">Source Address (128 bits = 16 bytes)</text>
      <rect x="0" y="94" width="360" height="38" fill="#DCFCE7" stroke="#0F172A" />
      <text x="180" y="117" textAnchor="middle">Destination Address (128 bits = 16 bytes)</text>
    </g>

    <rect x="412" y="10" width="276" height="172" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="550" y="29" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0D9488">
      Figs 22.7 &amp; 22.8 Extension Header Chain
    </text>
    <rect x="426" y="44" width="248" height="28" rx="3" fill="#E6F0FF" stroke="#0052CC" />
    <text x="550" y="62" textAnchor="middle" fontSize="9.5" fontWeight="700">Base Hdr (Next=43) → Src Routing Ext</text>
    <rect x="426" y="82" width="248" height="28" rx="3" fill="#FEF3C7" stroke="#B45309" />
    <text x="550" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700">Ext Hdr (Next=06) → TCP Payload</text>
    <text x="550" y="132" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0F172A">6 Extension Header Types:</text>
    <text x="550" y="149" textAnchor="middle" fontSize="9" fill="#334155">Hop-by-Hop · Destination · Source Routing</text>
    <text x="550" y="165" textAnchor="middle" fontSize="9" fill="#334155">Fragmentation · Authentication (AH) · ESP</text>
  </svg>
);

export const Fig22_10ICMPv6: React.FC = () => (
  <svg viewBox="0 0 680 138" className="w-full h-auto" role="img" aria-label="Figure 22.10 Categories of ICMPv6 Messages">
    <text x="340" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0D9488">
      Fig 22.10 ICMPv6 Combines ICMPv4 + ARP + IGMP into Four Message Categories
    </text>
    <rect x="240" y="30" width="200" height="24" rx="4" fill="#0F172A" />
    <text x="340" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFF">ICMPv6 Messages</text>
    {[
      { x: 14, w: 162, t: '1. Error-Reporting', s1: 'Dest Unreach, Packet-Too-Big', s2: 'Time Exceeded (3), Param Prob', bg: '#FEE2E2', st: '#DC2626' },
      { x: 186, w: 138, t: '2. Informational', s1: 'Echo Request &', s2: 'Echo Reply (Ping6)', bg: '#E6F0FF', st: '#0052CC' },
      { x: 334, w: 172, t: '3. Neighbor Discovery', s1: 'ND & IND (Replaces ARP)', s2: 'RS/RA, NS/NA, Redirect', bg: '#CCFBF1', st: '#0D9488' },
      { x: 516, w: 150, t: '4. Group Membership', s1: 'MLD Protocol', s2: '(Replaces IGMP)', bg: '#FEF3C7', st: '#B45309' },
    ].map((c) => (
      <g key={c.t}>
        <line x1="340" y1="54" x2={c.x + c.w / 2} y2="70" stroke="#64748B" strokeWidth="1.4" />
        <rect x={c.x} y="70" width={c.w} height="56" rx="4" fill={c.bg} stroke={c.st} strokeWidth="1.5" />
        <text x={c.x + c.w / 2} y="88" textAnchor="middle" fontSize="10" fontWeight="700">{c.t}</text>
        <text x={c.x + c.w / 2} y="103" textAnchor="middle" fontSize="8.4" fill="#334155">{c.s1}</text>
        <text x={c.x + c.w / 2} y="116" textAnchor="middle" fontSize="8.4" fill="#334155">{c.s2}</text>
      </g>
    ))}
  </svg>
);

export const Fig22_12Transition: React.FC = () => (
  <svg viewBox="0 0 700 112" className="w-full h-auto" role="img" aria-label="Figures 22.12 and 22.13 IPv4 to IPv6 Transition Strategies">
    <text x="350" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">
      Figs 22.12 &amp; 22.13 IPv4 → IPv6 Transition: Tunneling (Proto=41) &amp; Header Translation
    </text>
    <rect x="16" y="30" width="326" height="72" rx="5" fill="#FFF" stroke="#0052CC" strokeWidth="1.5" />
    <text x="179" y="47" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0052CC">Tunneling (IPv6 → IPv4 Region → IPv6)</text>
    <rect x="28" y="58" width="64" height="28" fill="#CCFBF1" stroke="#0D9488" />
    <text x="60" y="76" textAnchor="middle" fontSize="9" fontWeight="700">IPv6 | Data</text>
    <rect x="108" y="56" width="142" height="32" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
    <text x="179" y="76" textAnchor="middle" fontSize="9" fontWeight="700">IPv4(41) | IPv6 | Data</text>
    <rect x="266" y="58" width="64" height="28" fill="#CCFBF1" stroke="#0D9488" />
    <text x="298" y="76" textAnchor="middle" fontSize="9" fontWeight="700">IPv6 | Data</text>

    <rect x="358" y="30" width="326" height="72" rx="5" fill="#FFF" stroke="#0D9488" strokeWidth="1.5" />
    <text x="521" y="47" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0D9488">Header Translation (IPv6 Host → IPv4 Host)</text>
    <rect x="374" y="58" width="84" height="28" fill="#CCFBF1" stroke="#0D9488" />
    <text x="416" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700">IPv6 | Data</text>
    <rect x="478" y="56" width="86" height="32" rx="4" fill="#0F172A" />
    <text x="521" y="76" textAnchor="middle" fontSize="9" fontWeight="700" fill="#2DD4BF">Translator</text>
    <rect x="584" y="58" width="84" height="28" fill="#FEF3C7" stroke="#B45309" />
    <text x="626" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700">IPv4 | Data</text>
  </svg>
);

export const Fig22IPv6Suite: React.FC = () => (
  <svg viewBox="0 0 700 305" className="w-full h-auto" role="img" aria-label="IPv6 40-Byte Base Header, Extension Headers, and IPv4 to IPv6 Transition Strategies">
    {/* Top Left: IPv6 40-Byte Base Header (Fig 22.6) */}
    <rect x="12" y="10" width="388" height="176" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="206" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">
      Fig 22.6 IPv6 Base Header (Fixed 40 Bytes)
    </text>
    <g transform="translate(26, 38)" fontSize="9.2" fontWeight="600">
      <rect x="0" y="0" width="46" height="28" fill="#E6F0FF" stroke="#0F172A" />
      <text x="23" y="18" textAnchor="middle">Ver(4)</text>
      <rect x="46" y="0" width="84" height="28" fill="#CCFBF1" stroke="#0F172A" />
      <text x="88" y="18" textAnchor="middle">Traffic Class(8)</text>
      <rect x="130" y="0" width="230" height="28" fill="#FEF3C7" stroke="#0F172A" />
      <text x="245" y="18" textAnchor="middle">Flow Label (20 bits)</text>

      <rect x="0" y="28" width="180" height="28" fill="#FFF" stroke="#0F172A" />
      <text x="90" y="46" textAnchor="middle">Payload Length (16 bits)</text>
      <rect x="180" y="28" width="90" height="28" fill="#E6F0FF" stroke="#0F172A" />
      <text x="225" y="46" textAnchor="middle">Next Hdr(8)</text>
      <rect x="270" y="28" width="90" height="28" fill="#FFF" stroke="#0F172A" />
      <text x="315" y="46" textAnchor="middle">Hop Limit(8)</text>

      <rect x="0" y="56" width="360" height="38" fill="#DCFCE7" stroke="#0F172A" />
      <text x="180" y="79" textAnchor="middle">Source Address (128 bits = 16 bytes)</text>
      <rect x="0" y="94" width="360" height="38" fill="#DCFCE7" stroke="#0F172A" />
      <text x="180" y="117" textAnchor="middle">Destination Address (128 bits = 16 bytes)</text>
    </g>

    {/* Top Right: Extension Header Chaining & ICMPv6 (Figs 22.7, 22.8, 22.10) */}
    <rect x="412" y="10" width="276" height="176" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="550" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0D9488">
      Figs 22.7 &amp; 22.10 Ext Headers &amp; ICMPv6
    </text>
    <rect x="426" y="38" width="248" height="22" fill="#E6F0FF" stroke="#0052CC" />
    <text x="550" y="53" textAnchor="middle" fontSize="9" fontWeight="700">Base Hdr (Next=43) → Source Routing Ext Hdr</text>
    <rect x="426" y="64" width="248" height="22" fill="#FEF3C7" stroke="#B45309" />
    <text x="550" y="79" textAnchor="middle" fontSize="9" fontWeight="700">Ext Hdr (Next=06) → TCP Upper Layer Payload</text>
    <text x="550" y="102" textAnchor="middle" fontSize="8.8" fill="#475569">6 Ext Headers: Hop-by-Hop · Dest · Src Rtg · Frag · AH · ESP</text>

    <rect x="426" y="114" width="248" height="62" rx="4" fill="#FFF" stroke="#0D9488" />
    <text x="550" y="130" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0D9488">ICMPv6 = ICMPv4 + ARP + IGMP</text>
    <text x="550" y="146" textAnchor="middle" fontSize="8.6">1. Error (Dest Unreach, Packet-Too-Big, Time Exc, Param)</text>
    <text x="550" y="160" textAnchor="middle" fontSize="8.6">2. Info (Echo) · 3. Neighbor Disc (ND/IND) · 4. MLD</text>

    {/* Bottom: Transition Strategies (Figs 22.12 & 22.13) */}
    <rect x="12" y="196" width="676" height="100" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="350" y="213" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
      Figs 22.12 &amp; 22.13 IPv4 → IPv6 Transition: 1. Dual Stack · 2. Tunneling (Proto=41) · 3. Header Translation
    </text>

    {/* Tunneling */}
    <rect x="24" y="224" width="320" height="62" rx="4" fill="#FFF" stroke="#0052CC" />
    <text x="184" y="238" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0052CC">Tunneling (IPv6 → IPv4 Region → IPv6)</text>
    <rect x="36" y="246" width="64" height="24" fill="#CCFBF1" stroke="#0D9488" />
    <text x="68" y="261" textAnchor="middle" fontSize="8.5" fontWeight="700">IPv6 | Data</text>
    <rect x="114" y="244" width="140" height="28" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
    <text x="184" y="261" textAnchor="middle" fontSize="8.5" fontWeight="700">IPv4(41) | IPv6 | Data</text>
    <rect x="268" y="246" width="64" height="24" fill="#CCFBF1" stroke="#0D9488" />
    <text x="300" y="261" textAnchor="middle" fontSize="8.5" fontWeight="700">IPv6 | Data</text>

    {/* Header Translation */}
    <rect x="356" y="224" width="320" height="62" rx="4" fill="#FFF" stroke="#0D9488" />
    <text x="516" y="238" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0D9488">Header Translation (IPv6 Host → IPv4 Host)</text>
    <rect x="372" y="246" width="84" height="24" fill="#CCFBF1" stroke="#0D9488" />
    <text x="414" y="261" textAnchor="middle" fontSize="8.8" fontWeight="700">IPv6 | Data</text>
    <rect x="476" y="244" width="80" height="28" rx="4" fill="#0F172A" />
    <text x="516" y="261" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#2DD4BF">Translator</text>
    <rect x="576" y="246" width="84" height="24" fill="#FEF3C7" stroke="#B45309" />
    <text x="618" y="261" textAnchor="middle" fontSize="8.8" fontWeight="700">IPv4 | Data</text>
  </svg>
);
