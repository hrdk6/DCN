import React, { useState } from 'react';
import { Pencil, CheckSquare, Maximize2, X } from 'lucide-react';
import { DiagramRef } from '../types';

interface ExamDiagramProps {
  meta: DiagramRef;
  children: React.ReactNode;
}

export const ExamDiagram: React.FC<ExamDiagramProps> = ({ meta, children }) => {
  const [sketchMode, setSketchMode] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const renderCanvas = (isLarge = false) => (
    <div
      className={`drafting-grid relative flex items-center justify-center overflow-x-auto px-4 py-6 transition-colors sm:px-6 ${
        sketchMode ? 'exam-sketch-mode' : ''
      } ${isLarge ? 'min-h-[460px] border-y border-[#D5DFEC] dark:border-[#1F3250]' : ''}`}
    >
      <div
        className={
          isLarge
            ? 'mx-auto w-full max-w-6xl [&_svg]:mx-auto [&_svg]:max-h-[70vh] [&_svg]:h-auto [&_svg]:w-full'
            : 'mx-auto w-full max-w-4xl [&_svg]:mx-auto [&_svg]:max-h-[440px] [&_svg]:h-auto [&_svg]:w-full'
        }
      >
        {children}
      </div>
    </div>
  );

  return (
    <>
      <figure className="@container exam-break-avoid my-3.5 overflow-hidden rounded-lg border border-[#C6D4E6] bg-white dark:border-[#1F3250] dark:bg-[#101B2E]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5DFEC] bg-[#F8FAFC] px-4 py-2.5 dark:border-[#1F3250] dark:bg-[#142238]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded border border-[#0052CC]/25 bg-[#E6F0FF] px-2 py-0.5 font-mono-tech text-xs font-medium text-[#0052CC] dark:border-[#38BDF8]/30 dark:bg-[#0D2A4A] dark:text-[#7CC4FA]">
              <Pencil className="h-3 w-3" />
              Draw in Exam
            </span>
            <span className="font-mono-tech text-xs font-semibold text-[#475569] dark:text-slate-400">
              {meta.figureCode}
            </span>
            <figcaption className="font-display text-sm font-semibold text-[#0F172A] dark:text-slate-100">
              {meta.title}
            </figcaption>
          </div>

          <div className="no-print flex items-center gap-2">
            {meta.marksHint && (
              <span className="rounded bg-[#FEF3C7] px-2 py-0.5 text-xs font-medium text-[#92400E] dark:bg-amber-500/15 dark:text-amber-300">
                {meta.marksHint}
              </span>
            )}
            <button
              type="button"
              onClick={() => setSketchMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium transition-colors ${
                sketchMode
                  ? 'border-[#0F172A] bg-[#0F172A] text-white dark:border-slate-200 dark:bg-slate-100 dark:text-[#0F172A]'
                  : 'border-[#C6D4E6] bg-white text-[#334155] hover:border-[#0052CC] hover:text-[#0052CC] dark:border-[#2C446B] dark:bg-[#101B2E] dark:text-slate-300 dark:hover:border-[#5CA3FF] dark:hover:text-[#7CC4FA]'
              }`}
              title="Toggle clean black-and-white paper sketch view"
            >
              <Pencil className="h-3 w-3" />
              {sketchMode ? 'Pen Sketch (B&W)' : 'Blueprint View'}
            </button>
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="inline-flex items-center justify-center rounded border border-[#C6D4E6] bg-white p-1 text-[#475569] hover:border-[#0052CC] hover:text-[#0052CC] dark:border-[#2C446B] dark:bg-[#101B2E] dark:text-slate-300 dark:hover:border-[#5CA3FF] dark:hover:text-[#7CC4FA]"
              title="Expand diagram"
              aria-label={`Expand ${meta.title}`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="grid @5xl:grid-cols-[minmax(0,1fr)_320px]">
          {renderCanvas(false)}

          <div className="border-t border-[#D5DFEC] bg-[#FAFBFD] px-4 py-3.5 dark:border-[#1F3250] dark:bg-[#0D1728] @5xl:flex @5xl:flex-col @5xl:justify-center @5xl:border-t-0 @5xl:border-l @5xl:px-5 @5xl:py-5">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#334155] dark:text-slate-200">
              <CheckSquare className="h-3.5 w-3.5 shrink-0 text-[#0D9488] dark:text-[#2DD4BF]" />
              <span>Labels examiners look for when grading this diagram:</span>
            </div>
            <ul className="grid gap-1.5 sm:grid-cols-2 @5xl:grid-cols-1 @5xl:gap-2.5">
              {meta.examChecklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-[#475569] dark:text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </figure>

      {expanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040914]/80 p-4 backdrop-blur-xs"
          onClick={() => setExpanded(false)}
        >
          <div
            className="max-h-[94vh] w-full max-w-[94vw] overflow-y-auto rounded-xl border border-[#C6D4E6] bg-white shadow-2xl dark:border-[#2C446B] dark:bg-[#101B2E] xl:max-w-7xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#D5DFEC] px-5 py-3 dark:border-[#1F3250]">
              <div>
                <span className="font-mono-tech text-xs text-[#0052CC] dark:text-[#7CC4FA]">
                  {meta.figureCode}
                </span>
                <h4 className="font-display text-base font-bold text-[#0F172A] dark:text-slate-100">
                  {meta.title}
                </h4>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSketchMode((v) => !v)}
                  className="rounded border border-[#C6D4E6] px-2.5 py-1 text-xs font-medium text-[#334155] hover:border-[#0052CC] dark:border-[#2C446B] dark:text-slate-200 dark:hover:border-[#5CA3FF]"
                >
                  {sketchMode ? 'Blueprint View' : 'Pen Sketch (B&W)'}
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="rounded p-1.5 text-[#475569] hover:bg-[#EDF1F7] dark:text-slate-300 dark:hover:bg-[#192B47]"
                  aria-label="Close expanded diagram"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            {renderCanvas(true)}
            <div className="bg-[#FAFBFD] px-5 py-3.5 dark:bg-[#0D1728]">
              <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {meta.examChecklist.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#334155] dark:text-slate-300">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
