import React from 'react';

export const Fig9_5LinkAddressing: React.FC = () => (
  <svg viewBox="0 0 700 100" className="w-full h-auto" role="img" aria-label="Figure 9.5 Hop-to-Hop Link Addressing">
    <text x="350" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
      Fig 9.5 Hop-to-Hop Link Addresses Change (L1→L2, L4→L5, L7→L8) While IP Stays (N1, N8)
    </text>
    {[
      { x: 24, lbl: 'Alice', sub: 'N1 / L1', w: 72 },
      { x: 222, lbl: 'Router R1', sub: 'L2 | L4', w: 78 },
      { x: 422, lbl: 'Router R2', sub: 'L5 | L7', w: 78 },
      { x: 604, lbl: 'Bob', sub: 'N8 / L8', w: 72 },
    ].map((n) => (
      <g key={n.lbl}>
        <rect x={n.x} y="38" width={n.w} height="42" rx="4" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.6" />
        <text x={n.x + n.w / 2} y="55" textAnchor="middle" fontSize="10.5" fontWeight="700">{n.lbl}</text>
        <text x={n.x + n.w / 2} y="71" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#475569">{n.sub}</text>
      </g>
    ))}
    {[
      { x: 98, w: 122, txt: 'L2|L1 | N1|N8 | Data' },
      { x: 302, w: 118, txt: 'L5|L4 | N1|N8 | Data' },
      { x: 502, w: 100, txt: 'L8|L7 | N1|N8' },
    ].map((f, i) => (
      <g key={i}>
        <rect x={f.x + 3} y="47" width={f.w - 6} height="24" rx="3" fill="#FEF3C7" stroke="#B45309" />
        <text x={f.x + f.w / 2} y="62" textAnchor="middle" fontSize="8.8" fontFamily="monospace" fontWeight="700" fill="#92400E">{f.txt}</text>
      </g>
    ))}
  </svg>
);

export const Fig9_7ARPOperation: React.FC = () => (
  <svg viewBox="0 0 700 185" className="w-full h-auto" role="img" aria-label="Figures 9.7 and 9.8 ARP Operation and Packet Format">
    <defs>
      <marker id="arM4A" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0052CC" />
      </marker>
    </defs>
    <rect x="12" y="10" width="318" height="168" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="171" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">Fig 9.7 ARP Operation</text>
    <rect x="26" y="46" width="66" height="30" rx="3" fill="#FFF" stroke="#0F172A" />
    <text x="59" y="65" textAnchor="middle" fontSize="10" fontWeight="700">Host A (N1)</text>
    <rect x="244" y="46" width="72" height="30" rx="3" fill="#CCFBF1" stroke="#0D9488" />
    <text x="280" y="65" textAnchor="middle" fontSize="10" fontWeight="700">Host B (N2)</text>
    <line x1="92" y1="55" x2="240" y2="55" stroke="#B45309" strokeWidth="2" markerEnd="url(#arM4A)" />
    <text x="168" y="50" textAnchor="middle" fontSize="9" fontWeight="700" fill="#B45309">1. ARP Request (Broadcast FF:FF...)</text>
    <line x1="244" y1="70" x2="96" y2="70" stroke="#0D9488" strokeWidth="2" markerEnd="url(#arM4A)" />
    <text x="168" y="84" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0D9488">2. ARP Reply (Unicast: MAC = L2)</text>
    <text x="171" y="118" textAnchor="middle" fontSize="9.5" fill="#334155">Other hosts (C, D) receive Broadcast Request</text>
    <text x="171" y="133" textAnchor="middle" fontSize="9.5" fill="#334155">and silently discard because IP ≠ N2.</text>
    <text x="171" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0052CC">Caching cuts 180 discards down to 18!</text>

    <rect x="342" y="10" width="346" height="168" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="515" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Fig 9.8 ARP Packet Format (32 bits wide)</text>
    <g transform="translate(358, 36)" fontSize="9.2" fontWeight="600">
      <rect x="0" y="0" width="156" height="22" fill="#E6F0FF" stroke="#0F172A" />
      <text x="78" y="15" textAnchor="middle">Hardware Type (16b: Eth=1)</text>
      <rect x="156" y="0" width="158" height="22" fill="#E6F0FF" stroke="#0F172A" />
      <text x="235" y="15" textAnchor="middle">Protocol Type (16b: 0x0800)</text>
      <rect x="0" y="22" width="78" height="22" fill="#FFF" stroke="#0F172A" />
      <text x="39" y="37" textAnchor="middle">HLen (8b)</text>
      <rect x="78" y="22" width="78" height="22" fill="#FFF" stroke="#0F172A" />
      <text x="117" y="37" textAnchor="middle">PLen (8b)</text>
      <rect x="156" y="22" width="158" height="22" fill="#FEF3C7" stroke="#0F172A" />
      <text x="235" y="37" textAnchor="middle">Operation (Req=1, Reply=2)</text>
      <rect x="0" y="44" width="314" height="22" fill="#FFF" stroke="#0F172A" />
      <text x="157" y="59" textAnchor="middle">Source Hardware Address (MAC)</text>
      <rect x="0" y="66" width="314" height="22" fill="#FFF" stroke="#0F172A" />
      <text x="157" y="81" textAnchor="middle">Source Protocol Address (IPv4)</text>
      <rect x="0" y="88" width="314" height="22" fill="#CCFBF1" stroke="#0F172A" />
      <text x="157" y="103" textAnchor="middle">Destination Hardware Address (Empty in Request)</text>
      <rect x="0" y="110" width="314" height="22" fill="#FFF" stroke="#0F172A" />
      <text x="157" y="125" textAnchor="middle">Destination Protocol Address (IPv4)</text>
    </g>
  </svg>
);

