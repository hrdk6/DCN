import React, { useState } from 'react';
import { Printer, Pencil } from 'lucide-react';
import { ALL_MODULES } from '../data';
import { ExamDiagram } from './ExamDiagram';
import { DiagramGraphic } from '../diagrams/DiagramRegistry';

export const ExamDiagramsGallery: React.FC = () => {
  const [filterMod, setFilterMod] = useState<number>(0);

  const getAllTopicDiagrams = (m: (typeof ALL_MODULES)[number]) =>
    m.topics.flatMap((t) => [
      ...t.blocks.flatMap((b) =>
        (b.diagrams || []).map((d) => ({
          ...d,
          moduleId: m.id,
          moduleRoman: m.roman,
          topicTitle: `${t.title} — ${b.heading}`,
        }))
      ),
      ...(t.diagrams || []).map((d) => ({
        ...d,
        moduleId: m.id,
        moduleRoman: m.roman,
        topicTitle: t.title,
      })),
    ]);

  const allDiagrams = ALL_MODULES.flatMap(getAllTopicDiagrams);
  const diagrams = allDiagrams.filter((d) => filterMod === 0 || d.moduleId === filterMod);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D5DFEC] pb-5 dark:border-[#1F3250]">
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-2xl font-bold text-[#0F172A] dark:text-white sm:text-3xl">
            Complete Exam Diagram Master Sheet
          </h1>
          <p className="mt-1.5 text-sm text-[#475569] dark:text-slate-300">
            Every drawable figure across Modules I–V in one place. Toggle any diagram to{' '}
            <strong className="text-[#0F172A] dark:text-white">Pen Sketch (B&amp;W)</strong> to see the exact black-and-white structure to draw in your exam booklet.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 rounded-lg border border-[#0052CC] bg-[#0052CC] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#003F9E] dark:border-[#1D6CE0] dark:bg-[#1D6CE0]"
        >
          <Printer className="h-4 w-4" />
          Print Diagram Sheet
        </button>
      </div>

      <div className="no-print flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setFilterMod(0)}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
            filterMod === 0
              ? 'bg-[#0F172A] text-white dark:bg-[#5CA3FF] dark:text-[#09111E]'
              : 'border border-[#C6D4E6] bg-white text-[#334155] hover:border-[#0052CC] dark:border-[#2C446B] dark:bg-[#101B2E] dark:text-slate-300 dark:hover:border-[#5CA3FF]'
          }`}
        >
          All Modules ({allDiagrams.length} Plates)
        </button>
        {ALL_MODULES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setFilterMod(m.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              filterMod === m.id
                ? 'bg-[#0052CC] text-white dark:bg-[#1D6CE0]'
                : 'border border-[#C6D4E6] bg-white text-[#334155] hover:border-[#0052CC] dark:border-[#2C446B] dark:bg-[#101B2E] dark:text-slate-300 dark:hover:border-[#5CA3FF]'
            }`}
          >
            {m.roman}
          </button>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {diagrams.map((d) => (
          <div key={d.id} className="flex min-w-0 flex-col">
            <div className="mb-1 flex min-w-0 items-center gap-2 text-xs text-[#475569] dark:text-slate-400">
              <Pencil className="h-3.5 w-3.5 shrink-0 text-[#0052CC] dark:text-[#7CC4FA]" />
              <span className="shrink-0 whitespace-nowrap font-semibold text-[#0052CC] dark:text-[#7CC4FA]">
                {d.moduleRoman}
              </span>
              <span className="shrink-0">/</span>
              <span className="truncate" title={d.topicTitle}>
                {d.topicTitle}
              </span>
            </div>
            <ExamDiagram meta={d}>
              <DiagramGraphic id={d.id} />
            </ExamDiagram>
          </div>
        ))}
      </div>
    </div>
  );
};
