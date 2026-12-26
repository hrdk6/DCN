import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  AlertTriangle,
  Lightbulb,
  BookOpen,
  Calculator,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';
import { TopicSection, LabId } from '../types';
import { MathFormula, RichText } from './MathFormula';
import { ExamDiagram } from './ExamDiagram';
import { DiagramGraphic } from '../diagrams/DiagramRegistry';
import { Lab1TopologyOSI3D } from '../labs/Lab1TopologyOSI3D';
import { Lab2Impairment3D } from '../labs/Lab2Impairment3D';
import { Lab3Modulation3D } from '../labs/Lab3Modulation3D';
import { Lab4MuxSwitch3D } from '../labs/Lab4MuxSwitch3D';
import { Lab5ErrorControlLab } from '../labs/Lab5ErrorControlLab';
import { Lab6MacIpSubnet3D } from '../labs/Lab6MacIpSubnet3D';
import { Lab7WirelessSatellite3D } from '../labs/Lab7WirelessSatellite3D';

const renderLab = (labId: LabId) => {
  switch (labId) {
    case 'topology-osi':
      return <Lab1TopologyOSI3D />;
    case 'impairment':
      return <Lab2Impairment3D />;
    case 'modulation':
      return <Lab3Modulation3D />;
    case 'mux-switch':
      return <Lab4MuxSwitch3D />;
    case 'error-control':
      return <Lab5ErrorControlLab />;
    case 'mac-ip-subnet':
      return <Lab6MacIpSubnet3D />;
    case 'wireless-satellite':
      return <Lab7WirelessSatellite3D />;
  }
};

interface TopicRendererProps {
  topic: TopicSection;
  isMastered: boolean;
  onToggleMastered: (topicId: string) => void;
}