export const Fig9ARPPacket: React.FC = () => (
  <svg viewBox="0 0 700 280" className="w-full h-auto" role="img" aria-label="Hop-to-hop addressing, ARP request/reply, and ARP packet format">
    <defs>
      <marker id="arM4" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0052CC" />
      </marker>
    </defs>
    {/* Top: Fig 9.5 Hop-to-Hop IP vs MAC */}
    <rect x="12" y="10" width="676" height="82" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="350" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">
      Fig 9.5 Hop-to-Hop Link Addresses Change (L1→L2, L4→L5, L7→L8) While IP Stays (N1, N8)
    </text>
    {[
      { x: 26, lbl: 'Alice', sub: 'N1 / L1', w: 68 },
      { x: 222, lbl: 'Router R1', sub: 'L2 | L4', w: 76 },
      { x: 422, lbl: 'Router R2', sub: 'L5 | L7', w: 76 },
      { x: 604, lbl: 'Bob', sub: 'N8 / L8', w: 68 },
    ].map((n) => (
      <g key={n.lbl}>
        <rect x={n.x} y="42" width={n.w} height="36" rx="4" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
        <text x={n.x + n.w / 2} y="57" textAnchor="middle" fontSize="10" fontWeight="700">{n.lbl}</text>
        <text x={n.x + n.w / 2} y="71" textAnchor="middle" fontSize="8.8" fontFamily="monospace" fill="#475569">{n.sub}</text>
      </g>
    ))}
    {[
      { x: 96, w: 124, txt: 'L2|L1 | N1|N8 | Data' },
      { x: 300, w: 120, txt: 'L5|L4 | N1|N8 | Data' },
      { x: 500, w: 102, txt: 'L8|L7 | N1|N8' },
    ].map((f, i) => (
      <g key={i}>
        <rect x={f.x + 4} y="48" width={f.w - 8} height="22" rx="3" fill="#FEF3C7" stroke="#B45309" />
        <text x={f.x + f.w / 2} y="62" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#92400E">{f.txt}</text>
      </g>
    ))}

    {/* Bottom Left: ARP Broadcast Request & Unicast Reply (Fig 9.7) */}
    <rect x="12" y="102" width="318" height="168" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="171" y="120" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0052CC">Fig 9.7 ARP Operation</text>
    <rect x="26" y="138" width="66" height="30" rx="3" fill="#FFF" stroke="#0F172A" />
    <text x="59" y="157" textAnchor="middle" fontSize="10" fontWeight="700">Host A (N1)</text>
    <rect x="244" y="138" width="72" height="30" rx="3" fill="#CCFBF1" stroke="#0D9488" />
    <text x="280" y="157" textAnchor="middle" fontSize="10" fontWeight="700">Host B (N2)</text>
    <line x1="92" y1="147" x2="240" y2="147" stroke="#B45309" strokeWidth="2" markerEnd="url(#arM4)" />
    <text x="168" y="142" textAnchor="middle" fontSize="9" fontWeight="700" fill="#B45309">1. ARP Request (Broadcast FF:FF...)</text>
    <line x1="244" y1="162" x2="96" y2="162" stroke="#0D9488" strokeWidth="2" markerEnd="url(#arM4)" />
    <text x="168" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0D9488">2. ARP Reply (Unicast: MAC = L2)</text>
    <text x="171" y="210" textAnchor="middle" fontSize="9.5" fill="#334155">Other hosts (C, D) receive Broadcast Request</text>
    <text x="171" y="225" textAnchor="middle" fontSize="9.5" fill="#334155">and silently discard because IP ≠ N2.</text>
    <text x="171" y="248" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0052CC">Caching cuts 180 discards down to 18!</text>

    {/* Bottom Right: ARP Packet Format (Fig 9.8) */}
    <rect x="342" y="102" width="346" height="168" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="515" y="119" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Fig 9.8 ARP Packet Format (32 bits wide)</text>
    <g transform="translate(358, 128)" fontSize="9.2" fontWeight="600">
      <rect x="0" y="0" width="156" height="22" fill="#E6F0FF" stroke="#0F172A" />
      <text x="78" y="15" textAnchor="middle">Hardware Type (16b: Eth=1)</text>
      <rect x="156" y="0" width="158" height="22" fill="#E6F0FF" stroke="#0F172A" />
      <text x="235" y="15" textAnchor="middle">Protocol Type (16b: 0x0800)</text>

      <rect x="0" y="22" width="78" height="22" fill="#FFF" stroke="#0F172A" />
      <text x="39" y="37" textAnchor="middle">HLen (8b)</text>
      <rect x="78" y="22" width="78" height="22" fill="#FFF" stroke="#0F172A" />
      <text x="117" y="37" textAnchor="middle">PLen (8b)</text>
      <rect x="156" y="22" width="158" height="22" fill="#FEF3C7" stroke="#0F172A" />
      <text x="235" y="37" textAnchor="middle">Operation (Req=1, Reply=2)</text>

      <rect x="0" y="44" width="314" height="22" fill="#FFF" stroke="#0F172A" />
      <text x="157" y="59" textAnchor="middle">Source Hardware Address (MAC)</text>
      <rect x="0" y="66" width="314" height="22" fill="#FFF" stroke="#0F172A" />
      <text x="157" y="81" textAnchor="middle">Source Protocol Address (IPv4)</text>
      <rect x="0" y="88" width="314" height="22" fill="#CCFBF1" stroke="#0F172A" />
      <text x="157" y="103" textAnchor="middle">Destination Hardware Address (Empty in Request)</text>
      <rect x="0" y="110" width="314" height="22" fill="#FFF" stroke="#0F172A" />
      <text x="157" y="125" textAnchor="middle">Destination Protocol Address (IPv4)</text>
    </g>
  </svg>
);

export const Fig11StuffingOnly: React.FC = () => (
  <svg viewBox="0 0 700 112" className="w-full h-auto" role="img" aria-label="Figures 11.2 and 11.4 Byte and Bit Stuffing">
    <rect x="12" y="10" width="334" height="94" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="179" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0052CC">Fig 11.2 Byte Stuffing (ESC before Flag/ESC)</text>
    <text x="24" y="49" fontSize="9.5" fontWeight="600">Data:</text>
    <rect x="64" y="36" width="60" height="20" fill="#FFF" stroke="#0F172A" />
    <text x="94" y="50" textAnchor="middle" fontSize="9">... Flag ...</text>
    <rect x="124" y="36" width="60" height="20" fill="#FFF" stroke="#0F172A" />
    <text x="154" y="50" textAnchor="middle" fontSize="9">... ESC ...</text>
    <text x="24" y="84" fontSize="9.5" fontWeight="700" fill="#0D9488">Sent:</text>
    {['Flag', 'Hdr', 'ESC', 'Flag', 'ESC', 'ESC', 'Trl', 'Flag'].map((b, i) => (
      <g key={i}>
        <rect x={64 + i * 34} y="68" width="34" height="22" fill={b === 'ESC' && (i === 2 || i === 4) ? '#FEF3C7' : b === 'Flag' && (i === 0 || i === 7) ? '#0F172A' : '#E6F0FF'} stroke="#0F172A" />
        <text x={81 + i * 34} y="83" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={b === 'Flag' && (i === 0 || i === 7) ? '#FFF' : '#0F172A'}>{b}</text>
      </g>
    ))}

    <rect x="358" y="10" width="330" height="94" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="523" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0D9488">Fig 11.4 Bit Stuffing (Stuff 0 after every 011111)</text>
    <text x="370" y="52" fontSize="9.5" fontWeight="600">Input Data:</text>
    <text x="444" y="52" fontSize="10" fontFamily="monospace" fontWeight="700">0001111111001111101000</text>
    <text x="370" y="76" fontSize="9.5" fontWeight="700" fill="#B45309">Stuffed:</text>
    <text x="444" y="76" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#0052CC">
      00011111<tspan fill="#DC2626" textDecoration="underline">0</tspan>110011111<tspan fill="#DC2626" textDecoration="underline">0</tspan>01000
    </text>
    <text x="523" y="95" textAnchor="middle" fontSize="9" fill="#475569">Flag = 01111110 · Receiver strips stuffed 0 after 011111</text>
  </svg>
);

