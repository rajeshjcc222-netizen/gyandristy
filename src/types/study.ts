export type ClassLevel = 'Class 9' | 'Class 10' | 'Class 11' | 'Class 12';

export type LanguageMode = 'hinglish' | 'hindi';

export type EngineMode = 'live' | 'offline';

export type TabId = 'explain' | 'mindmap' | 'exam' | 'career';

export interface BilingualText {
  hinglish: string;
  hindi: string;
}

export interface DeepStep {
  heading: BilingualText;
  detail: BilingualText;
  keyTerm: string;
}

export interface AnalogyMapping {
  concept: string;
  everyday: BilingualText;
}

export interface FormulaItem {
  name: string;
  expression: string;
  note: BilingualText;
}

export interface ExamQA {
  question: BilingualText;
  answer: BilingualText;
  marks: number;
}

export type MindMapBranchId = 'definition' | 'components' | 'process' | 'example' | 'traps';

export type MindMapColorKey = 'blue' | 'emerald' | 'amber' | 'violet' | 'rose';

export interface MindMapBranch {
  id: MindMapBranchId;
  title: string;
  hindiTitle: string;
  colorKey: MindMapColorKey;
  summary: BilingualText;
  points: BilingualText[];
}

export interface ComparisonRow {
  aspect: BilingualText;
  left: BilingualText;
  right: BilingualText;
}

export interface ComparisonMatrix {
  title: BilingualText;
  leftHeader: string;
  rightHeader: string;
  rows: ComparisonRow[];
}

export interface FlashcardItem {
  id: string;
  term: string;
  hindiTitle: string;
  phonetic: string;
  explanation: BilingualText;
  examTip: BilingualText;
}

export interface McqQuestion {
  id: string;
  topicTag: string;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export interface PracticePaperSectionAItem {
  question: BilingualText;
  options: BilingualText[];
  correctLabel: string;
}

export interface PracticePaperWrittenItem {
  question: BilingualText;
  marks: number;
  modelAnswer: BilingualText;
}

export interface PracticePaper {
  totalMarks: number;
  timeMinutes: number;
  sectionA: PracticePaperSectionAItem[];
  sectionB: PracticePaperWrittenItem[];
  sectionC: PracticePaperWrittenItem[];
}

export interface StudyPack {
  id: string;
  title: string;
  hindiSubtitle: string;
  subject: string;
  classLevel: ClassLevel;
  sourceType: 'sample' | 'live-ai' | 'offline-nlp';
  sampleImageUrl?: string;
  sampleSourceText?: string;
  extracted: {
    summary: BilingualText;
    detectedTerms: string[];
    formulas: string[];
    diagramNotes: BilingualText;
  };
  deepSteps: DeepStep[];
  desiAnalogy: {
    title: BilingualText;
    story: BilingualText;
    mapping: AnalogyMapping[];
  };
  examCorner: {
    formulas: FormulaItem[];
    twoMarkQuestions: ExamQA[];
    fiveMarkQuestion: ExamQA;
  };
  mindMap: {
    centerLabel: string;
    centerSublabel: BilingualText;
    branches: MindMapBranch[];
  };
  comparison: ComparisonMatrix;
  flashcards: FlashcardItem[];
  mcqs: McqQuestion[];
  paper: PracticePaper;
}

export interface QuizEvaluation {
  score: number;
  total: number;
  percentage: number;
  answeredCount: number;
  gradeLabel: BilingualText;
  weakAreas: Array<{
    topicTag: string;
    missedCount: number;
    totalCount: number;
  }>;
}

export function pickText(text: BilingualText, mode: LanguageMode): string {
  return mode === 'hindi' ? text.hindi : text.hinglish;
}
