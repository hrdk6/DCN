import React from 'react';
import { Printer } from 'lucide-react';
import { ALL_MODULES } from '../data';
import { MathFormula, RichText } from './MathFormula';

export const FormulaSheetView: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D5DFEC] pb-5 dark:border-[#1F3250]">
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-2xl font-bold text-[#0F172A] dark:text-white sm:text-3xl">
            Master Formula &amp; Constants Sheet (Modules I–V)
          </h1>
          <p className="mt-1.5 text-sm text-[#475569] dark:text-slate-300">
            Every exam equation, threshold constant, protocol number, and key numerical reference across the BAI502 syllabus.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 rounded-lg bg-[#0052CC] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#003F9E] dark:bg-[#1D6CE0]"
        >
          <Printer className="h-4 w-4" />
          Print Formula Sheet
        </button>
      </div>

      {ALL_MODULES.map((mod) => {
        const formulas = mod.topics.flatMap((t) =>
          t.blocks.flatMap((b) =>
            (b.formulas || []).map((f) => ({ ...f, topicTitle: t.title }))
          )
        );
        const numericals = mod.topics.flatMap((t) =>
          (t.numericals || []).map((n) => ({ ...n, topicTitle: t.title }))
        );

        return (
          <section key={mod.id} className="space-y-4">
            <div className="flex items-baseline gap-3 border-b border-[#C6D4E6] pb-2 dark:border-[#1F3250]">
              <span className="font-mono-tech text-xs font-bold text-[#0052CC] dark:text-[#7CC4FA]">
                {mod.roman}
              </span>
              <h2 className="font-display text-lg font-bold text-[#0F172A] dark:text-white">
                {mod.title}
              </h2>
            </div>

            {formulas.length > 0 && (() => {
              const wideFlags = formulas.map((f) => f.latex.length > 165);
              let col = 0;
              for (let i = 0; i < formulas.length; i++) {
                if (wideFlags[i]) {
                  if (col === 1) wideFlags[i - 1] = true;
                  col = 0;
                } else {
                  col = col === 0 ? 1 : 0;
                }
              }
              if (col === 1) wideFlags[formulas.length - 1] = true;

              return (
                <div
                  className={`grid gap-3.5 ${
                    formulas.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
                  }`}
                >
                  {formulas.map((f, idx) => (
                    <div
                      key={idx}
                      className={`exam-break-avoid rounded-lg border border-[#C6D4E6] bg-white p-4 dark:border-[#1F3250] dark:bg-[#101B2E] ${
                        wideFlags[idx] ? 'md:col-span-2' : ''
                      }`}
                    >
                      <div className="text-xs font-bold text-[#0052CC] dark:text-[#7CC4FA]">
                        {f.label}
                      </div>
                      <MathFormula latex={f.latex} display />
                      {f.where && (
                        <div className="mt-1 border-t border-[#EDF1F7] pt-1.5 text-xs text-[#475569] dark:border-[#1F3250] dark:text-slate-400">
                          <RichText text={f.where} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              );
            })()}

            {numericals.length > 0 && (
              <div className="rounded-lg border border-[#D5DFEC] bg-white p-4 dark:border-[#1F3250] dark:bg-[#101B2E]">
                <div className="mb-2.5 font-display text-xs font-bold text-[#0F172A] dark:text-slate-100">
                  Quick Answers to Solved Class Numericals ({mod.roman})
                </div>
                <div className="grid gap-x-8 xl:grid-cols-2">
                  {numericals.map((n) => (
                    <div
                      key={n.id}
                      className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EDF1F7] py-2 text-xs last:border-b-0 dark:border-[#1C2D47]"
                    >
                      <span className="font-semibold text-[#1E293B] dark:text-slate-200">
                        {n.title}
                      </span>
                      <span className="font-mono-tech font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                        {n.answer}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        );
      })}

      {/* Essential Protocol & Constant Numbers Quick Table */}
      <section className="exam-break-avoid overflow-hidden rounded-lg border border-[#C6D4E6] bg-white dark:border-[#1F3250] dark:bg-[#101B2E]">
        <div className="border-b border-[#D5DFEC] bg-[#F8FAFC] px-4 py-3 font-display text-sm font-bold text-[#0F172A] dark:border-[#1F3250] dark:bg-[#142238] dark:text-slate-100">
          High-Yield Protocol Numbers, Special Addresses &amp; Magic Constants to Memorize
        </div>
        <div className="grid gap-px bg-[#E2E8F0] text-xs dark:bg-[#1F3250] sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['ARP EtherType / Proto', 'HW=1 (Eth), Proto=0x0800 (IPv4), Req=1, Reply=2'],
            ['HDLC / PPP Flag & ESC', 'Flag = `01111110` · PPP Escape = `01111101`'],
            ['DHCP Ports & Magic Cookie', 'Server UDP `67`, Client UDP `68` · Cookie `99.130.83.99` (Tag 53)'],
            ['IPv4 Protocol Field Values', 'ICMP=`1`, IGMP=`2`, TCP=`6`, UDP=`17`, IPv6-Tunnel=`41`, OSPF=`89`'],
            ['IPv4 Special Blocks', '`0.0.0.0/32`, `255.255.255.255/32`, `127.0.0.0/8`, `10/8`, `172.16/12`, `192.168/16`, `224/4`'],
            ['IPv6 Prefixes & Base Header', 'Fixed `40 B` · `2000::/3` Global, `FE80::/10` Link-Local, `FC00::/7` Unique, `FF00::/8` Multicast'],
            ['CSMA/CD Min Frame (10 Mbps)', '$T_p = 25.6\\ \\mu\\text{s} \\implies T_{fr} \\ge 51.2\\ \\mu\\text{s} \\implies$ `512 bits (64 bytes)`'],
            ['T-1 Frame & Voice PCM', 'Voice `64 kbps` ($8000 \\times 8$), PCM $B_{\\min} = 32\\text{ kHz}$, T-1 = $193 \\times 8000 = 1.544\\text{ Mbps}$'],
            ['Satellite Altitudes & Counts', 'GEO `35,786 km` (3 sats), GPS `18,000 km` (24 sats), Iridium `750 km` (66 sats), Teledesic `1350 km` (288 sats)'],
          ].map(([k, v]) => (
            <div key={k} className="bg-white p-3.5 dark:bg-[#101B2E]">
              <div className="font-display font-bold text-[#0052CC] dark:text-[#7CC4FA]">{k}</div>
              <div className="mt-1 leading-relaxed text-[#334155] dark:text-slate-300">
                <RichText text={v} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