export const Fig11StopAndWaitOnly: React.FC = () => (
  <svg viewBox="0 0 700 198" className="w-full h-auto" role="img" aria-label="Figures 11.11 and 11.13 Stop-and-Wait FSM and Sequence Flow">
    <defs>
      <marker id="arSW" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    <rect x="12" y="10" width="356" height="178" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="190" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Fig 11.11 Stop-and-Wait Sender FSM</text>
    <rect x="36" y="88" width="76" height="34" rx="17" fill="#E6F0FF" stroke="#0052CC" strokeWidth="2" />
    <text x="74" y="109" textAnchor="middle" fontSize="11" fontWeight="700">Ready</text>
    <rect x="240" y="88" width="84" height="34" rx="17" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
    <text x="282" y="109" textAnchor="middle" fontSize="11" fontWeight="700">Blocking</text>
    <path d="M104,90 Q176,40 248,90" fill="none" stroke="#0052CC" strokeWidth="1.8" markerEnd="url(#arSW)" />
    <text x="176" y="50" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#0052CC">Packet from NL / Make frame, Save,</text>
    <text x="176" y="62" textAnchor="middle" fontSize="8.8" fill="#0052CC">Send frame, Start timer</text>
    <path d="M248,120 Q176,170 104,120" fill="none" stroke="#0D9488" strokeWidth="1.8" markerEnd="url(#arSW)" />
    <text x="176" y="162" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#0D9488">Error-free ACK arrived /</text>
    <text x="176" y="174" textAnchor="middle" fontSize="8.8" fill="#0D9488">Stop timer, Discard saved copy</text>
    <path d="M324,96 C358,74 358,136 324,114" fill="none" stroke="#DC2626" strokeWidth="1.6" markerEnd="url(#arSW)" />
    <text x="304" y="76" fontSize="8.2" fontWeight="700" fill="#DC2626">Timeout: Resend</text>
    <text x="304" y="140" fontSize="8.2" fill="#475569">Corrupt ACK: Drop</text>

    <rect x="380" y="10" width="308" height="178" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="534" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Fig 11.13 Stop-and-Wait Sequence Flow</text>
    <text x="436" y="44" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0052CC">Sender</text>
    <text x="632" y="44" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0D9488">Receiver</text>
    <line x1="436" y1="50" x2="436" y2="180" stroke="#0052CC" strokeWidth="2" />
    <line x1="632" y1="50" x2="632" y2="180" stroke="#0D9488" strokeWidth="2" />
    <line x1="436" y1="60" x2="628" y2="74" stroke="#0052CC" strokeWidth="1.6" markerEnd="url(#arSW)" />
    <text x="534" y="63" textAnchor="middle" fontSize="9" fontWeight="700">Frame 0</text>
    <line x1="632" y1="80" x2="440" y2="94" stroke="#0D9488" strokeWidth="1.6" markerEnd="url(#arSW)" />
    <text x="534" y="87" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0D9488">ACK 1</text>
    <line x1="436" y1="104" x2="546" y2="114" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="4 2" />
    <text x="556" y="118" fontSize="9" fontWeight="700" fill="#DC2626">✕ Frame 1 Lost</text>
    <text x="406" y="134" fontSize="8.5" fontWeight="700" fill="#B45309">Timeout</text>
    <line x1="436" y1="138" x2="628" y2="152" stroke="#B45309" strokeWidth="1.6" markerEnd="url(#arSW)" />
    <text x="534" y="142" textAnchor="middle" fontSize="9" fontWeight="700" fill="#B45309">Frame 1 (Resent)</text>
    <line x1="632" y1="158" x2="440" y2="172" stroke="#0D9488" strokeWidth="1.6" markerEnd="url(#arSW)" />
    <text x="534" y="170" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0D9488">ACK 0</text>
  </svg>
);

export const Fig11StuffingFSM: React.FC = () => (
  <svg viewBox="0 0 700 305" className="w-full h-auto" role="img" aria-label="Byte and Bit stuffing plus Stop-and-Wait FSM and Flow diagram">
    <defs>
      <marker id="arS4" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    {/* Top Left: Byte Stuffing */}
    <rect x="12" y="10" width="334" height="94" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="179" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0052CC">Fig 11.2 Byte Stuffing (ESC inserted before Flag/ESC)</text>
    <text x="24" y="49" fontSize="9.5" fontWeight="600">Data:</text>
    <rect x="64" y="36" width="60" height="20" fill="#FFF" stroke="#0F172A" />
    <text x="94" y="50" textAnchor="middle" fontSize="9">... Flag ...</text>
    <rect x="124" y="36" width="60" height="20" fill="#FFF" stroke="#0F172A" />
    <text x="154" y="50" textAnchor="middle" fontSize="9">... ESC ...</text>
    <text x="24" y="84" fontSize="9.5" fontWeight="700" fill="#0D9488">Sent:</text>
    {['Flag', 'Hdr', 'ESC', 'Flag', 'ESC', 'ESC', 'Trl', 'Flag'].map((b, i) => (
      <g key={i}>
        <rect x={64 + i * 34} y="68" width="34" height="22" fill={b === 'ESC' && (i === 2 || i === 4) ? '#FEF3C7' : b === 'Flag' && (i === 0 || i === 7) ? '#0F172A' : '#E6F0FF'} stroke="#0F172A" />
        <text x={81 + i * 34} y="83" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={b === 'Flag' && (i === 0 || i === 7) ? '#FFF' : '#0F172A'}>{b}</text>
      </g>
    ))}

    {/* Top Right: Bit Stuffing */}
    <rect x="358" y="10" width="330" height="94" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="523" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0D9488">Fig 11.4 Bit Stuffing (Stuff 0 after every 011111)</text>
    <text x="370" y="52" fontSize="9.5" fontWeight="600">Input Data:</text>
    <text x="444" y="52" fontSize="10" fontFamily="monospace" fontWeight="700">0001111111001111101000</text>
    <text x="370" y="76" fontSize="9.5" fontWeight="700" fill="#B45309">Stuffed:</text>
    <text x="444" y="76" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#0052CC">
      00011111<tspan fill="#DC2626" textDecoration="underline">0</tspan>110011111<tspan fill="#DC2626" textDecoration="underline">0</tspan>01000
    </text>
    <text x="523" y="95" textAnchor="middle" fontSize="9" fill="#475569">Flag = 01111110 · Receiver strips stuffed 0 after 011111</text>

    {/* Bottom Left: Stop-and-Wait FSM (Fig 11.11) */}
    <rect x="12" y="114" width="356" height="180" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="190" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Fig 11.11 Stop-and-Wait Sender FSM</text>
    <rect x="36" y="192" width="76" height="34" rx="17" fill="#E6F0FF" stroke="#0052CC" strokeWidth="2" />
    <text x="74" y="213" textAnchor="middle" fontSize="11" fontWeight="700">Ready</text>
    <rect x="240" y="192" width="84" height="34" rx="17" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
    <text x="282" y="213" textAnchor="middle" fontSize="11" fontWeight="700">Blocking</text>

    <path d="M104,194 Q176,144 248,194" fill="none" stroke="#0052CC" strokeWidth="1.8" markerEnd="url(#arS4)" />
    <text x="176" y="154" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#0052CC">Packet from NL / Make frame, Save,</text>
    <text x="176" y="166" textAnchor="middle" fontSize="8.8" fill="#0052CC">Send frame, Start timer</text>

    <path d="M248,224 Q176,274 104,224" fill="none" stroke="#0D9488" strokeWidth="1.8" markerEnd="url(#arS4)" />
    <text x="176" y="266" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#0D9488">Error-free ACK arrived /</text>
    <text x="176" y="278" textAnchor="middle" fontSize="8.8" fill="#0D9488">Stop timer, Discard saved copy</text>

    <path d="M324,200 C358,178 358,240 324,218" fill="none" stroke="#DC2626" strokeWidth="1.6" markerEnd="url(#arS4)" />
    <text x="304" y="180" fontSize="8.2" fontWeight="700" fill="#DC2626">Timeout: Resend</text>
    <text x="304" y="244" fontSize="8.2" fill="#475569">Corrupt ACK: Drop</text>

    {/* Bottom Right: Stop-and-Wait Numbered Flow (Fig 11.13) */}
    <rect x="380" y="114" width="308" height="180" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="534" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Fig 11.13 Stop-and-Wait Sequence Flow</text>
    <text x="436" y="148" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0052CC">Sender</text>
    <text x="632" y="148" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0D9488">Receiver</text>
    <line x1="436" y1="154" x2="436" y2="284" stroke="#0052CC" strokeWidth="2" />
    <line x1="632" y1="154" x2="632" y2="284" stroke="#0D9488" strokeWidth="2" />

    <line x1="436" y1="164" x2="628" y2="178" stroke="#0052CC" strokeWidth="1.6" markerEnd="url(#arS4)" />
    <text x="534" y="167" textAnchor="middle" fontSize="9" fontWeight="700">Frame 0</text>
    <line x1="632" y1="184" x2="440" y2="198" stroke="#0D9488" strokeWidth="1.6" markerEnd="url(#arS4)" />
    <text x="534" y="191" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0D9488">ACK 1</text>

    <line x1="436" y1="208" x2="546" y2="218" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="4 2" />
    <text x="556" y="222" fontSize="9" fontWeight="700" fill="#DC2626">✕ Frame 1 Lost</text>

    <text x="406" y="238" fontSize="8.5" fontWeight="700" fill="#B45309">Timeout</text>
    <line x1="436" y1="242" x2="628" y2="256" stroke="#B45309" strokeWidth="1.6" markerEnd="url(#arS4)" />
    <text x="534" y="246" textAnchor="middle" fontSize="9" fontWeight="700" fill="#B45309">Frame 1 (Resent)</text>
    <line x1="632" y1="262" x2="440" y2="276" stroke="#0D9488" strokeWidth="1.6" markerEnd="url(#arS4)" />
    <text x="534" y="274" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0D9488">ACK 0</text>
  </svg>
);

