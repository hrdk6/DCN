import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { ALL_MODULES } from '../data';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTopic: (moduleId: number, topicId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectTopic,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const hits: {
      moduleId: number;
      roman: string;
      topicId: string;
      title: string;
      matchContext: string;
    }[] = [];

    ALL_MODULES.forEach((mod) => {
      mod.topics.forEach((topic) => {
        const haystack = [
          topic.title,
          topic.summary,
          topic.syllabusRef,
          ...(topic.keyDefinitions?.map((d) => `${d.term} ${d.definition}`) || []),
          ...topic.blocks.flatMap((b) => [
            b.heading,
            ...(b.paragraphs || []),
            ...(b.bullets || []),
            ...(b.orderedList || []),
            ...(b.items?.flatMap((it) => [it.title, it.meta || '', it.summary || '', ...it.points]) || []),
            ...(b.diagrams?.map((d) => `${d.figureCode} ${d.title}`) || []),
          ]),
          ...(topic.diagrams?.map((d) => `${d.figureCode} ${d.title}`) || []),
          ...(topic.numericals?.map((n) => `${n.title} ${n.problem}`) || []),
        ].join(' ');

        if (!q || haystack.toLowerCase().includes(q)) {
          let matchContext = topic.summary;
          if (q) {
            const idx = haystack.toLowerCase().indexOf(q);
            if (idx >= 0) {
              const start = Math.max(0, idx - 45);
              const end = Math.min(haystack.length, idx + 110);
              matchContext =
                (start > 0 ? '…' : '') +
                haystack
                  .slice(start, end)
                  .replace(/\$[^$]+\$/g, '[formula]')
                  .replace(/\*\*/g, '') +
                (end < haystack.length ? '…' : '');
            }
          }
          hits.push({
            moduleId: mod.id,
            roman: mod.roman,
            topicId: topic.id,
            title: topic.title,
            matchContext,
          });
        }
      });
    });

    return hits.slice(0, 14);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#040914]/75 px-4 pt-16 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-[#C6D4E6] bg-white shadow-2xl dark:border-[#2C446B] dark:bg-[#101B2E]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#D5DFEC] px-4 py-3 dark:border-[#1F3250]">
          <Search className="h-4.5 w-4.5 text-[#0052CC] dark:text-[#7CC4FA]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any topic, protocol, formula, or diagram (e.g., Manchester, CRC, CSMA/CA, Kepler, IPv6)…"
            className="w-full bg-transparent text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-[#475569] hover:bg-[#EDF1F7] dark:text-slate-300 dark:hover:bg-[#192B47]"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] divide-y divide-[#EDF1F7] overflow-y-auto dark:divide-[#1C2D47]">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#64748B] dark:text-slate-400">
              No matching DCN notes found for &ldquo;{query}&rdquo;. Try terms like OSI, PCM, Nyquist, TDM, PPP, DHCP, or Mobile IP.
            </div>
          ) : (
            results.map((r) => (
              <button
                key={r.topicId}
                type="button"
                onClick={() => {
                  onSelectTopic(r.moduleId, r.topicId);
                  onClose();
                }}
                className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F5F7FA] dark:hover:bg-[#15233A]"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#E6F0FF] px-1.5 py-0.5 font-mono-tech text-[11px] font-semibold text-[#0052CC] dark:bg-[#16325C] dark:text-[#7CC4FA]">
                      {r.roman}
                    </span>
                    <span className="font-display text-sm font-bold text-[#0F172A] dark:text-slate-100">
                      {r.title}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-[#475569] dark:text-slate-400">
                    {r.matchContext}
                  </p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#94A3B8] dark:text-slate-500" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
