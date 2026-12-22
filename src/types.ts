export type LabId =
  | 'topology-osi'
  | 'impairment'
  | 'modulation'
  | 'mux-switch'
  | 'error-control'
  | 'mac-ip-subnet'
  | 'wireless-satellite';

export interface FormulaItem {
  label: string;
  latex: string;
  where?: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface StructuredNoteItem {
  badge?: string;
  title: string;
  meta?: string;
  summary?: string;
  points: string[];
}

export interface SolvedNumerical {
  id: string;
  title: string;
  problem: string;
  given?: string[];
  steps: { text: string; latex?: string }[];
  answer: string;
}

export interface DiagramRef {
  id: string;
  figureCode: string;
  title: string;
  examChecklist: string[];
  marksHint?: string;
}

export interface TopicSection {
  id: string;
  moduleId: number;
  title: string;
  syllabusRef: string;
  summary: string;
  keyDefinitions?: { term: string; definition: string }[];
  blocks: {
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    orderedList?: string[];
    items?: StructuredNoteItem[];
    formulas?: FormulaItem[];
    table?: ComparisonTable;
    callout?: { kind: 'exam' | 'note' | 'warning'; title: string; text: string };
    diagrams?: DiagramRef[];
  }[];
  diagrams?: DiagramRef[];
  numericals?: SolvedNumerical[];
  labId?: LabId;
  examQuestions?: string[];
}

export interface ModuleMeta {
  id: number;
  roman: string;
  title: string;
  subtitle: string;
  hours: string;
  textbookChapters: string;
  accentHex: string;
  topics: TopicSection[];
}

export interface FlashcardItem {
  id: string;
  moduleId: number;
  front: string;
  back: string;
  formula?: string;
}

export interface ExamPracticeQuestion {
  id: string;
  moduleId: number;
  marks: number;
  question: string;
  keyPoints: string[];
  diagramToDraw?: string;
  formula?: string;
}