export const Fig11_20PPP: React.FC = () => (
  <svg viewBox="0 0 700 265" className="w-full h-auto" role="img" aria-label="PPP Frame Format and Transition Phases">
    <defs>
      <marker id="arPP" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    {/* Top: Fig 11.20 PPP Frame Format */}
    <rect x="12" y="10" width="676" height="86" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="350" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">
      Fig 11.20 Point-to-Point Protocol (PPP) Frame Format (Byte-Oriented, ESC = 01111101)
    </text>
    {[
      { x: 26, w: 72, t: 'Flag', b: '01111110', sz: '1 byte', bg: '#0F172A', fg: '#FFF' },
      { x: 98, w: 84, t: 'Address', b: '11111111', sz: '1 byte', bg: '#E6F0FF', fg: '#0F172A' },
      { x: 182, w: 84, t: 'Control', b: '00000011', sz: '1 byte', bg: '#E6F0FF', fg: '#0F172A' },
      { x: 266, w: 88, t: 'Protocol', b: 'IP/LCP/NCP', sz: '1–2 bytes', bg: '#CCFBF1', fg: '#0F172A' },
      { x: 354, w: 158, t: 'Payload (Data)', b: 'Default ≤ 1500B', sz: 'Variable', bg: '#FFFFFF', fg: '#0F172A' },
      { x: 512, w: 90, t: 'FCS (CRC)', b: 'Error check', sz: '2–4 bytes', bg: '#FEF3C7', fg: '#0F172A' },
      { x: 602, w: 72, t: 'Flag', b: '01111110', sz: '1 byte', bg: '#0F172A', fg: '#FFF' },
    ].map((f, i) => (
      <g key={i}>
        <rect x={f.x} y="38" width={f.w} height="34" fill={f.bg} stroke="#0F172A" strokeWidth="1.4" />
        <text x={f.x + f.w / 2} y="53" textAnchor="middle" fontSize="10" fontWeight="700" fill={f.fg}>{f.t}</text>
        <text x={f.x + f.w / 2} y="66" textAnchor="middle" fontSize="8.2" fontFamily="monospace" fill={f.fg === '#FFF' ? '#93C5FD' : '#475569'}>{f.b}</text>
        <text x={f.x + f.w / 2} y="86" textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569">{f.sz}</text>
      </g>
    ))}

    {/* Bottom: Fig 11.21 Transition Phases */}
    <rect x="12" y="106" width="676" height="150" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="350" y="124" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">
      Fig 11.21 PPP Six Transition Phases State Diagram
    </text>

    {[
      { x: 242, y: 138, w: 96, h: 26, lbl: 'Dead', bg: '#1E293B', fg: '#FFF' },
      { x: 432, y: 138, w: 96, h: 26, lbl: 'Establish', bg: '#E6F0FF', fg: '#0F172A' },
      { x: 562, y: 174, w: 108, h: 26, lbl: 'Authenticate', bg: '#FEF3C7', fg: '#0F172A' },
      { x: 432, y: 214, w: 96, h: 26, lbl: 'Network', bg: '#CCFBF1', fg: '#0F172A' },
      { x: 216, y: 214, w: 148, h: 28, lbl: 'Open (Data Transfer)', bg: '#0052CC', fg: '#FFF' },
      { x: 46, y: 174, w: 102, h: 26, lbl: 'Terminate', bg: '#FEE2E2', fg: '#991B1B' },
    ].map((st) => (
      <g key={st.lbl}>
        <rect x={st.x} y={st.y} width={st.w} height={st.h} rx="13" fill={st.bg} stroke="#0F172A" strokeWidth="1.5" />
        <text x={st.x + st.w / 2} y={st.y + 17} textAnchor="middle" fontSize="10" fontWeight="700" fill={st.fg}>{st.lbl}</text>
      </g>
    ))}

    {/* State arrows */}
    <line x1="338" y1="151" x2="430" y2="151" stroke="#0F172A" strokeWidth="1.6" markerEnd="url(#arPP)" />
    <text x="384" y="145" textAnchor="middle" fontSize="8.5" fill="#0052CC" fontWeight="600">Carrier detected</text>

    <path d="M528,151 L616,151 L616,172" fill="none" stroke="#0F172A" strokeWidth="1.5" markerEnd="url(#arPP)" />
    <text x="580" y="145" fontSize="8" fill="#475569">Auth needed</text>

    <line x1="480" y1="164" x2="480" y2="212" stroke="#0F172A" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#arPP)" />
    <text x="475" y="191" textAnchor="end" fontSize="8" fill="#475569">No auth</text>

    <path d="M616,200 L616,227 L530,227" fill="none" stroke="#0D9488" strokeWidth="1.5" markerEnd="url(#arPP)" />
    <text x="614" y="244" textAnchor="end" fontSize="8" fill="#0D9488" fontWeight="600">Auth OK</text>

    <line x1="562" y1="187" x2="150" y2="187" stroke="#DC2626" strokeWidth="1.3" strokeDasharray="4 2" markerEnd="url(#arPP)" />
    <text x="348" y="182" textAnchor="middle" fontSize="8.5" fill="#DC2626">Auth Failed</text>

    <line x1="432" y1="227" x2="366" y2="227" stroke="#0F172A" strokeWidth="1.6" markerEnd="url(#arPP)" />
    <text x="398" y="246" textAnchor="middle" fontSize="8" fill="#475569">NCP OK</text>

    <path d="M216,227 L97,227 L97,202" fill="none" stroke="#0F172A" strokeWidth="1.6" markerEnd="url(#arPP)" />
    <text x="154" y="244" textAnchor="middle" fontSize="8.2" fill="#475569">Done / Close</text>

    <path d="M97,174 L97,151 L240,151" fill="none" stroke="#0F172A" strokeWidth="1.6" markerEnd="url(#arPP)" />
    <text x="166" y="145" textAnchor="middle" fontSize="8.5" fill="#991B1B">Carrier dropped</text>
  </svg>
);

export const Fig12_13CSMACD: React.FC = () => (
  <svg viewBox="0 0 560 285" className="w-full h-auto" role="img" aria-label="Figure 12.13 CSMA/CD Procedure Flowchart">
    <defs>
      <marker id="arCD" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    <text x="280" y="22" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0052CC">
      Fig 12.13 CSMA/CD Procedure Flowchart (Wired LAN — Min Frame 512 bits / 64 B)
    </text>
    <rect x="218" y="34" width="124" height="24" rx="12" fill="#0F172A" />
    <text x="280" y="50" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFF">Start (Attempts K = 0)</text>
    <line x1="280" y1="58" x2="280" y2="74" stroke="#0F172A" strokeWidth="1.6" markerEnd="url(#arCD)" />

    <rect x="176" y="76" width="208" height="26" rx="4" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
    <text x="280" y="93" textAnchor="middle" fontSize="10.5" fontWeight="700">Apply Persistence (1 / Non / p-persistent)</text>
    <line x1="280" y1="102" x2="280" y2="116" stroke="#0F172A" strokeWidth="1.6" markerEnd="url(#arCD)" />

    <rect x="176" y="118" width="208" height="26" rx="4" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.5" />
    <text x="280" y="135" textAnchor="middle" fontSize="10.5" fontWeight="700">Transmit &amp; Monitor Continuously</text>
    <line x1="280" y1="144" x2="280" y2="158" stroke="#0F172A" strokeWidth="1.6" markerEnd="url(#arCD)" />

    <polygon points="280,158 352,182 280,206 208,182" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.7" />
    <text x="280" y="186" textAnchor="middle" fontSize="10.5" fontWeight="700">Collision?</text>

    <line x1="352" y1="182" x2="418" y2="182" stroke="#059669" strokeWidth="1.8" markerEnd="url(#arCD)" />
    <text x="382" y="175" fontSize="9.5" fontWeight="700" fill="#059669">No</text>
    <rect x="420" y="168" width="90" height="28" rx="14" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.6" />
    <text x="465" y="186" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803D">Success</text>

    <line x1="280" y1="206" x2="280" y2="222" stroke="#DC2626" strokeWidth="1.8" markerEnd="url(#arCD)" />
    <text x="292" y="218" fontSize="9.5" fontWeight="700" fill="#DC2626">Yes (2× Abnormal Energy)</text>
    <rect x="168" y="224" width="224" height="26" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
    <text x="280" y="241" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">Abort + Send Jamming Signal; K = K + 1</text>

    <rect x="40" y="258" width="480" height="22" rx="4" fill="#F8FAFC" stroke="#64748B" />
    <text x="280" y="273" textAnchor="middle" fontSize="9.5" fontWeight="700">
      If K ≥ 15 → Abort · Else pick random R ∈ [0, 2ᴷ−1], Wait Backoff T_B = R·T_fr → Retry Persistence
    </text>
  </svg>
);

