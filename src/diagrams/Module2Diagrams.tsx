import React from 'react';
import { encodeLineCode } from '../labs/Lab3Modulation3D';

export const Fig4_2Elements: React.FC = () => (
  <svg viewBox="0 0 700 220" className="w-full h-auto" role="img" aria-label="Signal elements vs data elements and line coding taxonomy">
    {/* Left: Fig 4.2 r ratios */}
    <rect x="12" y="12" width="320" height="196" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="172" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Fig 4.2 Data vs Signal Elements (r)</text>
    {[
      { title: 'a. r = 1 (1 bit / 1 signal)', y: 60, pts: '36,78 72,78 72,54 108,54 108,78 144,78', bits: ['1', '0', '1'] },
      { title: 'b. r = 1/2 (1 bit / 2 signals)', y: 120, pts: '36,120 54,120 54,138 72,138 72,138 90,138 90,120 108,120 108,120 126,120 126,138 144,138', bits: ['1', '0', '1'] },
    ].map((ex, idx) => (
      <g key={idx}>
        <polyline points={ex.pts} fill="none" stroke="#0052CC" strokeWidth="2.2" />
        <text x="170" y={ex.y + 12} fontSize="10.5" fontWeight="600" fill="#0F172A">{ex.title}</text>
      </g>
    ))}
    <text x="172" y="176" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0D9488">c. r = 2 (2 bits / 1 signal) · d. r = 4/3 (4 bits / 3 signals)</text>
    <text x="172" y="196" textAnchor="middle" fontSize="10" fill="#475569">Formula: S_ave = c × N × (1/r) baud · B_min = S_ave</text>

    {/* Right: Fig 4.4 Line Coding Taxonomy */}
    <rect x="346" y="12" width="342" height="196" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="517" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Fig 4.4 Line Coding Schemes</text>
    <rect x="360" y="96" width="84" height="30" rx="4" fill="#0F172A" />
    <text x="402" y="115" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFF">Line Coding</text>
    {[
      { name: 'Unipolar', sub: 'NRZ', y: 46, hi: false },
      { name: 'Polar', sub: 'NRZ-L, NRZ-I, RZ, Manchester, Diff.', y: 80, hi: true },
      { name: 'Bipolar', sub: 'AMI & Pseudoternary', y: 114, hi: true },
      { name: 'Multilevel', sub: '2B1Q, 8B6T, 4D-PAM5', y: 148, hi: false },
      { name: 'Multitransition', sub: 'MLT-3', y: 182, hi: false },
    ].map((c) => (
      <g key={c.name}>
        <path d={`M444,111 L460,111 L460,${c.y} L474,${c.y}`} fill="none" stroke="#475569" strokeWidth="1.4" />
        <rect
          x="474"
          y={c.y - 12}
          width="82"
          height="24"
          rx="3"
          fill={c.hi ? '#FEF3C7' : '#FFF'}
          stroke={c.hi ? '#B45309' : '#64748B'}
          strokeWidth="1.5"
        />
        <text x="515" y={c.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">{c.name}</text>
        <text x="564" y={c.y + 4} fontSize="9.2" fontWeight={c.hi ? '700' : '500'} fill={c.hi ? '#0052CC' : '#475569'}>
          {c.sub}
        </text>
      </g>
    ))}
  </svg>
);

export const FigLineCodingMaster: React.FC = () => {
  const bits = '01001101';
  const rows: { id: Parameters<typeof encodeLineCode>[1]; label: string; color: string; hint: string }[] = [
    { id: 'polar-nrz-l', label: 'Polar NRZ-L', color: '#0052CC', hint: '0=+V, 1=−V' },
    { id: 'polar-nrz-i', label: 'Polar NRZ-I', color: '#2563EB', hint: '0=No inv, 1=Inv' },
    { id: 'polar-rz', label: 'Polar RZ', color: '#0D9488', hint: '0=−V→0, 1=+V→0' },
    { id: 'manchester', label: 'Manchester (802.3)', color: '#7C3AED', hint: '0=+→−, 1=−→+' },
    { id: 'diff-manchester', label: 'Diff. Manchester', color: '#9333EA', hint: '0=Start inv, 1=No' },
    { id: 'bipolar-ami', label: 'Bipolar AMI', color: '#B45309', hint: '0=0V, 1=Alt ±V' },
    { id: 'pseudoternary', label: 'Pseudoternary', color: '#DC2626', hint: '1=0V, 0=Alt ±V' },
  ];

  const leftX = 165;
  const bitW = 62;

  return (
    <svg viewBox="0 0 700 415" className="w-full h-auto" role="img" aria-label="Line coding waveforms for 01001101">
      {/* Bit header row */}
      <text x="18" y="24" fontSize="11.5" fontWeight="700" fill="#0F172A">Data Stream:</text>
      {bits.split('').map((b, i) => (
        <g key={i}>
          <rect x={leftX + i * bitW} y="8" width={bitW} height="22" fill={b === '1' ? '#E6F0FF' : '#F8FAFC'} stroke="#CBD5E1" />
          <text x={leftX + i * bitW + bitW / 2} y="23" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace" fill="#0F172A">
            {b}
          </text>
          <line x1={leftX + i * bitW} y1="30" x2={leftX + i * bitW} y2="404" stroke="#CBD5E1" strokeDasharray="3 3" />
        </g>
      ))}
      <line x1={leftX + bits.length * bitW} y1="30" x2={leftX + bits.length * bitW} y2="404" stroke="#CBD5E1" strokeDasharray="3 3" />

      {rows.map((row, rIdx) => {
        const cy = 62 + rIdx * 52;
        const amp = 16;
        const pairs = encodeLineCode(bits, row.id);
        const pts: string[] = [];
        pairs.forEach(([h1, h2], i) => {
          const x0 = leftX + i * bitW;
          const xm = x0 + bitW / 2;
          const x1 = x0 + bitW;
          const y1 = cy - h1 * amp;
          const y2 = cy - h2 * amp;
          pts.push(`${x0},${y1}`, `${xm},${y1}`, `${xm},${y2}`, `${x1},${y2}`);
        });

        return (
          <g key={row.id}>
            <text x="14" y={cy - 2} fontSize="11" fontWeight="700" fill="#0F172A">{row.label}</text>
            <text x="14" y={cy + 12} fontSize="9.2" fill="#475569">{row.hint}</text>
            <text x={leftX - 10} y={cy + 4} textAnchor="end" fontSize="9" fontFamily="monospace" fill="#64748B">0V</text>
            <line x1={leftX} y1={cy} x2={leftX + bits.length * bitW} y2={cy} stroke="#94A3B8" strokeWidth="1" />
            <polyline points={pts.join(' ')} fill="none" stroke={row.color} strokeWidth="2.4" strokeLinejoin="miter" />
          </g>
        );
      })}
    </svg>
  );
};

export const Fig4_21PCMEncoderSampling: React.FC = () => (
  <svg viewBox="0 0 700 205" className="w-full h-auto" role="img" aria-label="PCM Encoder and Three Sampling Methods">
    <defs>
      <marker id="arPE" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    <rect x="14" y="10" width="672" height="82" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="26" y="28" fontSize="11.5" fontWeight="700" fill="#0052CC">Fig 4.21 PCM Encoder</text>
    <rect x="26" y="38" width="90" height="38" rx="4" fill="#FFF" stroke="#0052CC" strokeWidth="1.5" />
    <path d="M36,57 Q52,38 70,57 T106,57" fill="none" stroke="#0052CC" strokeWidth="2" />
    <text x="71" y="88" textAnchor="middle" fontSize="9.5" fontWeight="600">Analog Signal</text>
    {[
      { x: 152, lbl: '1. Sampling', sub: '(PAM, f_s ≥ 2f_max)', fill: '#E6F0FF', st: '#0052CC' },
      { x: 300, lbl: '2. Quantizing', sub: '(L zones, height Δ)', fill: '#CCFBF1', st: '#0D9488' },
      { x: 448, lbl: '3. Encoding', sub: '(n_b = log₂L bits)', fill: '#FEF3C7', st: '#B45309' },
    ].map((b, i) => (
      <g key={b.lbl}>
        <line x1={i === 0 ? 116 : b.x - 38} y1="57" x2={b.x - 2} y2="57" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#arPE)" />
        <rect x={b.x} y="36" width="110" height="42" rx="4" fill={b.fill} stroke={b.st} strokeWidth="1.7" />
        <text x={b.x + 55} y="54" textAnchor="middle" fontSize="11" fontWeight="700">{b.lbl}</text>
        <text x={b.x + 55} y="70" textAnchor="middle" fontSize="9" fill="#334155">{b.sub}</text>
      </g>
    ))}
    <line x1="558" y1="57" x2="588" y2="57" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#arPE)" />
    <rect x="590" y="42" width="84" height="30" rx="4" fill="#0F172A" />
    <text x="632" y="61" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#2DD4BF">110...010</text>
    <text x="632" y="88" textAnchor="middle" fontSize="9.5" fontWeight="600">Digital Data</text>

    {[
      { title: 'a. Ideal Sampling (Impulses)', x: 14, type: 'ideal' },
      { title: 'b. Natural Sampling (Curved Tops)', x: 242, type: 'natural' },
      { title: 'c. Flat-Top (Sample & Hold)', x: 470, type: 'flat' },
    ].map((s) => (
      <g key={s.type}>
        <rect x={s.x} y="102" width="216" height="92" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <line x1={s.x + 18} y1="168" x2={s.x + 200} y2="168" stroke="#64748B" strokeWidth="1.3" />
        <path d={`M${s.x + 22},168 Q${s.x + 70},110 ${s.x + 114},168 T${s.x + 196},168`} fill="none" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 2" />
        {[38, 62, 86, 110, 134, 158, 182].map((dx, i) => {
          const h = Math.sin((i / 6) * Math.PI * 1.45 + 0.35) * 38;
          const x0 = s.x + dx;
          const yTop = 168 - h;
          if (s.type === 'ideal') {
            return (
              <g key={i}>
                <line x1={x0} y1="168" x2={x0} y2={yTop} stroke="#0052CC" strokeWidth="2.2" />
                <circle cx={x0} cy={yTop} r="2.5" fill="#0052CC" />
              </g>
            );
          }
          if (s.type === 'natural') {
            return <polygon key={i} points={`${x0 - 4},168 ${x0 - 4},${yTop} ${x0 + 4},${yTop - 3} ${x0 + 4},168`} fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.5" />;
          }
          return <rect key={i} x={x0 - 4} y={Math.min(168, yTop)} width="8" height={Math.abs(h)} fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />;
        })}
        <text x={s.x + 108} y="186" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">{s.title}</text>
      </g>
    ))}
  </svg>
);

export const Fig4_27PCMDecoder: React.FC = () => (
  <svg viewBox="0 0 700 100" className="w-full h-auto" role="img" aria-label="Figure 4.27 PCM Decoder">
    <defs>
      <marker id="arPD" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    <rect x="14" y="10" width="672" height="80" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="26" y="28" fontSize="11.5" fontWeight="700" fill="#0D9488">Fig 4.27 PCM Decoder (Original Signal Recovery)</text>
    <rect x="26" y="42" width="90" height="32" rx="4" fill="#0F172A" />
    <text x="71" y="62" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#2DD4BF">110...010</text>
    <line x1="116" y1="58" x2="162" y2="58" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#arPD)" />
    <rect x="164" y="38" width="160" height="40" rx="4" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.6" />
    <text x="244" y="55" textAnchor="middle" fontSize="10.5" fontWeight="700">Hold / Staircase Circuit</text>
    <text x="244" y="70" textAnchor="middle" fontSize="9" fill="#475569">Converts codewords → staircase</text>
    <line x1="324" y1="58" x2="378" y2="58" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#arPD)" />
    <rect x="380" y="38" width="144" height="40" rx="4" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.6" />
    <text x="452" y="55" textAnchor="middle" fontSize="10.5" fontWeight="700">Low-Pass Filter (LPF)</text>
    <text x="452" y="70" textAnchor="middle" fontSize="9" fill="#475569">Smooths staircase to analog</text>
    <line x1="524" y1="58" x2="574" y2="58" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#arPD)" />
    <rect x="576" y="38" width="96" height="40" rx="4" fill="#FFF" stroke="#0D9488" strokeWidth="1.5" />
    <path d="M586,58 Q604,38 624,58 T662,58" fill="none" stroke="#0D9488" strokeWidth="2.2" />
  </svg>
);

export const Fig4_21PCM: React.FC = () => (
  <svg viewBox="0 0 700 285" className="w-full h-auto" role="img" aria-label="PCM Encoder, Sampling Methods, and PCM Decoder">
    <defs>
      <marker id="arP" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#0F172A" />
      </marker>
    </defs>
    {/* Top: PCM Encoder */}
    <rect x="14" y="10" width="672" height="82" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="26" y="28" fontSize="11.5" fontWeight="700" fill="#0052CC">Fig 4.21 PCM Encoder</text>
    <rect x="26" y="38" width="90" height="38" rx="4" fill="#FFF" stroke="#0052CC" strokeWidth="1.5" />
    <path d="M36,57 Q52,38 70,57 T106,57" fill="none" stroke="#0052CC" strokeWidth="2" />
    <text x="71" y="88" textAnchor="middle" fontSize="9.5" fontWeight="600">Analog Signal</text>

    {[
      { x: 152, lbl: '1. Sampling', sub: '(PAM, f_s ≥ 2f_max)', fill: '#E6F0FF', st: '#0052CC' },
      { x: 300, lbl: '2. Quantizing', sub: '(L zones, height Δ)', fill: '#CCFBF1', st: '#0D9488' },
      { x: 448, lbl: '3. Encoding', sub: '(n_b = log₂L bits)', fill: '#FEF3C7', st: '#B45309' },
    ].map((b, i) => (
      <g key={b.lbl}>
        <line x1={i === 0 ? 116 : b.x - 38} y1="57" x2={b.x - 2} y2="57" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#arP)" />
        <rect x={b.x} y="36" width="110" height="42" rx="4" fill={b.fill} stroke={b.st} strokeWidth="1.7" />
        <text x={b.x + 55} y="54" textAnchor="middle" fontSize="11" fontWeight="700">{b.lbl}</text>
        <text x={b.x + 55} y="70" textAnchor="middle" fontSize="9" fill="#334155">{b.sub}</text>
      </g>
    ))}
    <line x1="558" y1="57" x2="588" y2="57" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#arP)" />
    <rect x="590" y="42" width="84" height="30" rx="4" fill="#0F172A" />
    <text x="632" y="61" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#2DD4BF">110...010</text>
    <text x="632" y="88" textAnchor="middle" fontSize="9.5" fontWeight="600">Digital Data</text>

    {/* Middle: 3 Sampling Methods */}
    {[
      { title: 'a. Ideal Sampling (Impulses)', x: 14, type: 'ideal' },
      { title: 'b. Natural Sampling (Curved Tops)', x: 242, type: 'natural' },
      { title: 'c. Flat-Top (Sample & Hold)', x: 470, type: 'flat' },
    ].map((s) => (
      <g key={s.type}>
        <rect x={s.x} y="102" width="216" height="90" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <line x1={s.x + 18} y1="168" x2={s.x + 200} y2="168" stroke="#64748B" strokeWidth="1.3" />
        <path d={`M${s.x + 22},168 Q${s.x + 70},110 ${s.x + 114},168 T${s.x + 196},168`} fill="none" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 2" />
        {[38, 62, 86, 110, 134, 158, 182].map((dx, i) => {
          const h = Math.sin((i / 6) * Math.PI * 1.45 + 0.35) * 38;
          const x0 = s.x + dx;
          const yTop = 168 - h;
          if (s.type === 'ideal') {
            return (
              <g key={i}>
                <line x1={x0} y1="168" x2={x0} y2={yTop} stroke="#0052CC" strokeWidth="2.2" />
                <circle cx={x0} cy={yTop} r="2.5" fill="#0052CC" />
              </g>
            );
          }
          if (s.type === 'natural') {
            return <polygon key={i} points={`${x0 - 4},168 ${x0 - 4},${yTop} ${x0 + 4},${yTop - 3} ${x0 + 4},168`} fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.5" />;
          }
          return <rect key={i} x={x0 - 4} y={Math.min(168, yTop)} width="8" height={Math.abs(h)} fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />;
        })}
        <text x={s.x + 108} y="185" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">{s.title}</text>
      </g>
    ))}

    {/* Bottom: PCM Decoder (Fig 4.27) */}
    <rect x="14" y="202" width="672" height="74" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="26" y="220" fontSize="11.5" fontWeight="700" fill="#0D9488">Fig 4.27 PCM Decoder (Original Signal Recovery)</text>
    <rect x="26" y="232" width="90" height="30" rx="4" fill="#0F172A" />
    <text x="71" y="251" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#2DD4BF">110...010</text>
    <line x1="116" y1="247" x2="162" y2="247" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#arP)" />
    <rect x="164" y="228" width="160" height="38" rx="4" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.6" />
    <text x="244" y="245" textAnchor="middle" fontSize="10.5" fontWeight="700">Hold / Staircase Circuit</text>
    <text x="244" y="259" textAnchor="middle" fontSize="9" fill="#475569">Converts codewords → staircase</text>
    <line x1="324" y1="247" x2="378" y2="247" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#arP)" />
    <rect x="380" y="228" width="144" height="38" rx="4" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.6" />
    <text x="452" y="245" textAnchor="middle" fontSize="10.5" fontWeight="700">Low-Pass Filter (LPF)</text>
    <text x="452" y="259" textAnchor="middle" fontSize="9" fill="#475569">Smooths staircase to analog</text>
    <line x1="524" y1="247" x2="574" y2="247" stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#arP)" />
    <rect x="576" y="228" width="96" height="38" rx="4" fill="#FFF" stroke="#0D9488" strokeWidth="1.5" />
    <path d="M586,247 Q604,228 624,247 T662,247" fill="none" stroke="#0D9488" strokeWidth="2.2" />
  </svg>
);

export const Fig4_26Quant: React.FC = () => {
  const samples = [
    { v: -6.1, norm: '-1.22', q: '-1.50', err: '-0.28', code: '2', bin: '010' },
    { v: 7.5, norm: '1.50', q: '1.50', err: '0', code: '5', bin: '101' },
    { v: 16.2, norm: '3.24', q: '3.50', err: '+0.26', code: '7', bin: '111' },
    { v: 19.7, norm: '3.94', q: '3.50', err: '-0.44', code: '7', bin: '111' },
    { v: 11.0, norm: '2.20', q: '2.50', err: '+0.30', code: '6', bin: '110' },
    { v: -5.5, norm: '-1.10', q: '-1.50', err: '-0.40', code: '2', bin: '010' },
    { v: -11.3, norm: '-2.26', q: '-2.50', err: '-0.24', code: '1', bin: '001' },
    { v: -9.4, norm: '-1.88', q: '-1.50', err: '+0.38', code: '2', bin: '010' },
    { v: -6.0, norm: '-1.20', q: '-1.50', err: '-0.30', code: '2', bin: '010' },
  ];
  const zeroY = 104;
  const scaleY = 4.2;

  return (
    <svg viewBox="0 0 700 265" className="w-full h-auto" role="img" aria-label="Figure 4.26 Quantization and encoding of a sampled signal">
      {/* Zone horizontal bands */}
      {[4, 3, 2, 1, 0, -1, -2, -3, -4].map((d) => {
        const y = zeroY - d * 5 * scaleY;
        return (
          <g key={d}>
            <line x1="90" y1={y} x2="670" y2={y} stroke={d === 0 ? '#0F172A' : '#CBD5E1'} strokeWidth={d === 0 ? 1.6 : 1} />
            <text x="82" y={y + 3} textAnchor="end" fontSize="9" fontFamily="monospace" fill="#475569">
              {d === 0 ? '0' : `${d > 0 ? '+' : ''}${d}D`}
            </text>
          </g>
        );
      })}
      {/* Quantization Codes 0..7 on far left */}
      {[7, 6, 5, 4, 3, 2, 1, 0].map((c, idx) => (
        <text key={c} x="32" y={32 + idx * 21} textAnchor="middle" fontSize="10" fontWeight="700" fill="#0052CC">
          {c}
        </text>
      ))}
      <text x="32" y="14" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">Code</text>

      {/* Sample stems */}
      {samples.map((s, i) => {
        const x = 128 + i * 60;
        const yTop = zeroY - s.v * scaleY;
        return (
          <g key={i}>
            <line x1={x} y1={zeroY} x2={x} y2={yTop} stroke="#0052CC" strokeWidth="2.4" />
            <circle cx={x} cy={yTop} r="3.5" fill="#0052CC" />
            <text x={x + 6} y={yTop + (s.v > 0 ? -4 : 11)} fontSize="9" fontWeight="700" fill="#0F172A">{s.v}</text>
            {/* Table rows below */}
            <text x={x} y="206" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#475569">{s.norm}</text>
            <text x={x} y="220" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#0D9488">{s.q}</text>
            <text x={x} y="234" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#B45309">{s.err}</text>
            <text x={x} y="248" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0052CC">{s.code}</text>
            <text x={x} y="261" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="monospace" fill="#0F172A">{s.bin}</text>
          </g>
        );
      })}
      <text x="14" y="206" fontSize="9" fontWeight="600" fill="#475569">Norm. PAM:</text>
      <text x="14" y="220" fontSize="9" fontWeight="600" fill="#0D9488">Quantized:</text>
      <text x="14" y="234" fontSize="9" fontWeight="600" fill="#B45309">Norm. Error:</text>
      <text x="14" y="248" fontSize="9" fontWeight="700" fill="#0052CC">Quant. Code:</text>
      <text x="14" y="261" fontSize="9" fontWeight="700" fill="#0F172A">Encoded Bits:</text>
    </svg>
  );
};

export const Fig4_35TxModes: React.FC = () => (
  <svg viewBox="0 0 700 240" className="w-full h-auto" role="img" aria-label="Parallel, Asynchronous Serial, and Synchronous Serial transmission">
    {/* Parallel */}
    <rect x="14" y="10" width="210" height="218" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="119" y="28" textAnchor="middle" fontSize="11" fontWeight="700">1. Parallel (n = 8 wires)</text>
    <rect x="28" y="48" width="28" height="148" rx="3" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.6" />
    <text x="42" y="126" textAnchor="middle" fontSize="10" fontWeight="700" transform="rotate(-90, 42, 126)">Sender</text>
    <rect x="182" y="48" width="28" height="148" rx="3" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.6" />
    <text x="196" y="126" textAnchor="middle" fontSize="10" fontWeight="700" transform="rotate(-90, 196, 126)">Receiver</text>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
      <g key={i}>
        <line x1="56" y1={58 + i * 18} x2="182" y2={58 + i * 18} stroke="#0F172A" strokeWidth="1.3" />
        <text x="119" y={55 + i * 18} textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#0052CC">
          {i % 3 === 0 ? '1' : '0'}
        </text>
      </g>
    ))}
    <text x="119" y="216" textAnchor="middle" fontSize="9.5" fill="#475569">Fast (n×) · High cost · Short dist</text>

    {/* Asynchronous Serial */}
    <rect x="238" y="10" width="448" height="104" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="462" y="28" textAnchor="middle" fontSize="11" fontWeight="700">2. Asynchronous Serial (Start bit = 0, Stop bit = 1, Variable Gaps)</text>
    <rect x="252" y="42" width="24" height="58" fill="#E6F0FF" stroke="#0052CC" />
    <rect x="648" y="42" width="24" height="58" fill="#CCFBF1" stroke="#0D9488" />
    {/* Byte 1 */}
    <rect x="292" y="56" width="22" height="24" fill="#FEF3C7" stroke="#B45309" />
    <text x="303" y="72" textAnchor="middle" fontSize="10" fontWeight="700">1</text>
    <rect x="314" y="56" width="84" height="24" fill="#FFF" stroke="#0F172A" />
    <text x="356" y="72" textAnchor="middle" fontSize="10" fontFamily="monospace">11111011</text>
    <rect x="398" y="56" width="22" height="24" fill="#CCFBF1" stroke="#0D9488" />
    <text x="409" y="72" textAnchor="middle" fontSize="10" fontWeight="700">0</text>
    {/* Gap label */}
    <text x="448" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B45309">← Gap →</text>
    {/* Byte 2 */}
    <rect x="478" y="56" width="22" height="24" fill="#FEF3C7" stroke="#B45309" />
    <text x="489" y="72" textAnchor="middle" fontSize="10" fontWeight="700">1</text>
    <rect x="500" y="56" width="84" height="24" fill="#FFF" stroke="#0F172A" />
    <text x="542" y="72" textAnchor="middle" fontSize="10" fontFamily="monospace">00010111</text>
    <rect x="584" y="56" width="22" height="24" fill="#CCFBF1" stroke="#0D9488" />
    <text x="595" y="72" textAnchor="middle" fontSize="10" fontWeight="700">0</text>
    <text x="303" y="96" textAnchor="middle" fontSize="8.8" fill="#92400E">Stop(1)</text>
    <text x="409" y="96" textAnchor="middle" fontSize="8.8" fill="#0F766E">Start(0)</text>
    <text x="550" y="96" textAnchor="middle" fontSize="9" fill="#0052CC">Direction of flow →</text>

    {/* Synchronous Serial */}
    <rect x="238" y="124" width="448" height="104" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="462" y="142" textAnchor="middle" fontSize="11" fontWeight="700">3. Synchronous Serial (Fig 4.35: Unbroken Multi-Byte Frames)</text>
    <rect x="252" y="156" width="24" height="58" fill="#E6F0FF" stroke="#0052CC" />
    <rect x="648" y="156" width="24" height="58" fill="#CCFBF1" stroke="#0D9488" />
    <rect x="290" y="170" width="90" height="26" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
    <text x="335" y="187" textAnchor="middle" fontSize="9.5" fontFamily="monospace">11110111</text>
    <rect x="380" y="170" width="90" height="26" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
    <text x="425" y="187" textAnchor="middle" fontSize="9.5" fontFamily="monospace">11110110</text>
    <rect x="470" y="170" width="90" height="26" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
    <text x="515" y="187" textAnchor="middle" fontSize="9.5" fontFamily="monospace">10110011</text>
    <rect x="560" y="170" width="76" height="26" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
    <text x="598" y="187" textAnchor="middle" fontSize="9.5" fontFamily="monospace">Frame</text>
    <text x="462" y="214" textAnchor="middle" fontSize="9.5" fill="#475569">No start/stop bits or gaps between bytes (Isochronous removes inter-frame gaps too)</text>
  </svg>
);

