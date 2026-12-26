import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  Search,
  Pencil,
  Calculator,
  GraduationCap,
  CheckCircle2,
  Menu,
  X,
  Printer,
  Layers,
  ChevronRight,
  Sun,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { ALL_MODULES, ALL_TOPICS } from './data';
import { Hero3DWorkbench } from './labs/Hero3DWorkbench';
import { TopicRenderer } from './components/TopicRenderer';
import { ExamDiagramsGallery } from './components/ExamDiagramsGallery';
import { FormulaSheetView } from './components/FormulaSheetView';
import { ExamQuizView } from './components/ExamQuizView';
import { SearchModal } from './components/SearchModal';

type AppView = 'overview' | 'module' | 'diagrams' | 'formulas' | 'quiz';
type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'bai502-dcn-mastered-v1';
const THEME_KEY = 'bai502-dcn-theme';

export const App: React.FC = () => {
  const [view, setView] = useState<AppView>('overview');
  const [activeModuleId, setActiveModuleId] = useState<number>(1);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(masteredIds));
    } catch {
      // ignore storage errors
    }
  }, [masteredIds]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleMastered = (topicId: string) => {
    setMasteredIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const navigateToTopic = (moduleId: number, topicId?: string) => {
    setActiveModuleId(moduleId);
    setView('module');
    setMobileMenuOpen(false);
    if (topicId) {
      setTimeout(() => {
        const el = document.getElementById(topicId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeModule = useMemo(
    () => ALL_MODULES.find((m) => m.id === activeModuleId) || ALL_MODULES[0],
    [activeModuleId]
  );

  const masteryPercent = Math.round((masteredIds.length / ALL_TOPICS.length) * 100);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#0F172A] transition-colors dark:bg-[#09111E] dark:text-[#E6EEF8]">
      {/* Fixed Top Navigation Bar */}
      <header className="no-print sticky top-0 z-40 border-b border-[#D5DFEC] bg-white/95 backdrop-blur-xs dark:border-[#1F3250] dark:bg-[#0D1728]/95">
        <div className="flex min-h-15 w-full items-center justify-between gap-3 px-4 py-2 lg:px-6">
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="rounded-lg border border-[#D5DFEC] p-2 text-[#334155] dark:border-[#2C446B] dark:text-slate-300 lg:hidden"
              aria-label="Toggle syllabus menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              className="hidden rounded-lg border border-[#D5DFEC] p-2 text-[#334155] transition-colors hover:border-[#0052CC] hover:text-[#0052CC] dark:border-[#2C446B] dark:text-slate-300 dark:hover:border-[#5CA3FF] dark:hover:text-[#7CC4FA] lg:inline-flex"
              title={sidebarOpen ? 'Collapse syllabus sidebar' : 'Expand syllabus sidebar'}
              aria-label={sidebarOpen ? 'Collapse syllabus sidebar' : 'Expand syllabus sidebar'}
            >
              {sidebarOpen ? (
                <PanelLeftClose className="h-4 w-4" />
              ) : (
                <PanelLeftOpen className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setView('overview');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0052CC] font-mono-tech text-xs font-bold text-white dark:bg-[#1D6CE0]">
                502
              </div>
              <div className="whitespace-nowrap">
                <div className="font-display text-sm font-bold leading-tight text-[#0F172A] dark:text-slate-100">
                  DCN Workbench
                </div>
                <div className="text-[11px] leading-tight text-[#475569] dark:text-slate-400">
                  BAI502 · Forouzan 5E
                </div>
              </div>
            </button>
          </div>

          {/* Primary Study Mode Tabs */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary sections">
            {[
              { id: 'overview', label: 'Overview', icon: Layers },
              { id: 'module', label: 'Modules', icon: BookOpen },
              { id: 'diagrams', label: 'Diagrams', icon: Pencil },
              { id: 'formulas', label: 'Formulas', icon: Calculator },
              { id: 'quiz', label: 'Exam Drill', icon: GraduationCap },
            ].map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setView(item.id as AppView);
                    window.scrollTo({ top: 0 });
                  }}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#E6F0FF] text-[#0052CC] dark:bg-[#16325C] dark:text-[#7CC4FA]'
                      : 'text-[#475569] hover:bg-[#F5F7FA] hover:text-[#0F172A] dark:text-slate-300 dark:hover:bg-[#15233A] dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Search, Theme Toggle & Print Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center justify-between gap-3 whitespace-nowrap rounded-lg border border-[#C6D4E6] bg-[#F8FAFC] px-3 py-1.5 text-xs text-[#475569] transition-colors hover:border-[#0052CC] hover:text-[#0F172A] dark:border-[#2C446B] dark:bg-[#101B2E] dark:text-slate-300 dark:hover:border-[#5CA3FF] dark:hover:text-white lg:min-w-[180px]"
            >
              <span className="inline-flex items-center gap-2">
                <Search className="h-3.5 w-3.5 text-[#0052CC] dark:text-[#7CC4FA]" />
                <span className="hidden lg:inline">Search topics…</span>
              </span>
              <kbd className="hidden rounded border border-[#CBD5E1] bg-white px-1.5 py-0.5 font-mono-tech text-[10px] text-[#64748B] dark:border-[#2C446B] dark:bg-[#09111E] dark:text-slate-400 sm:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C6D4E6] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#334155] transition-colors hover:border-[#0052CC] hover:text-[#0052CC] dark:border-[#2C446B] dark:bg-[#101B2E] dark:text-slate-200 dark:hover:border-[#5CA3FF] dark:hover:text-[#7CC4FA]"
              title={theme === 'dark' ? 'Switch to Light Drafting Mode' : 'Switch to Dark Oscilloscope Mode'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-300" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#0052CC]" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden rounded-lg border border-[#C6D4E6] bg-white p-1.5 text-[#475569] hover:border-[#0052CC] hover:text-[#0052CC] dark:border-[#2C446B] dark:bg-[#101B2E] dark:text-slate-300 dark:hover:border-[#5CA3FF] dark:hover:text-[#7CC4FA] sm:inline-flex"
              title="Print current view for offline revision"
              aria-label="Print current view"
            >
              <Printer className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile Mode Switcher */}
        <div className="flex gap-1 overflow-x-auto border-t border-[#EDF1F7] px-3 py-1.5 dark:border-[#1F3250] md:hidden">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'module', label: 'Notes' },
            { id: 'diagrams', label: 'Diagrams' },
            { id: 'formulas', label: 'Formulas' },
            { id: 'quiz', label: 'Drill' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setView(item.id as AppView);
                window.scrollTo({ top: 0 });
              }}
              className={`shrink-0 rounded px-2.5 py-1 text-xs font-semibold ${
                view === item.id
                  ? 'bg-[#0052CC] text-white'
                  : 'text-[#475569] dark:text-slate-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <div className="flex w-full">
        {/* Mobile Backdrop */}
        {mobileMenuOpen && (
          <div
            className="no-print fixed inset-0 z-20 bg-[#040914]/60 backdrop-blur-[1px] lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Sticky Left Syllabus Rail */}
        <aside
          className={`no-print fixed inset-y-15 left-0 z-30 w-72 shrink-0 overflow-y-auto border-r border-[#D5DFEC] bg-white px-4 py-5 transition-transform dark:border-[#1F3250] dark:bg-[#0C1627] xl:w-[304px] ${
            mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
          } ${
            sidebarOpen
              ? 'lg:sticky lg:top-15 lg:h-[calc(100vh-3.75rem)] lg:translate-x-0'
              : 'lg:hidden'
          }`}
        >
          {/* Exam Readiness Progress */}
          <div className="mb-5 rounded-lg border border-[#D5DFEC] bg-[#F8FAFC] p-3.5 dark:border-[#1F3250] dark:bg-[#101B2E]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-display font-bold text-[#0F172A] dark:text-slate-100">
                Exam Readiness
              </span>
              <span className="font-mono-tech font-bold text-[#0D9488] dark:text-[#2DD4BF]">
                {masteredIds.length}/{ALL_TOPICS.length} ({masteryPercent}%)
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#DCE3EE] dark:bg-[#1E314E]">
              <div
                className="h-full rounded-full bg-[#0D9488] transition-all duration-300 dark:bg-[#2DD4BF]"
                style={{ width: `${masteryPercent}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-[#475569] dark:text-slate-400">
              Check off each topic as you master its theory, numericals, and diagrams.
            </p>
          </div>

          {/* Syllabus Module Tree */}
          <div className="space-y-4">
            {ALL_MODULES.map((mod) => {
              const isSelectedMod = view === 'module' && activeModuleId === mod.id;
              return (
                <div key={mod.id}>
                  <button
                    type="button"
                    onClick={() => navigateToTopic(mod.id)}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-bold transition-colors ${
                      isSelectedMod
                        ? 'bg-[#0052CC] text-white dark:bg-[#1D6CE0]'
                        : 'text-[#0F172A] hover:bg-[#EDF1F7] dark:text-slate-100 dark:hover:bg-[#15233A]'
                    }`}
                  >
                    <span>
                      {mod.roman}: {mod.title.split(',')[0]}
                    </span>
                    <span
                      className={`font-mono-tech text-[10px] ${
                        isSelectedMod ? 'text-blue-100' : 'text-[#64748B] dark:text-slate-400'
                      }`}
                    >
                      {mod.topics.filter((t) => masteredIds.includes(t.id)).length}/{mod.topics.length}
                    </span>
                  </button>

                  <ul className="ml-2.5 mt-1 space-y-0.5 border-l border-[#DCE3EE] pl-2.5 dark:border-[#1F3250]">
                    {mod.topics.map((topic) => {
                      const done = masteredIds.includes(topic.id);
                      return (
                        <li key={topic.id}>
                          <button
                            type="button"
                            onClick={() => navigateToTopic(mod.id, topic.id)}
                            className="flex w-full items-start gap-2 rounded px-2 py-1.5 text-left text-[12.5px] leading-snug text-[#475569] transition-colors hover:bg-[#F5F7FA] hover:text-[#0052CC] dark:text-slate-400 dark:hover:bg-[#15233A] dark:hover:text-[#7CC4FA]"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                done
                                  ? 'text-[#0D9488] dark:text-[#2DD4BF]'
                                  : 'text-[#CBD5E1] dark:text-[#2D4363]'
                              }`}
                            />
                            <span className={done ? 'font-medium text-[#0F172A] dark:text-slate-100' : ''}>
                              {topic.title}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 xl:px-10 xl:py-8">
          {view === 'overview' && (
            <div className="space-y-10">
              {/* Hero Section */}
              <section className="grid items-center gap-8 xl:grid-cols-12">
                <div className="space-y-4 xl:col-span-5">
                  <div className="inline-flex items-center gap-2 rounded-md border border-[#0052CC]/25 bg-[#E6F0FF] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[#0052CC] dark:border-[#38BDF8]/30 dark:bg-[#102645] dark:text-[#7CC4FA]">
                    BAI502 · Semester V · CIE 50 + SEE 50 (3 Hours)
                  </div>
                  <h1 className="font-display text-3xl font-bold leading-tight text-[#0F172A] dark:text-white sm:text-4xl">
                    Data Communication and Networking Complete Exam Guide
                  </h1>
                  <p className="text-[15px] leading-relaxed text-[#475569] dark:text-slate-300">
                    Every definition, protocol flow, solved numerical, and textbook figure from your attached notes and Forouzan 5E syllabus — paired with interactive 3D engineering benches and pen-ready exam diagrams.
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => navigateToTopic(1)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0052CC] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#003F9E] dark:bg-[#1D6CE0] dark:hover:bg-[#3182F6]"
                    >
                      Start Module I
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setView('diagrams')}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#B8C7DC] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0052CC] hover:text-[#0052CC] dark:border-[#2C446B] dark:bg-[#101B2E] dark:text-slate-100 dark:hover:border-[#5CA3FF] dark:hover:text-[#7CC4FA]"
                    >
                      <Pencil className="h-4 w-4 text-[#0052CC] dark:text-[#7CC4FA]" />
                      All Exam Diagrams
                    </button>
                    <button
                      type="button"
                      onClick={() => setView('quiz')}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#B8C7DC] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0D9488] hover:text-[#0D9488] dark:border-[#2C446B] dark:bg-[#101B2E] dark:text-slate-100 dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF]"
                    >
                      <GraduationCap className="h-4 w-4 text-[#0D9488] dark:text-[#2DD4BF]" />
                      Flashcards &amp; Mock Exam
                    </button>
                  </div>
                </div>

                <div className="xl:col-span-7">
                  <Hero3DWorkbench />
                </div>
              </section>

              {/* Complete 5-Module Syllabus Grid */}
              <section className="space-y-4">
                <div className="border-b border-[#D5DFEC] pb-2.5 dark:border-[#1F3250]">
                  <h2 className="font-display text-xl font-bold text-[#0F172A] dark:text-white">
                    Five-Module BAI502 Syllabus Directory
                  </h2>
                  <p className="text-xs text-[#475569] dark:text-slate-400">
                    Click any module or subtopic to jump directly to its exam-ready notes, 3D interactive bench, and solved numericals.
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
                  {ALL_MODULES.map((mod, idx) => {
                    const doneCount = mod.topics.filter((t) => masteredIds.includes(t.id)).length;
                    const gridSpan =
                      idx < 3
                        ? 'xl:col-span-2'
                        : idx === 4
                        ? 'md:col-span-2 xl:col-span-3'
                        : 'xl:col-span-3';
                    return (
                      <div
                        key={mod.id}
                        className={`flex flex-col justify-between rounded-xl border border-[#C6D4E6] bg-white p-5 transition-colors hover:border-[#0052CC] dark:border-[#1F3250] dark:bg-[#101B2E] dark:hover:border-[#5CA3FF] ${gridSpan}`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="rounded px-2 py-0.5 font-mono-tech text-xs font-bold text-white"
                              style={{ backgroundColor: mod.accentHex }}
                            >
                              {mod.roman} · {mod.hours}
                            </span>
                            <span className="font-mono-tech text-xs text-[#475569] dark:text-slate-400">
                              {doneCount}/{mod.topics.length} mastered
                            </span>
                          </div>
                          <h3 className="mt-2.5 font-display text-lg font-bold text-[#0F172A] dark:text-slate-100">
                            {mod.title}
                          </h3>
                          <p className="mt-1 text-xs text-[#475569] dark:text-slate-400">
                            {mod.textbookChapters}
                          </p>

                          <ul className="mt-3.5 space-y-1.5 border-t border-[#EDF1F7] pt-3 dark:border-[#1F3250]">
                            {mod.topics.map((t) => (
                              <li key={t.id}>
                                <button
                                  type="button"
                                  onClick={() => navigateToTopic(mod.id, t.id)}
                                  className="flex w-full items-center justify-between text-left text-xs text-[#334155] hover:text-[#0052CC] dark:text-slate-300 dark:hover:text-[#7CC4FA]"
                                >
                                  <span>{t.title}</span>
                                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#94A3B8] dark:text-slate-500" />
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          type="button"
                          onClick={() => navigateToTopic(mod.id)}
                          className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#C6D4E6] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#0052CC] hover:bg-[#E6F0FF] hover:text-[#0052CC] dark:border-[#2C446B] dark:bg-[#15233A] dark:text-slate-100 dark:hover:border-[#5CA3FF] dark:hover:bg-[#1A3359] dark:hover:text-[#7CC4FA]"
                        >
                          Open {mod.roman} Study Notes &amp; 3D Lab
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Official Course Outcomes & Lab Components */}
              <section className="grid gap-5 lg:grid-cols-2">
                <div className="rounded-xl border border-[#C6D4E6] bg-white p-5 dark:border-[#1F3250] dark:bg-[#101B2E]">
                  <h3 className="font-display text-base font-bold text-[#0F172A] dark:text-slate-100">
                    Course Outcomes (CO1–CO6)
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#334155] dark:text-slate-300">
                    <li><strong className="dark:text-slate-100">CO1:</strong> Understand the architecture and models of computer networks.</li>
                    <li><strong className="dark:text-slate-100">CO2:</strong> Apply the transmission techniques for Data transfer.</li>
                    <li><strong className="dark:text-slate-100">CO3:</strong> Analysis of bandwidth utilization and error handling techniques.</li>
                    <li><strong className="dark:text-slate-100">CO4:</strong> Illustrate the operations of Channelization, Random Access protocols, and Wired &amp; Wireless LAN.</li>
                    <li><strong className="dark:text-slate-100">CO5:</strong> Summarize the working of 802.11, Cellular Telephony, Bluetooth, IPv4 and IPv6 Addresses.</li>
                    <li><strong className="dark:text-slate-100">CO6:</strong> Evaluate QoS for the communication among wired and wireless LAN.</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-[#C6D4E6] bg-white p-5 dark:border-[#1F3250] dark:bg-[#101B2E]">
                  <h3 className="font-display text-base font-bold text-[#0F172A] dark:text-slate-100">
                    Lab Components (CISCO Packet Tracer / MATLAB / NS3)
                  </h3>
                  <ol className="mt-3 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#334155] dark:text-slate-300">
                    <li>Analyze the performance of various configurations and protocols in LAN.</li>
                    <li>Construct a VLAN and make the PCs communicate among a VLAN.</li>
                    <li>Construct an Inter-VLAN and make the PCs communicate among VLANs.</li>
                    <li>Construct a Wireless LAN and make the PCs communicate wirelessly.</li>
                    <li>Construct a simple LAN and understand the concept and operation of Address Resolution Protocol (ARP).</li>
                  </ol>
                </div>
              </section>
            </div>
          )}

          {view === 'module' && (
            <div>
              {/* Module Banner */}
              <div className="mb-8 rounded-xl border border-[#C6D4E6] bg-white p-6 dark:border-[#1F3250] dark:bg-[#101B2E]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="rounded px-2.5 py-0.5 font-mono-tech text-xs font-bold text-white"
                    style={{ backgroundColor: activeModule.accentHex }}
                  >
                    {activeModule.roman} · {activeModule.hours}
                  </span>
                  <span className="font-mono-tech text-xs text-[#475569] dark:text-slate-400">
                    {activeModule.textbookChapters}
                  </span>
                </div>
                <h1 className="mt-2.5 font-display text-2xl font-bold text-[#0F172A] dark:text-white sm:text-3xl">
                  {activeModule.title}
                </h1>
                <p className="mt-1.5 text-sm text-[#475569] dark:text-slate-300">
                  {activeModule.subtitle}
                </p>

                {/* Quick jump pills within module */}
                <div className="no-print mt-4 flex flex-wrap gap-1.5 border-t border-[#EDF1F7] pt-3.5 dark:border-[#1F3250]">
                  {activeModule.topics.map((t) => (
                    <a
                      key={t.id}
                      href={`#${t.id}`}
                      className="rounded-md border border-[#D5DFEC] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#334155] hover:border-[#0052CC] hover:text-[#0052CC] dark:border-[#2C446B] dark:bg-[#15233A] dark:text-slate-200 dark:hover:border-[#5CA3FF] dark:hover:text-[#7CC4FA]"
                    >
                      {t.title}
                    </a>
                  ))}
                </div>
              </div>

              {/* Render All Topics in Active Module */}
              <div>
                {activeModule.topics.map((topic) => (
                  <TopicRenderer
                    key={topic.id}
                    topic={topic}
                    isMastered={masteredIds.includes(topic.id)}
                    onToggleMastered={toggleMastered}
                  />
                ))}
              </div>

              {/* Next / Previous Module Footer */}
              <div className="no-print mt-8 flex items-center justify-between gap-4">
                {activeModuleId > 1 ? (
                  <button
                    type="button"
                    onClick={() => navigateToTopic(activeModuleId - 1)}
                    className="rounded-lg border border-[#C6D4E6] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] hover:border-[#0052CC] dark:border-[#2C446B] dark:bg-[#101B2E] dark:text-slate-100 dark:hover:border-[#5CA3FF]"
                  >
                    ← Previous: Module {['', 'I', 'II', 'III', 'IV', 'V'][activeModuleId - 1]}
                  </button>
                ) : (
                  <div />
                )}
                {activeModuleId < 5 && (
                  <button
                    type="button"
                    onClick={() => navigateToTopic(activeModuleId + 1)}
                    className="rounded-lg bg-[#0052CC] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#003F9E] dark:bg-[#1D6CE0] dark:hover:bg-[#3182F6]"
                  >
                    Next: Module {['', 'I', 'II', 'III', 'IV', 'V'][activeModuleId + 1]} →
                  </button>
                )}
              </div>
            </div>
          )}

          {view === 'diagrams' && <ExamDiagramsGallery />}
          {view === 'formulas' && <FormulaSheetView />}
          {view === 'quiz' && <ExamQuizView />}
        </main>
      </div>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectTopic={(modId, topicId) => navigateToTopic(modId, topicId)}
      />
    </div>
  );
};

export default App;