export const Fig12_17CSMACA: React.FC = () => (
  <svg viewBox="0 0 600 265" className="w-full h-auto" role="img" aria-label="Figure 12.17 CSMA/CA Frame Exchange and NAV">
    <text x="300" y="20" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0D9488">
      Fig 12.17 CSMA/CA Frame Exchange (DIFS / RTS / SIFS / CTS / DATA / ACK) &amp; NAV
    </text>
    {[{ x: 120, lbl: 'Source (A)' }, { x: 268, lbl: 'Destination (B)' }, { x: 400, lbl: 'Other / Hidden (C)' }, { x: 516, lbl: 'Other (D)' }].map((col) => (
      <g key={col.lbl}>
        <text x={col.x} y="40" textAnchor="middle" fontSize="10.5" fontWeight="700">{col.lbl}</text>
        <line x1={col.x} y1="46" x2={col.x} y2="246" stroke="#64748B" strokeWidth="1.8" />
      </g>
    ))}
    <rect x="74" y="52" width="40" height="22" fill="#FEF3C7" stroke="#B45309" />
    <text x="94" y="67" textAnchor="middle" fontSize="9.5" fontWeight="700">DIFS</text>

    <polygon points="120,76 268,86 268,98 120,88" fill="#0F172A" />
    <text x="194" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFF">RTS (Duration)</text>

    <text x="286" y="108" fontSize="9" fontWeight="700" fill="#B45309">SIFS</text>
    <polygon points="268,112 120,122 120,134 268,124" fill="#0052CC" />
    <text x="194" y="126" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFF">CTS</text>
    <polygon points="268,112 516,124 516,134 268,124" fill="#0D9488" opacity="0.88" />
    <text x="396" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">CTS reaches hidden C &amp; D (sets NAV)</text>

    <rect x="386" y="136" width="144" height="86" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
    <text x="458" y="176" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400E">NAV Timer</text>
    <text x="458" y="193" textAnchor="middle" fontSize="9.5" fill="#92400E">(Virtual Carrier Sense — Defer)</text>

    <text x="98" y="146" fontSize="9" fontWeight="700" fill="#B45309">SIFS</text>
    <rect x="120" y="150" width="148" height="54" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.8" />
    <text x="194" y="182" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">DATA FRAME</text>

    <text x="286" y="216" fontSize="9" fontWeight="700" fill="#B45309">SIFS</text>
    <polygon points="268,220 120,230 120,242 268,232" fill="#059669" />
    <text x="194" y="234" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFF">ACK</text>
    <text x="300" y="260" textAnchor="middle" fontSize="9.5" fill="#475569">Hidden Station C misses A&apos;s RTS, but hears B&apos;s CTS and defers via NAV</text>
  </svg>
);

export const Fig12MacFlows: React.FC = () => (
  <svg viewBox="0 0 700 295" className="w-full h-auto" role="img" aria-label="CSMA/CD Flowchart and CSMA/CA RTS CTS NAV Timeline">
    <defs>
      <marker id="arMc" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    {/* Left: CSMA/CD Flowchart (Fig 12.13) */}
    <rect x="12" y="10" width="326" height="275" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="175" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0052CC">Fig 12.13 CSMA/CD Procedure</text>

    <rect x="130" y="38" width="90" height="22" rx="11" fill="#0F172A" />
    <text x="175" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">Start (K = 0)</text>
    <line x1="175" y1="60" x2="175" y2="74" stroke="#0F172A" strokeWidth="1.5" markerEnd="url(#arMc)" />

    <rect x="94" y="76" width="162" height="24" rx="3" fill="#E6F0FF" stroke="#0052CC" />
    <text x="175" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700">Apply Persistence (1 / Non / p)</text>
    <line x1="175" y1="100" x2="175" y2="114" stroke="#0F172A" strokeWidth="1.5" markerEnd="url(#arMc)" />

    <rect x="94" y="116" width="162" height="24" rx="3" fill="#CCFBF1" stroke="#0D9488" />
    <text x="175" y="132" textAnchor="middle" fontSize="9.5" fontWeight="700">Transmit &amp; Monitor Continuously</text>
    <line x1="175" y1="140" x2="175" y2="156" stroke="#0F172A" strokeWidth="1.5" markerEnd="url(#arMc)" />

    <polygon points="175,156 232,178 175,200 118,178" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
    <text x="175" y="181" textAnchor="middle" fontSize="9" fontWeight="700">Collision?</text>

    {/* No -> Success */}
    <line x1="232" y1="178" x2="276" y2="178" stroke="#059669" strokeWidth="1.6" markerEnd="url(#arMc)" />
    <text x="252" y="172" fontSize="8.5" fontWeight="700" fill="#059669">No</text>
    <rect x="278" y="166" width="52" height="24" rx="12" fill="#DCFCE7" stroke="#15803D" />
    <text x="304" y="182" textAnchor="middle" fontSize="9" fontWeight="700" fill="#15803D">Success</text>

    {/* Yes -> Jamming -> K=K+1 -> K<15? -> Wait T_B */}
    <line x1="175" y1="200" x2="175" y2="216" stroke="#DC2626" strokeWidth="1.6" markerEnd="url(#arMc)" />
    <text x="184" y="211" fontSize="8.5" fontWeight="700" fill="#DC2626">Yes</text>
    <rect x="96" y="218" width="158" height="24" rx="3" fill="#FEE2E2" stroke="#DC2626" />
    <text x="175" y="234" textAnchor="middle" fontSize="9" fontWeight="700" fill="#991B1B">Send Jamming Signal; K = K + 1</text>

    <line x1="175" y1="242" x2="175" y2="256" stroke="#0F172A" strokeWidth="1.5" markerEnd="url(#arMc)" />
    <rect x="24" y="258" width="302" height="20" rx="3" fill="#FFF" stroke="#64748B" />
    <text x="175" y="272" textAnchor="middle" fontSize="8.8" fontWeight="700">
      If K ≥ 15 → Abort · Else pick R ∈ [0, 2ᴷ−1], Wait T_B = R·T_fr → Retry
    </text>

    {/* Right: CSMA/CA RTS/CTS/NAV Timeline (Fig 12.17) */}
    <rect x="352" y="10" width="336" height="275" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="520" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0D9488">
      Fig 12.17 CSMA/CA Frame Exchange &amp; NAV
    </text>
    {[
      { x: 400, lbl: 'Source (A)' },
      { x: 500, lbl: 'Dest (B)' },
      { x: 586, lbl: 'Other (C)' },
      { x: 652, lbl: 'Other (D)' },
    ].map((col) => (
      <g key={col.lbl}>
        <text x={col.x} y="46" textAnchor="middle" fontSize="9.5" fontWeight="700">{col.lbl}</text>
        <line x1={col.x} y1="52" x2={col.x} y2="270" stroke="#64748B" strokeWidth="1.6" />
      </g>
    ))}

    {/* DIFS */}
    <rect x="364" y="58" width="32" height="22" fill="#FEF3C7" stroke="#B45309" />
    <text x="380" y="72" textAnchor="middle" fontSize="8.5" fontWeight="700">DIFS</text>

    {/* RTS */}
    <polygon points="400,82 500,92 500,104 400,94" fill="#0F172A" />
    <text x="450" y="96" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFF">RTS</text>

    {/* SIFS + CTS (reaches both A and hidden C, D!) */}
    <text x="515" y="114" fontSize="8.5" fontWeight="700" fill="#B45309">SIFS</text>
    <polygon points="500,118 400,128 400,140 500,130" fill="#0052CC" />
    <text x="450" y="132" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFF">CTS</text>
    <polygon points="500,118 652,130 652,140 500,130" fill="#0D9488" opacity="0.85" />
    <text x="580" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#FFF">CTS (sets NAV)</text>

    {/* NAV block on C & D */}
    <rect x="576" y="142" width="84" height="92" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" opacity="0.9" />
    <text x="618" y="186" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400E">NAV</text>
    <text x="618" y="200" textAnchor="middle" fontSize="8.5" fill="#92400E">(Defer timer)</text>

    {/* SIFS + Data */}
    <text x="382" y="152" fontSize="8.5" fontWeight="700" fill="#B45309">SIFS</text>
    <rect x="400" y="156" width="100" height="58" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.6" />
    <text x="450" y="189" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0052CC">DATA</text>

    {/* SIFS + ACK */}
    <text x="515" y="226" fontSize="8.5" fontWeight="700" fill="#B45309">SIFS</text>
    <polygon points="500,232 400,242 400,254 500,244" fill="#059669" />
    <text x="450" y="246" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFF">ACK</text>
    <text x="520" y="276" textAnchor="middle" fontSize="8.8" fill="#475569">Solves Hidden-Station Problem (C hears B&apos;s CTS)</text>
  </svg>
);