const MOD_BITS = [1, 0, 1, 1, 0];

const makeModSine = (startX: number, bw: number, yCenter: number, cycles: number, amp: number, phase = 0) => {
  const pts: string[] = [];
  for (let i = 0; i <= 32; i++) {
    const u = i / 32;
    const x = startX + u * bw;
    const y = yCenter - Math.sin(u * Math.PI * 2 * cycles + phase) * amp;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
};

export const Fig5_3ASK: React.FC = () => {
  const x0 = 132;
  const bw = 82;
  return (
    <svg viewBox="0 0 580 118" className="w-full h-auto" role="img" aria-label="Figure 5.3 Binary ASK (OOK) waveform">
      <text x="290" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0052CC">
        Fig 5.3 Binary ASK (On-Off Keying) Waveform — Bit 1 = Carrier, Bit 0 = 0 V
      </text>
      {MOD_BITS.map((b, i) => (
        <g key={i}>
          <text x={x0 + i * bw + bw / 2} y="38" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace" fill="#0F172A">
            {b}
          </text>
          <line x1={x0 + i * bw} y1="42" x2={x0 + i * bw} y2="104" stroke="#CBD5E1" strokeDasharray="3 3" />
        </g>
      ))}
      <line x1={x0 + 5 * bw} y1="42" x2={x0 + 5 * bw} y2="104" stroke="#CBD5E1" strokeDasharray="3 3" />
      <text x="16" y="72" fontSize="11.5" fontWeight="700" fill="#0052CC">Binary ASK</text>
      <text x="16" y="88" fontSize="9.5" fill="#475569">B = (1 + d)S</text>
      <line x1={x0} y1="74" x2={x0 + 5 * bw} y2="74" stroke="#94A3B8" />
      {MOD_BITS.map((b, i) => (
        <polyline key={i} points={makeModSine(x0 + i * bw, bw, 74, 2, b ? 22 : 0)} fill="none" stroke="#0052CC" strokeWidth="2.2" />
      ))}
    </svg>
  );
};

export const Fig5_6BFSK: React.FC = () => {
  const x0 = 132;
  const bw = 82;
  return (
    <svg viewBox="0 0 580 118" className="w-full h-auto" role="img" aria-label="Figure 5.6 Binary FSK waveform">
      <text x="290" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0D9488">
        Fig 5.6 Binary FSK (BFSK) Waveform — Bit 1 = High Freq (f₂), Bit 0 = Low Freq (f₁)
      </text>
      {MOD_BITS.map((b, i) => (
        <g key={i}>
          <text x={x0 + i * bw + bw / 2} y="38" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace" fill="#0F172A">
            {b}
          </text>
          <line x1={x0 + i * bw} y1="42" x2={x0 + i * bw} y2="104" stroke="#CBD5E1" strokeDasharray="3 3" />
        </g>
      ))}
      <line x1={x0 + 5 * bw} y1="42" x2={x0 + 5 * bw} y2="104" stroke="#CBD5E1" strokeDasharray="3 3" />
      <text x="16" y="72" fontSize="11.5" fontWeight="700" fill="#0D9488">Binary FSK</text>
      <text x="16" y="88" fontSize="9.5" fill="#475569">B = (1 + d)S + 2Δf</text>
      <line x1={x0} y1="74" x2={x0 + 5 * bw} y2="74" stroke="#94A3B8" />
      {MOD_BITS.map((b, i) => (
        <polyline key={i} points={makeModSine(x0 + i * bw, bw, 74, b ? 3.5 : 1.5, 22)} fill="none" stroke="#0D9488" strokeWidth="2.2" />
      ))}
    </svg>
  );
};

export const Fig5_9PSK_QPSK: React.FC = () => {
  const x0 = 98;
  const bw = 72;
  return (
    <svg viewBox="0 0 700 248" className="w-full h-auto" role="img" aria-label="Figures 5.9 and 5.11 BPSK waveform and QPSK modulator">
      {/* Left panel: BPSK */}
      <rect x="10" y="10" width="456" height="228" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="238" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#7C3AED">
        Fig 5.9 Binary PSK (BPSK) — 0° for Bit 1, 180° Phase Shift for Bit 0
      </text>
      {MOD_BITS.map((b, i) => (
        <g key={i}>
          <text x={x0 + i * bw + bw / 2} y="60" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace" fill="#0F172A">
            {b}
          </text>
          <line x1={x0 + i * bw} y1="68" x2={x0 + i * bw} y2="188" stroke="#CBD5E1" strokeDasharray="3 3" />
          <text x={x0 + i * bw + bw / 2} y="198" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7C3AED">
            {b ? '0° (+1)' : '180° (−1)'}
          </text>
        </g>
      ))}
      <line x1={x0 + 5 * bw} y1="68" x2={x0 + 5 * bw} y2="188" stroke="#CBD5E1" strokeDasharray="3 3" />
      <text x="20" y="124" fontSize="11.5" fontWeight="700" fill="#7C3AED">BPSK</text>
      <text x="20" y="139" fontSize="9.5" fill="#475569">B = (1+d)S</text>
      <line x1={x0} y1="128" x2={x0 + 5 * bw} y2="128" stroke="#94A3B8" />
      {MOD_BITS.map((b, i) => (
        <polyline key={i} points={makeModSine(x0 + i * bw, bw, 128, 2, 26, b ? 0 : Math.PI)} fill="none" stroke="#7C3AED" strokeWidth="2.3" />
      ))}
      <text x="238" y="224" textAnchor="middle" fontSize="9.5" fill="#475569">
        Implemented by multiplying Polar NRZ (+1V / −1V) × Carrier Oscillator
      </text>

      {/* Right panel: QPSK Block Diagram (Fig 5.11) */}
      <rect x="478" y="10" width="212" height="228" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="584" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Fig 5.11 QPSK Modulator</text>
      <rect x="492" y="100" width="54" height="44" rx="4" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
      <text x="519" y="119" textAnchor="middle" fontSize="9.5" fontWeight="700">2-to-1</text>
      <text x="519" y="133" textAnchor="middle" fontSize="8.5">S/P Conv</text>

      <circle cx="592" cy="72" r="14" fill="#FFF" stroke="#0F172A" strokeWidth="1.6" />
      <text x="592" y="76" textAnchor="middle" fontSize="12" fontWeight="700">×</text>
      <circle cx="592" cy="172" r="14" fill="#FFF" stroke="#0F172A" strokeWidth="1.6" />
      <text x="592" y="176" textAnchor="middle" fontSize="12" fontWeight="700">×</text>
      <rect x="562" y="108" width="60" height="24" rx="3" fill="#CCFBF1" stroke="#0D9488" />
      <text x="592" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700">Oscillator</text>
      <circle cx="592" cy="146" r="9" fill="#FEF3C7" stroke="#B45309" />
      <text x="592" y="149" textAnchor="middle" fontSize="8" fontWeight="700">90°</text>
      <circle cx="654" cy="122" r="15" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.8" />
      <text x="654" y="126" textAnchor="middle" fontSize="11" fontWeight="700">Σ</text>

      <polyline points="519,100 519,72 578,72" fill="none" stroke="#0F172A" strokeWidth="1.4" />
      <polyline points="519,144 519,172 578,172" fill="none" stroke="#0F172A" strokeWidth="1.4" />
      <line x1="592" y1="108" x2="592" y2="86" stroke="#0D9488" strokeWidth="1.4" />
      <line x1="592" y1="132" x2="592" y2="137" stroke="#0D9488" strokeWidth="1.4" />
      <line x1="592" y1="155" x2="592" y2="158" stroke="#0D9488" strokeWidth="1.4" />
      <polyline points="606,72 654,72 654,107" fill="none" stroke="#7C3AED" strokeWidth="1.5" />
      <polyline points="606,172 654,172 654,137" fill="none" stroke="#7C3AED" strokeWidth="1.5" />
      <text x="584" y="210" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0F172A">r = 2 bits/symbol (L = 4)</text>
      <text x="584" y="226" textAnchor="middle" fontSize="9" fill="#475569">Phases: 45°, 135°, −135°, −45°</text>
    </svg>
  );
};

export const Fig5ModWaves: React.FC = () => {
  const bits = [1, 0, 1, 1, 0];
  const x0 = 98;
  const bw = 72;

  const makeSine = (startX: number, yCenter: number, cycles: number, amp: number, phase = 0) => {
    const pts: string[] = [];
    for (let i = 0; i <= 32; i++) {
      const u = i / 32;
      const x = startX + u * bw;
      const y = yCenter - Math.sin(u * Math.PI * 2 * cycles + phase) * amp;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <svg viewBox="0 0 700 280" className="w-full h-auto" role="img" aria-label="ASK, BFSK, BPSK waveforms and QPSK architecture">
      {/* Bit headers */}
      {bits.map((b, i) => (
        <g key={i}>
          <text x={x0 + i * bw + bw / 2} y="20" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace" fill="#0F172A">
            {b}
          </text>
          <line x1={x0 + i * bw} y1="26" x2={x0 + i * bw} y2="262" stroke="#CBD5E1" strokeDasharray="3 3" />
        </g>
      ))}
      <line x1={x0 + 5 * bw} y1="26" x2={x0 + 5 * bw} y2="262" stroke="#CBD5E1" strokeDasharray="3 3" />

      {/* ASK */}
      <text x="14" y="64" fontSize="11.5" fontWeight="700" fill="#0052CC">Binary ASK</text>
      <text x="14" y="78" fontSize="9.5" fill="#475569">B = (1+d)S</text>
      <line x1={x0} y1="68" x2={x0 + 5 * bw} y2="68" stroke="#94A3B8" />
      {bits.map((b, i) => (
        <polyline key={i} points={makeSine(x0 + i * bw, 68, 2, b ? 20 : 0)} fill="none" stroke="#0052CC" strokeWidth="2.1" />
      ))}

      {/* BFSK */}
      <text x="14" y="140" fontSize="11.5" fontWeight="700" fill="#0D9488">Binary FSK</text>
      <text x="14" y="154" fontSize="9.5" fill="#475569">B = (1+d)S + 2Δf</text>
      <line x1={x0} y1="144" x2={x0 + 5 * bw} y2="144" stroke="#94A3B8" />
      {bits.map((b, i) => (
        <polyline key={i} points={makeSine(x0 + i * bw, 144, b ? 3.5 : 1.5, 20)} fill="none" stroke="#0D9488" strokeWidth="2.1" />
      ))}

      {/* BPSK */}
      <text x="14" y="216" fontSize="11.5" fontWeight="700" fill="#7C3AED">Binary PSK</text>
      <text x="14" y="230" fontSize="9.5" fill="#475569">0° (1) / 180° (0)</text>
      <line x1={x0} y1="220" x2={x0 + 5 * bw} y2="220" stroke="#94A3B8" />
      {bits.map((b, i) => (
        <polyline key={i} points={makeSine(x0 + i * bw, 220, 2, 20, b ? 0 : Math.PI)} fill="none" stroke="#7C3AED" strokeWidth="2.1" />
      ))}

      {/* Right panel: QPSK Block Diagram (Fig 5.11) */}
      <rect x="478" y="24" width="210" height="238" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="583" y="44" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Fig 5.11 QPSK Modulator</text>
      <rect x="492" y="114" width="54" height="44" rx="4" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
      <text x="519" y="133" textAnchor="middle" fontSize="9.5" fontWeight="700">2-to-1</text>
      <text x="519" y="147" textAnchor="middle" fontSize="8.5">S/P Conv</text>

      {/* Top Multiplier (I) */}
      <circle cx="592" cy="86" r="14" fill="#FFF" stroke="#0F172A" strokeWidth="1.6" />
      <text x="592" y="90" textAnchor="middle" fontSize="12" fontWeight="700">×</text>
      {/* Bottom Multiplier (Q) */}
      <circle cx="592" cy="186" r="14" fill="#FFF" stroke="#0F172A" strokeWidth="1.6" />
      <text x="592" y="190" textAnchor="middle" fontSize="12" fontWeight="700">×</text>
      {/* Oscillator & 90° shifter */}
      <rect x="562" y="122" width="60" height="24" rx="3" fill="#CCFBF1" stroke="#0D9488" />
      <text x="592" y="138" textAnchor="middle" fontSize="9.5" fontWeight="700">Oscillator</text>
      <circle cx="592" cy="160" r="9" fill="#FEF3C7" stroke="#B45309" />
      <text x="592" y="163" textAnchor="middle" fontSize="8" fontWeight="700">90°</text>
      {/* Summer */}
      <circle cx="654" cy="136" r="15" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.8" />
      <text x="654" y="140" textAnchor="middle" fontSize="11" fontWeight="700">Σ</text>

      {/* Wires */}
      <polyline points="519,114 519,86 578,86" fill="none" stroke="#0F172A" strokeWidth="1.4" />
      <polyline points="519,158 519,186 578,186" fill="none" stroke="#0F172A" strokeWidth="1.4" />
      <line x1="592" y1="122" x2="592" y2="100" stroke="#0D9488" strokeWidth="1.4" />
      <line x1="592" y1="146" x2="592" y2="151" stroke="#0D9488" strokeWidth="1.4" />
      <line x1="592" y1="169" x2="592" y2="172" stroke="#0D9488" strokeWidth="1.4" />
      <polyline points="606,86 654,86 654,121" fill="none" stroke="#7C3AED" strokeWidth="1.5" />
      <polyline points="606,186 654,186 654,151" fill="none" stroke="#7C3AED" strokeWidth="1.5" />
      <text x="583" y="232" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0F172A">r = 2 bits/symbol (L = 4)</text>
      <text x="583" y="248" textAnchor="middle" fontSize="9" fill="#475569">Phases: 45°, 135°, −135°, −45°</text>
    </svg>
  );
};

export const Fig5_13Constellations: React.FC = () => (
  <svg viewBox="0 0 700 200" className="w-full h-auto" role="img" aria-label="Constellation diagrams for ASK, BPSK, QPSK, and 16-QAM">
    {[
      { title: 'ASK (OOK)', cx: 88, dots: [[0, 0, '0'], [40, 0, '1']] as [number, number, string][] },
      { title: 'BPSK', cx: 255, dots: [[-40, 0, '0'], [40, 0, '1']] as [number, number, string][] },
      { title: 'QPSK (4-QAM)', cx: 428, dots: [[34, -34, '11'], [-34, -34, '01'], [-34, 34, '00'], [34, 34, '10']] as [number, number, string][] },
      {
        title: '16-QAM (4 bits/sym)',
        cx: 604,
        dots: [-42, -14, 14, 42].flatMap((dx) => [-42, -14, 14, 42].map((dy) => [dx, dy, ''] as [number, number, string])),
      },
    ].map((panel) => (
      <g key={panel.title}>
        <rect x={panel.cx - 76} y="14" width="152" height="172" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        {/* Axes */}
        <line x1={panel.cx - 60} y1="96" x2={panel.cx + 60} y2="96" stroke="#64748B" strokeWidth="1.4" />
        <line x1={panel.cx} y1="36" x2={panel.cx} y2="156" stroke="#64748B" strokeWidth="1.4" />
        <text x={panel.cx + 58} y="92" fontSize="9" fontWeight="700" fill="#475569">I (X)</text>
        <text x={panel.cx + 5} y="44" fontSize="9" fontWeight="700" fill="#475569">Q (Y)</text>
        {panel.dots.map(([dx, dy, lbl], idx) => (
          <g key={idx}>
            {panel.title === 'QPSK (4-QAM)' && (
              <line x1={panel.cx} y1="96" x2={panel.cx + dx} y2={96 + dy} stroke="#0052CC" strokeWidth="1" strokeDasharray="2 2" />
            )}
            <circle cx={panel.cx + dx} cy={96 + dy} r={panel.dots.length > 4 ? 4 : 5.5} fill="#0052CC" />
            {lbl && (
              <text x={panel.cx + dx + (dx < 0 ? -12 : 10)} y={96 + dy + (dy < 0 ? -6 : 14)} fontSize="10" fontWeight="700" fontFamily="monospace" fill="#0F172A">
                {lbl}
              </text>
            )}
          </g>
        ))}
        <text x={panel.cx} y="176" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">{panel.title}</text>
      </g>
    ))}
  </svg>
);
