import React, { useState } from 'react';
import { RotateCw, ChevronLeft, ChevronRight, CheckCircle2, Eye, EyeOff, Pencil } from 'lucide-react';
import { FLASHCARDS, EXAM_QUESTIONS } from '../data/studyToolsData';
import { MathFormula, RichText } from './MathFormula';

export const ExamQuizView: React.FC = () => {
  const [filterMod, setFilterMod] = useState<number>(0);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [revealedQuestions, setRevealedQuestions] = useState<Record<string, boolean>>({});

  const filteredCards = FLASHCARDS.filter((c) => filterMod === 0 || c.moduleId === filterMod);
  const currentCard = filteredCards[cardIdx % Math.max(1, filteredCards.length)];
  const filteredQuestions = EXAM_QUESTIONS.filter((q) => filterMod === 0 || q.moduleId === filterMod);

  const handleModuleFilter = (m: number) => {
    setFilterMod(m);
    setCardIdx(0);
    setFlipped(false);
  };

  return (
    <div className="space-y-10">
      <div className="border-b border-[#D5DFEC] pb-5 dark:border-[#1F3250]">
        <h1 className="font-display text-2xl font-bold text-[#0F172A] dark:text-white sm:text-3xl">
          Exam Drill: Rapid Flashcards &amp; 10-Mark Mock Questions
        </h1>
        <p className="mt-1.5 text-sm text-[#475569] dark:text-slate-300">
          Test your recall before entering the exam hall. Click any flashcard to flip, then verify your written answer outline against full-mark university checklists below.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {[0, 1, 2, 3, 4, 5].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => handleModuleFilter(m)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                filterMod === m
                  ? 'bg-[#0052CC] text-white dark:bg-[#1D6CE0]'
                  : 'border border-[#C6D4E6] bg-white text-[#334155] hover:border-[#0052CC] dark:border-[#2C446B] dark:bg-[#101B2E] dark:text-slate-300 dark:hover:border-[#5CA3FF]'
              }`}
            >
              {m === 0 ? 'All Modules' : `Module ${['', 'I', 'II', 'III', 'IV', 'V'][m]}`}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Flashcard Deck */}
      {currentCard && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#0F172A] dark:text-white">
              Active-Recall Flashcards
            </h2>
            <span className="font-mono-tech text-xs text-[#475569] dark:text-slate-400">
              Card {(cardIdx % filteredCards.length) + 1} of {filteredCards.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full rounded-xl border-2 border-[#C6D4E6] bg-white p-7 text-left transition-colors hover:border-[#0052CC] dark:border-[#2C446B] dark:bg-[#101B2E] dark:hover:border-[#5CA3FF]"
          >
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="rounded bg-[#E6F0FF] px-2 py-0.5 font-mono-tech font-semibold text-[#0052CC] dark:bg-[#16325C] dark:text-[#7CC4FA]">
                Module {['', 'I', 'II', 'III', 'IV', 'V'][currentCard.moduleId]}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#475569] dark:text-slate-400">
                <RotateCw className="h-3.5 w-3.5" />
                {flipped ? 'Showing Answer (click to flip back)' : 'Click card to reveal answer'}
              </span>
            </div>

            {!flipped ? (
              <div className="py-5">
                <p className="font-display text-xl font-bold leading-snug text-[#0F172A] dark:text-white">
                  {currentCard.front}
                </p>
              </div>
            ) : (
              <div className="space-y-3 py-2">
                <p className="text-[15px] leading-relaxed text-[#0F172A] dark:text-slate-100">
                  <RichText text={currentCard.back} />
                </p>
                {currentCard.formula && (
                  <div className="rounded-lg border border-[#D5DFEC] bg-[#F8FAFC] px-4 py-2 dark:border-[#1F3250] dark:bg-[#0B1424]">
                    <MathFormula latex={currentCard.formula} display />
                  </div>
                )}
              </div>
            )}
          </button>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setCardIdx((i) => (i - 1 + filteredCards.length) % filteredCards.length);
                setFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C6D4E6] bg-white px-3.5 py-2 text-xs font-semibold text-[#334155] hover:border-[#0052CC] dark:border-[#2C446B] dark:bg-[#101B2E] dark:text-slate-200 dark:hover:border-[#5CA3FF]"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous Card
            </button>
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] dark:bg-[#1D6CE0] dark:hover:bg-[#3182F6]"
            >
              {flipped ? 'Show Question' : 'Flip Answer'}
            </button>
            <button
              type="button"
              onClick={() => {
                setCardIdx((i) => (i + 1) % filteredCards.length);
                setFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C6D4E6] bg-white px-3.5 py-2 text-xs font-semibold text-[#334155] hover:border-[#0052CC] dark:border-[#2C446B] dark:bg-[#101B2E] dark:text-slate-200 dark:hover:border-[#5CA3FF]"
            >
              Next Card
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* Full-Length University Exam Questions (8-10 Marks) */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-[#0F172A] dark:text-white">
          University Exam Long-Answer Questions (With Full-Mark Checklists)
        </h2>

        <div className="grid items-start gap-4 xl:grid-cols-2">
          {filteredQuestions.map((q, idx) => {
            const shown = !!revealedQuestions[q.id];
            return (
              <div
                key={q.id}
                className="overflow-hidden rounded-lg border border-[#C6D4E6] bg-white dark:border-[#1F3250] dark:bg-[#101B2E]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 p-4">
                  <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex items-center gap-2 text-xs">
                    <span className="rounded bg-[#E6F0FF] px-2 py-0.5 font-mono-tech font-semibold text-[#0052CC] dark:bg-[#16325C] dark:text-[#7CC4FA]">
                      Module {['', 'I', 'II', 'III', 'IV', 'V'][q.moduleId]}
                    </span>
                    <span className="rounded bg-[#FEF3C7] px-2 py-0.5 font-mono-tech font-semibold text-[#92400E] dark:bg-amber-500/15 dark:text-amber-300">
                      {q.marks} Marks
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold leading-snug text-[#0F172A] dark:text-slate-100">
                    Q{idx + 1}. <RichText text={q.question} />
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setRevealedQuestions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#C6D4E6] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:border-[#0052CC] hover:text-[#0052CC] dark:border-[#2C446B] dark:bg-[#15233A] dark:text-slate-100 dark:hover:border-[#5CA3FF] dark:hover:text-[#7CC4FA]"
                >
                  {shown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {shown ? 'Hide Model Scheme' : 'Show Full-Mark Scheme'}
                </button>
              </div>

              {shown && (
                <div className="space-y-3 border-t border-[#D5DFEC] bg-[#FAFBFD] px-4 py-4 text-sm dark:border-[#1F3250] dark:bg-[#0C1525]">
                  {q.diagramToDraw && (
                    <div className="flex items-start gap-2 rounded border border-[#0052CC]/25 bg-[#E6F0FF]/55 px-3 py-2 text-xs text-[#1E3A8A] dark:border-[#5CA3FF]/30 dark:bg-[#102645] dark:text-sky-200">
                      <Pencil className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>
                        <strong>Mandatory Diagram to Draw:</strong> {q.diagramToDraw}
                      </span>
                    </div>
                  )}
                  {q.formula && (
                    <div className="rounded border border-[#D5DFEC] bg-white px-3 py-2 dark:border-[#1F3250] dark:bg-[#101B2E]">
                      <MathFormula latex={q.formula} display />
                    </div>
                  )}
                  <ul className="space-y-1.5">
                    {q.keyPoints.map((kp, kIdx) => (
                      <li key={kIdx} className="flex items-start gap-2 text-[13.5px] text-[#1E293B] dark:text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488] dark:text-[#2DD4BF]" />
                        <span>
                          <RichText text={kp} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