export const Fig12Controlled: React.FC = () => (
  <svg viewBox="0 0 700 220" className="w-full h-auto" role="img" aria-label="Reservation, Polling, and 4 Token Passing Logical Ring Topologies">
    {/* 1. Reservation */}
    <rect x="12" y="10" width="214" height="200" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="119" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0052CC">1. Reservation (Fig 12.18)</text>
    <text x="119" y="45" textAnchor="middle" fontSize="9" fill="#475569">5-minislot reservation frame → Data</text>
    {[0, 1, 1, 0, 1].map((bit, i) => (
      <g key={i}>
        <rect x={26 + i * 24} y="58" width="24" height="24" fill={bit ? '#FEF3C7' : '#FFF'} stroke="#0F172A" />
        <text x={38 + i * 24} y="74" textAnchor="middle" fontSize="10" fontWeight="700">{bit}</text>
      </g>
    ))}
    <text x="184" y="74" textAnchor="middle" fontSize="9" fontWeight="600">Res. Frame</text>
    <rect x="26" y="100" width="54" height="30" rx="3" fill="#E6F0FF" stroke="#0052CC" />
    <text x="53" y="119" textAnchor="middle" fontSize="9.5" fontWeight="700">Data S1</text>
    <rect x="86" y="100" width="54" height="30" rx="3" fill="#CCFBF1" stroke="#0D9488" />
    <text x="113" y="119" textAnchor="middle" fontSize="9.5" fontWeight="700">Data S3</text>
    <rect x="146" y="100" width="54" height="30" rx="3" fill="#FEF3C7" stroke="#B45309" />
    <text x="173" y="119" textAnchor="middle" fontSize="9.5" fontWeight="700">Data S4</text>
    <text x="119" y="160" textAnchor="middle" fontSize="9.5" fill="#334155">Only stations with bit=1</text>
    <text x="119" y="175" textAnchor="middle" fontSize="9.5" fill="#334155">transmit in this interval.</text>

    {/* 2. Polling */}
    <rect x="238" y="10" width="210" height="200" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="343" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0D9488">2. Polling: Select &amp; Poll (Fig 12.19)</text>
    <rect x="252" y="42" width="182" height="72" rx="4" fill="#FFF" stroke="#CBD5E1" />
    <text x="343" y="57" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0052CC">Select (Primary → Secondary)</text>
    <text x="343" y="75" textAnchor="middle" fontSize="9" fontFamily="monospace">Primary — SEL → Secondary B</text>
    <text x="343" y="90" textAnchor="middle" fontSize="9" fontFamily="monospace">Primary ← ACK — Secondary B</text>
    <text x="343" y="105" textAnchor="middle" fontSize="9" fontFamily="monospace">Primary — Data → B ← ACK</text>

    <rect x="252" y="122" width="182" height="76" rx="4" fill="#FFF" stroke="#CBD5E1" />
    <text x="343" y="137" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0D9488">Poll (Primary solicits Secondary)</text>
    <text x="343" y="155" textAnchor="middle" fontSize="9" fontFamily="monospace">Primary — Poll → A ← NAK</text>
    <text x="343" y="170" textAnchor="middle" fontSize="9" fontFamily="monospace">Primary — Poll → B ← Data</text>
    <text x="343" y="185" textAnchor="middle" fontSize="9" fontFamily="monospace">Primary — ACK → Secondary B</text>

    {/* 3. Token Passing 4 Topologies (Fig 12.20) */}
    <rect x="460" y="10" width="228" height="200" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="574" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B45309">3. Token Logical Rings (Fig 12.20)</text>
    {[
      { x: 472, y: 40, t: 'a. Physical Ring', sub: '1 link fail → all stop' },
      { x: 580, y: 40, t: 'b. Dual Ring', sub: 'FDDI/CDDI backup' },
      { x: 472, y: 124, t: 'c. Bus Ring', sub: 'Token Bus (802.4)' },
      { x: 580, y: 124, t: 'd. Star Ring', sub: 'Hub bypasses faults' },
    ].map((r, idx) => (
      <g key={r.t}>
        <rect x={r.x} y={r.y} width="96" height="74" rx="4" fill="#FFF" stroke="#CBD5E1" />
        {idx === 0 && <circle cx={r.x + 48} cy={r.y + 30} r="17" fill="none" stroke="#0052CC" strokeWidth="2" />}
        {idx === 1 && (
          <>
            <circle cx={r.x + 48} cy={r.y + 30} r="19" fill="none" stroke="#0052CC" strokeWidth="2" />
            <circle cx={r.x + 48} cy={r.y + 30} r="12" fill="none" stroke="#B45309" strokeWidth="1.5" strokeDasharray="3 2" />
          </>
        )}
        {idx === 2 && (
          <>
            <line x1={r.x + 14} y1={r.y + 30} x2={r.x + 82} y2={r.y + 30} stroke="#0F172A" strokeWidth="2.4" />
            <circle cx={r.x + 26} cy={r.y + 18} r="4" fill="#0052CC" />
            <circle cx={r.x + 70} cy={r.y + 18} r="4" fill="#0052CC" />
            <circle cx={r.x + 48} cy={r.y + 42} r="4" fill="#0052CC" />
          </>
        )}
        {idx === 3 && (
          <>
            <rect x={r.x + 36} y={r.y + 20} width="24" height="20" rx="3" fill="#FEF3C7" stroke="#B45309" />
            <line x1={r.x + 20} y1={r.y + 16} x2={r.x + 36} y2={r.y + 26} stroke="#0D9488" strokeWidth="1.6" />
            <line x1={r.x + 76} y1={r.y + 16} x2={r.x + 60} y2={r.y + 26} stroke="#0D9488" strokeWidth="1.6" />
            <line x1={r.x + 20} y1={r.y + 44} x2={r.x + 36} y2={r.y + 34} stroke="#0D9488" strokeWidth="1.6" />
            <line x1={r.x + 76} y1={r.y + 44} x2={r.x + 60} y2={r.y + 34} stroke="#0D9488" strokeWidth="1.6" />
          </>
        )}
        <text x={r.x + 48} y={r.y + 60} textAnchor="middle" fontSize="8.8" fontWeight="700">{r.t}</text>
        <text x={r.x + 48} y={r.y + 70} textAnchor="middle" fontSize="7.6" fill="#475569">{r.sub}</text>
      </g>
    ))}
  </svg>
);