export const TopicRenderer: React.FC<TopicRendererProps> = ({
  topic,
  isMastered,
  onToggleMastered,
}) => {
  const [openNumericals, setOpenNumericals] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    topic.numericals?.forEach((n) => {
      init[n.id] = true;
    });
    return init;
  });

  const toggleNum = (id: string) => {
    setOpenNumericals((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <article
      id={topic.id}
      className="scroll-mt-20 border-b border-[#D5DFEC] pb-12 pt-8 first:pt-2 dark:border-[#1F3250]"
    >
      {/* Topic Header */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 font-mono-tech text-xs font-medium text-[#0052CC] dark:text-[#7CC4FA]">
            {topic.syllabusRef}
          </div>
          <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-white sm:text-[1.65rem]">
            {topic.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
            {topic.summary}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleMastered(topic.id)}
          className={`no-print inline-flex shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
            isMastered
              ? 'border-[#0D9488] bg-[#CCFBF1] text-[#0F766E] dark:border-[#2DD4BF]/50 dark:bg-[#0D3331] dark:text-[#5EEAD4]'
              : 'border-[#C6D4E6] bg-white text-[#334155] hover:border-[#0052CC] hover:text-[#0052CC] dark:border-[#2C446B] dark:bg-[#101B2E] dark:text-slate-200 dark:hover:border-[#5CA3FF] dark:hover:text-[#7CC4FA]'
          }`}
        >
          {isMastered ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
          {isMastered ? 'Topic Mastered' : 'Mark as Mastered'}
        </button>
      </div>

      {/* Key Definitions Strip */}
      {topic.keyDefinitions && topic.keyDefinitions.length > 0 && (
        <div
          className={`mb-6 grid gap-3.5 ${
            topic.keyDefinitions.length === 1
              ? 'grid-cols-1'
              : topic.keyDefinitions.length === 2
              ? 'sm:grid-cols-2'
              : topic.keyDefinitions.length === 4
              ? 'sm:grid-cols-2 xl:grid-cols-4'
              : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {topic.keyDefinitions.map((def) => (
            <div
              key={def.term}
              className="overflow-hidden rounded-lg border border-[#D5DFEC] bg-white p-3.5 dark:border-[#1F3250] dark:bg-[#101B2E]"
            >
              <div className="font-display text-xs font-bold text-[#0052CC] dark:text-[#7CC4FA]">
                {def.term}
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-[#334155] dark:text-slate-300">
                <RichText text={def.definition} />
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Interactive 3D Lab */}
      {topic.labId && <div className="no-print my-6">{renderLab(topic.labId)}</div>}

      {/* Fallback Topic-level Diagrams (if any remain unattached to a specific block) */}
      {topic.diagrams && topic.diagrams.length > 0 && (
        <div className="mb-6">
          {topic.diagrams.map((diag) => (
            <ExamDiagram key={diag.id} meta={diag}>
              <DiagramGraphic id={diag.id} />
            </ExamDiagram>
          ))}
        </div>
      )}

      {/* Structured Exam-Ready Theory Blocks */}
      <div className="space-y-6">
        {topic.blocks.map((block, bIdx) => (
          <section key={bIdx} className="space-y-3">
            <h3 className="border-l-3 border-[#0052CC] pl-3 font-display text-lg font-bold text-[#0F172A] dark:border-[#5CA3FF] dark:text-slate-100">
              {block.heading}
            </h3>

            {/* Inline Draw-in-Exam Diagrams at the start of this subtopic */}
            {block.diagrams && block.diagrams.length > 0 && (
              <div className="pb-1">
                {block.diagrams.map((diag) => (
                  <ExamDiagram key={diag.id} meta={diag}>
                    <DiagramGraphic id={diag.id} />
                  </ExamDiagram>
                ))}
              </div>
            )}

            {block.paragraphs?.map((p, pIdx) => (
              <p
                key={pIdx}
                className="text-[15px] leading-[1.72] text-[#1E293B] dark:text-slate-200"
              >
                <RichText text={p} />
              </p>
            ))}

            {block.bullets && (
              <ul className="space-y-2 pl-1">
                {block.bullets.map((b, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[14.5px] leading-[1.68] text-[#1E293B] dark:text-slate-200"
                  >
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0052CC] dark:bg-[#5CA3FF]" />
                    <span>
                      <RichText text={b} />
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {block.orderedList && (
              <ol className="space-y-2 pl-1">
                {block.orderedList.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[14.5px] leading-[1.68] text-[#1E293B] dark:text-slate-200"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#E6F0FF] font-mono-tech text-xs font-bold text-[#0052CC] dark:bg-[#16325C] dark:text-[#7CC4FA]">
                      {idx + 1}
                    </span>
                    <span>
                      <RichText text={item} />
                    </span>
                  </li>
                ))}
              </ol>
            )}

            {/* One-by-One Structured Explanations */}
            {block.items && block.items.length > 0 && (
              <div
                className={`my-3 grid gap-3.5 ${
                  block.items.length === 1
                    ? 'grid-cols-1'
                    : block.items.length === 2
                    ? 'lg:grid-cols-2'
                    : block.items.length === 3
                    ? 'lg:grid-cols-3'
                    : 'xl:grid-cols-2'
                }`}
              >
                {block.items.map((item, iIdx) => {
                  const isOddTrailing =
                    block.items!.length >= 4 &&
                    block.items!.length % 2 === 1 &&
                    iIdx === block.items!.length - 1;
                  return (
                    <div
                      key={iIdx}
                      className={`exam-break-avoid flex flex-col rounded-lg border border-[#C6D4E6] bg-white p-4 dark:border-[#1F3250] dark:bg-[#101B2E] ${
                        isOddTrailing ? 'xl:col-span-2' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDF1F7] pb-2 dark:border-[#1C2D47]">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex min-w-6 items-center justify-center rounded bg-[#E6F0FF] px-2 py-0.5 font-mono-tech text-xs font-bold text-[#0052CC] dark:bg-[#16325C] dark:text-[#7CC4FA]">
                            {item.badge ?? iIdx + 1}
                          </span>
                          <h4 className="font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                            {item.title}
                          </h4>
                        </div>
                        {item.meta && (
                          <span className="rounded bg-[#F1F5F9] px-2 py-0.5 font-mono-tech text-[11px] font-semibold text-[#334155] dark:bg-[#162742] dark:text-slate-300">
                            {item.meta}
                          </span>
                        )}
                      </div>

                      {item.summary && (
                        <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#1E293B] dark:text-slate-200">
                          <RichText text={item.summary} />
                        </p>
                      )}

                      <ul className="mt-2.5 space-y-1.5">
                        {item.points.map((pt, ptIdx) => (
                          <li
                            key={ptIdx}
                            className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#1E293B] dark:text-slate-200"
                          >
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]" />
                            <span>
                              <RichText text={pt} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Formulas Box */}
            {block.formulas && block.formulas.length > 0 && (() => {
              const formulas = block.formulas;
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
                  className={`my-4 grid gap-3.5 ${
                    formulas.length === 1 ? 'grid-cols-1' : 'sm:grid-cols-2'
                  }`}
                >
                  {formulas.map((f, fIdx) => (
                    <div
                      key={fIdx}
                      className={`exam-break-avoid rounded-lg border border-[#B8C7DC] bg-white p-4 dark:border-[#2C446B] dark:bg-[#101B2E] ${
                        wideFlags[fIdx] ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="text-xs font-semibold text-[#0052CC] dark:text-[#7CC4FA]">
                        {f.label}
                      </div>
                      <MathFormula latex={f.latex} display className="text-[#0F172A] dark:text-slate-100" />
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

            {/* Comparison Table */}
            {block.table && (
              <div className="exam-break-avoid my-4 overflow-hidden rounded-lg border border-[#C6D4E6] bg-white dark:border-[#1F3250] dark:bg-[#101B2E]">
                <div className="border-b border-[#D5DFEC] bg-[#F8FAFC] px-4 py-2.5 font-display text-xs font-bold text-[#0F172A] dark:border-[#1F3250] dark:bg-[#142238] dark:text-slate-100">
                  {block.table.title}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-[13.5px]">
                    <thead>
                      <tr className="border-b border-[#D5DFEC] bg-[#EDF1F7]/70 dark:border-[#1F3250] dark:bg-[#162742]">
                        {block.table.headers.map((h, hi) => (
                          <th
                            key={hi}
                            className="px-3.5 py-2.5 font-display text-xs font-bold text-[#0F172A] dark:text-slate-100"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1C2D47]">
                      {block.table.rows.map((row, ri) => (
                        <tr
                          key={ri}
                          className={
                            ri % 2 === 1
                              ? 'bg-[#FAFBFD] dark:bg-[#0D1728]'
                              : 'bg-white dark:bg-[#101B2E]'
                          }
                        >
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`px-3.5 py-2.5 align-top leading-relaxed ${
                                ci === 0
                                  ? 'font-semibold text-[#0F172A] dark:text-slate-100'
                                  : 'text-[#334155] dark:text-slate-300'
                              }`}
                            >
                              <RichText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Callouts */}
            {block.callout && (
              <div
                className={`exam-break-avoid w-full rounded-lg border-l-4 p-4 text-sm leading-relaxed ${
                  block.callout.kind === 'warning'
                    ? 'border-[#D97706] bg-[#FEF3C7]/60 text-[#78350F] dark:border-amber-400 dark:bg-amber-500/12 dark:text-amber-200'
                    : block.callout.kind === 'exam'
                    ? 'border-[#0D9488] bg-[#CCFBF1]/45 text-[#134E4A] dark:border-[#2DD4BF] dark:bg-teal-500/12 dark:text-teal-200'
                    : 'border-[#0052CC] bg-[#E6F0FF]/55 text-[#1E3A8A] dark:border-[#5CA3FF] dark:bg-sky-500/12 dark:text-sky-200'
                }`}
              >
                <div className="mb-1 flex items-center gap-2 font-display text-xs font-bold">
                  {block.callout.kind === 'warning' ? (
                    <AlertTriangle className="h-4 w-4" />
                  ) : block.callout.kind === 'exam' ? (
                    <Sparkles className="h-4 w-4" />
                  ) : (
                    <Lightbulb className="h-4 w-4" />
                  )}
                  <span>{block.callout.title}</span>
                </div>
                <RichText text={block.callout.text} />
              </div>
            )}

          </section>
        ))}
      </div>

      {/* Solved Numericals from Notes */}
      {topic.numericals && topic.numericals.length > 0 && (
        <div className="mt-8 space-y-3">
          <div className="flex items-center gap-2 font-display text-base font-bold text-[#0F172A] dark:text-white">
            <Calculator className="h-4.5 w-4.5 text-[#0052CC] dark:text-[#7CC4FA]" />
            <span>Solved Exam Numericals (Exact Class Note Examples)</span>
          </div>

          {topic.numericals.map((num) => {
            const isOpen = openNumericals[num.id] ?? true;
            return (
              <div
                key={num.id}
                className="exam-break-avoid overflow-hidden rounded-lg border border-[#C6D4E6] bg-white dark:border-[#1F3250] dark:bg-[#101B2E]"
              >
                <button
                  type="button"
                  onClick={() => toggleNum(num.id)}
                  className="flex w-full items-center justify-between gap-3 bg-[#F8FAFC] px-4 py-3 text-left transition-colors hover:bg-[#EDF1F7] dark:bg-[#142238] dark:hover:bg-[#1A2D4A]"
                >
                  <div>
                    <div className="font-display text-sm font-bold text-[#0F172A] dark:text-slate-100">
                      {num.title}
                    </div>
                    <div className="mt-0.5 text-xs text-[#475569] dark:text-slate-300">
                      <RichText text={num.problem} />
                    </div>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-[#475569] dark:text-slate-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#475569] dark:text-slate-400" />
                  )}
                </button>

                {isOpen && (
                  <div className="border-t border-[#D5DFEC] px-4 py-3.5 text-sm dark:border-[#1F3250]">
                    {num.given && (
                      <div className="mb-2.5 flex flex-wrap gap-2">
                        <span className="font-semibold text-[#475569] dark:text-slate-400">Given:</span>
                        {num.given.map((g, gi) => (
                          <span
                            key={gi}
                            className="rounded bg-[#EDF1F7] px-2 py-0.5 text-xs text-[#0F172A] dark:bg-[#182944] dark:text-slate-200"
                          >
                            <RichText text={g} />
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="space-y-2">
                      {num.steps.map((st, si) => (
                        <div key={si} className="text-[14px] text-[#1E293B] dark:text-slate-200">
                          <div>
                            <RichText text={st.text} />
                          </div>
                          {st.latex && (
                            <div className="my-1 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 dark:border-[#1F3250] dark:bg-[#0B1424]">
                              <MathFormula latex={st.latex} display />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 inline-flex items-center gap-2 rounded-md border border-[#0D9488]/30 bg-[#CCFBF1]/60 px-3 py-1.5 font-mono-tech text-xs font-bold text-[#0F766E] dark:border-[#2DD4BF]/35 dark:bg-[#0D3331] dark:text-[#5EEAD4]">
                      <span>Final Answer:</span>
                      <span>{num.answer}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Likely University Exam Questions */}
      {topic.examQuestions && topic.examQuestions.length > 0 && (
        <div className="mt-7 rounded-lg border border-[#D5DFEC] bg-[#F8FAFC] p-4 dark:border-[#1F3250] dark:bg-[#101B2E]">
          <div className="mb-2 flex items-center gap-2 font-display text-xs font-bold text-[#0F172A] dark:text-slate-100">
            <BookOpen className="h-4 w-4 text-[#0052CC] dark:text-[#7CC4FA]" />
            <span>Likely University Exam Questions from This Section</span>
          </div>
          <ul
            className={
              topic.examQuestions.length >= 4
                ? 'grid gap-x-8 gap-y-2 xl:grid-cols-2'
                : 'space-y-1.5'
            }
          >
            {topic.examQuestions.map((q, qi) => (
              <li key={qi} className="text-[13.5px] text-[#334155] dark:text-slate-300">
                <span className="mr-2 font-mono-tech text-xs font-bold text-[#0052CC] dark:text-[#7CC4FA]">
                  Q{qi + 1}.
                </span>
                <RichText text={q} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
};