export const Fig18_23CIDRSubnets: React.FC = () => (
  <svg viewBox="0 0 700 90" className="w-full h-auto" role="img" aria-label="Figure 18.23 VLSM CIDR Subnetting of 14.24.74.0/24">
    <text x="350" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0052CC">
      Fig 18.23 VLSM CIDR Subnetting of 14.24.74.0/24 (256 Addresses — Largest First)
    </text>
    <rect x="20" y="32" width="330" height="28" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.6" />
    <text x="185" y="50" textAnchor="middle" fontSize="10" fontWeight="700">Subnet 1: 14.24.74.0/25 (128 addrs: .0–.127)</text>
    <rect x="350" y="32" width="164" height="28" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.6" />
    <text x="432" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700">.128/26 (64: .128–.191)</text>
    <rect x="514" y="32" width="68" height="28" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
    <text x="548" y="50" textAnchor="middle" fontSize="9" fontWeight="700">.192/28</text>
    <rect x="582" y="32" width="98" height="28" fill="#E2E8F0" stroke="#475569" strokeWidth="1.6" />
    <text x="631" y="50" textAnchor="middle" fontSize="9" fontWeight="600">48 Unused</text>
    <text x="350" y="78" textAnchor="middle" fontSize="9.5" fill="#475569">Every subnet size is a power of 2 (2ᵏ) and its starting address is divisible by 2ᵏ</text>
  </svg>
);

export const Fig18_27DHCP: React.FC = () => (
  <svg viewBox="0 0 600 205" className="w-full h-auto" role="img" aria-label="Figure 18.27 DHCP DORA Exchange and Client State Machine">
    <defs>
      <marker id="arDH" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    <text x="300" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0D9488">
      Fig 18.27 DHCP Four-Step DORA Exchange (UDP Ports 68 ↔ 67) &amp; 6-State Client FSM
    </text>
    <text x="115" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0052CC">DHCP Client (UDP Port 68)</text>
    <text x="485" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0D9488">DHCP Server (UDP Port 67)</text>
    <line x1="115" y1="44" x2="115" y2="148" stroke="#0052CC" strokeWidth="2.2" />
    <line x1="485" y1="44" x2="485" y2="148" stroke="#0D9488" strokeWidth="2.2" />

    <line x1="115" y1="56" x2="480" y2="66" stroke="#0052CC" strokeWidth="1.7" markerEnd="url(#arDH)" />
    <text x="300" y="57" textAnchor="middle" fontSize="9.5" fontWeight="700">1. DHCPDISCOVER (Src 0.0.0.0 → Broadcast 255.255.255.255)</text>

    <line x1="485" y1="80" x2="120" y2="90" stroke="#0D9488" strokeWidth="1.7" markerEnd="url(#arDH)" />
    <text x="300" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0D9488">2. DHCPOFFER (Broadcast + Offered IP + Lease Time)</text>

    <line x1="115" y1="104" x2="480" y2="114" stroke="#0052CC" strokeWidth="1.7" markerEnd="url(#arDH)" />
    <text x="300" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700">3. DHCPREQUEST (Broadcast chosen server offer)</text>

    <line x1="485" y1="128" x2="120" y2="138" stroke="#0D9488" strokeWidth="1.7" markerEnd="url(#arDH)" />
    <text x="300" y="130" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0D9488">4. DHCPACK (Lease Confirmed · Magic Cookie 99.130.83.99)</text>

    <rect x="28" y="156" width="544" height="40" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="300" y="173" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
      Client FSM: INIT → SELECTING → REQUESTING → BOUND (Active IP Use)
    </text>
    <text x="300" y="189" textAnchor="middle" fontSize="9.5" fill="#B45309">
      50% Lease → RENEWING (ACK→BOUND) · 75% Lease → REBINDING (ACK→BOUND, Expired→INIT)
    </text>
  </svg>
);

export const Fig18_31NAT: React.FC = () => (
  <svg viewBox="0 0 600 198" className="w-full h-auto" role="img" aria-label="Figure 18.31 NAT Address Translation and 5-Column PAT Table">
    <defs>
      <marker id="arNT" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    <text x="300" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B45309">
      Fig 18.31 NAT Router Address Translation &amp; Table 18.1 Five-Column PAT Table
    </text>
    <rect x="30" y="34" width="152" height="46" rx="4" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
    <text x="106" y="53" textAnchor="middle" fontSize="10" fontWeight="700">Private Host</text>
    <text x="106" y="70" textAnchor="middle" fontSize="9.5" fontFamily="monospace">172.18.3.1:1400</text>

    <rect x="234" y="34" width="132" height="46" rx="4" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.8" />
    <text x="300" y="53" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400E">NAT Router</text>
    <text x="300" y="70" textAnchor="middle" fontSize="9.5" fontFamily="monospace">Global 200.24.5.8</text>

    <rect x="418" y="34" width="152" height="46" rx="4" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.5" />
    <text x="494" y="53" textAnchor="middle" fontSize="10" fontWeight="700">External Server</text>
    <text x="494" y="70" textAnchor="middle" fontSize="9.5" fontFamily="monospace">25.8.3.2:80</text>

    <line x1="182" y1="48" x2="232" y2="48" stroke="#0052CC" strokeWidth="1.8" markerEnd="url(#arNT)" />
    <line x1="366" y1="48" x2="416" y2="48" stroke="#B45309" strokeWidth="1.8" markerEnd="url(#arNT)" />
    <line x1="418" y1="68" x2="368" y2="68" stroke="#0D9488" strokeWidth="1.8" markerEnd="url(#arNT)" />
    <line x1="234" y1="68" x2="184" y2="68" stroke="#0D9488" strokeWidth="1.8" markerEnd="url(#arNT)" />

    <text x="300" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">
      Table 18.1 Five-Column Translation Table (Many-to-Many via IP + Port)
    </text>
    <g transform="translate(50, 110)" fontSize="9.5" fontFamily="monospace">
      <rect x="0" y="0" width="500" height="22" fill="#0F172A" />
      <text x="70" y="15" textAnchor="middle" fill="#FFF" fontWeight="700">Private IP</text>
      <text x="175" y="15" textAnchor="middle" fill="#FFF" fontWeight="700">Priv Port</text>
      <text x="275" y="15" textAnchor="middle" fill="#FFF" fontWeight="700">External IP</text>
      <text x="375" y="15" textAnchor="middle" fill="#FFF" fontWeight="700">Ext Port</text>
      <text x="455" y="15" textAnchor="middle" fill="#FFF" fontWeight="700">Protocol</text>

      <rect x="0" y="22" width="500" height="22" fill="#FFF" stroke="#CBD5E1" />
      <text x="70" y="37" textAnchor="middle">172.18.3.1</text>
      <text x="175" y="37" textAnchor="middle">1400</text>
      <text x="275" y="37" textAnchor="middle">25.8.3.2</text>
      <text x="375" y="37" textAnchor="middle">80</text>
      <text x="455" y="37" textAnchor="middle">TCP</text>

      <rect x="0" y="44" width="500" height="22" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="70" y="59" textAnchor="middle">172.18.3.2</text>
      <text x="175" y="59" textAnchor="middle">1401</text>
      <text x="275" y="59" textAnchor="middle">25.8.3.2</text>
      <text x="375" y="59" textAnchor="middle">80</text>
      <text x="455" y="59" textAnchor="middle">TCP</text>
    </g>
    <text x="300" y="191" textAnchor="middle" fontSize="9" fill="#475569">
      Outgoing: replace Src IP with Global IP · Incoming: lookup table &amp; restore Private Dst IP
    </text>
  </svg>
);

export const Fig18CidrDhcpNat: React.FC = () => (
  <svg viewBox="0 0 700 300" className="w-full h-auto" role="img" aria-label="CIDR Subnetting Ex 18.5, DHCP DORA & FSM, and NAT Translation">
    <defs>
      <marker id="arN4" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    {/* Top: CIDR Ex 18.5 (Fig 18.23) */}
    <rect x="12" y="10" width="676" height="74" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="350" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0052CC">
      Fig 18.23 VLSM CIDR Subnetting of 14.24.74.0/24 (256 Addresses)
    </text>
    <rect x="30" y="38" width="320" height="24" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
    <text x="190" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700">Subnet 1: 14.24.74.0/25 (128 addrs: .0–.127)</text>
    <rect x="350" y="38" width="160" height="24" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.5" />
    <text x="430" y="54" textAnchor="middle" fontSize="9" fontWeight="700">.128/26 (64)</text>
    <rect x="510" y="38" width="60" height="24" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
    <text x="540" y="54" textAnchor="middle" fontSize="8.5" fontWeight="700">.192/28</text>
    <rect x="570" y="38" width="100" height="24" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
    <text x="620" y="54" textAnchor="middle" fontSize="8.5" fontWeight="600">48 Unused</text>
    <text x="350" y="76" textAnchor="middle" fontSize="9" fill="#475569">Allocate largest subblock first so every start address is divisible by its block size 2ᵏ</text>

    {/* Bottom Left: DHCP DORA & FSM (Fig 18.27) */}
    <rect x="12" y="94" width="332" height="196" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="178" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0D9488">Fig 18.27 DHCP DORA (UDP Ports 68 ↔ 67)</text>
    <text x="72" y="128" textAnchor="middle" fontSize="9.5" fontWeight="700">Client (Port 68)</text>
    <text x="284" y="128" textAnchor="middle" fontSize="9.5" fontWeight="700">Server (Port 67)</text>
    <line x1="72" y1="134" x2="72" y2="236" stroke="#0052CC" strokeWidth="2" />
    <line x1="284" y1="134" x2="284" y2="236" stroke="#0D9488" strokeWidth="2" />

    <line x1="72" y1="146" x2="280" y2="156" stroke="#0052CC" strokeWidth="1.5" markerEnd="url(#arN4)" />
    <text x="178" y="147" textAnchor="middle" fontSize="8.5" fontWeight="700">1. DHCPDISCOVER (0.0.0.0 → 255.255.255.255)</text>

    <line x1="284" y1="170" x2="76" y2="180" stroke="#0D9488" strokeWidth="1.5" markerEnd="url(#arN4)" />
    <text x="178" y="172" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0D9488">2. DHCPOFFER (Broadcast + Offered IP + Lease)</text>

    <line x1="72" y1="194" x2="280" y2="204" stroke="#0052CC" strokeWidth="1.5" markerEnd="url(#arN4)" />
    <text x="178" y="196" textAnchor="middle" fontSize="8.5" fontWeight="700">3. DHCPREQUEST (Broadcast selection)</text>

    <line x1="284" y1="218" x2="76" y2="228" stroke="#0D9488" strokeWidth="1.5" markerEnd="url(#arN4)" />
    <text x="178" y="220" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0D9488">4. DHCPACK (Lease confirmed)</text>

    <rect x="24" y="246" width="308" height="34" rx="4" fill="#FFF" stroke="#CBD5E1" />
    <text x="178" y="260" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#0F172A">
      FSM: INIT → SELECTING → REQUESTING → BOUND
    </text>
    <text x="178" y="273" textAnchor="middle" fontSize="8.4" fill="#B45309">
      50% lease → RENEWING · 75% lease → REBINDING · Expired → INIT
    </text>

    {/* Bottom Right: NAT Address Translation (Fig 18.31) */}
    <rect x="356" y="94" width="332" height="196" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="522" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B45309">Fig 18.31 NAT Router &amp; Translation Table</text>

    <rect x="368" y="126" width="108" height="44" rx="4" fill="#E6F0FF" stroke="#0052CC" />
    <text x="422" y="143" textAnchor="middle" fontSize="9" fontWeight="700">Private Host</text>
    <text x="422" y="159" textAnchor="middle" fontSize="8.8" fontFamily="monospace">172.18.3.1:1400</text>

    <rect x="494" y="126" width="66" height="44" rx="4" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.8" />
    <text x="527" y="144" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">NAT</text>
    <text x="527" y="158" textAnchor="middle" fontSize="8" fontFamily="monospace">200.24.5.8</text>

    <rect x="578" y="126" width="100" height="44" rx="4" fill="#CCFBF1" stroke="#0D9488" />
    <text x="628" y="143" textAnchor="middle" fontSize="9" fontWeight="700">External Server</text>
    <text x="628" y="159" textAnchor="middle" fontSize="8.8" fontFamily="monospace">25.8.3.2:80</text>

    <line x1="476" y1="140" x2="492" y2="140" stroke="#0052CC" strokeWidth="1.6" markerEnd="url(#arN4)" />
    <line x1="560" y1="140" x2="576" y2="140" stroke="#B45309" strokeWidth="1.6" markerEnd="url(#arN4)" />
    <line x1="578" y1="158" x2="562" y2="158" stroke="#0D9488" strokeWidth="1.6" markerEnd="url(#arN4)" />
    <line x1="494" y1="158" x2="478" y2="158" stroke="#0D9488" strokeWidth="1.6" markerEnd="url(#arN4)" />

    {/* 5-Column NAT Table (Table 18.1) */}
    <text x="522" y="190" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">Table 18.1 Five-Column PAT/NAT Table</text>
    <g transform="translate(366, 198)" fontSize="8" fontFamily="monospace">
      <rect x="0" y="0" width="312" height="20" fill="#0F172A" />
      <text x="44" y="13" textAnchor="middle" fill="#FFF" fontWeight="700">Priv IP</text>
      <text x="108" y="13" textAnchor="middle" fill="#FFF" fontWeight="700">P.Port</text>
      <text x="170" y="13" textAnchor="middle" fill="#FFF" fontWeight="700">Ext IP</text>
      <text x="232" y="13" textAnchor="middle" fill="#FFF" fontWeight="700">E.Port</text>
      <text x="284" y="13" textAnchor="middle" fill="#FFF" fontWeight="700">Proto</text>

      <rect x="0" y="20" width="312" height="20" fill="#FFF" stroke="#CBD5E1" />
      <text x="44" y="33" textAnchor="middle">172.18.3.1</text>
      <text x="108" y="33" textAnchor="middle">1400</text>
      <text x="170" y="33" textAnchor="middle">25.8.3.2</text>
      <text x="232" y="33" textAnchor="middle">80</text>
      <text x="284" y="33" textAnchor="middle">TCP</text>

      <rect x="0" y="40" width="312" height="20" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="44" y="53" textAnchor="middle">172.18.3.2</text>
      <text x="108" y="53" textAnchor="middle">1401</text>
      <text x="170" y="53" textAnchor="middle">25.8.3.2</text>
      <text x="232" y="53" textAnchor="middle">80</text>
      <text x="284" y="53" textAnchor="middle">TCP</text>
    </g>
    <text x="522" y="278" textAnchor="middle" fontSize="8.5" fill="#475569">Outgoing: swap Src IP · Incoming: lookup table &amp; swap Dst IP</text>
  </svg>
);
