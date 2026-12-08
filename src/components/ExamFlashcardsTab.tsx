import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Eye,
  EyeOff,
  FileText,
  Layers,
  Printer,
  RotateCcw,
  Shuffle,
  Volume2,
  XCircle,
} from 'lucide-react';
import { pickText } from '../types/study';
import type { FlashcardItem, LanguageMode, StudyPack } from '../types/study';
import { evaluateQuiz } from '../utils/offlineEngine';

interface ExamFlashcardsTabProps {
  studyPack: StudyPack;
  languageMode: LanguageMode;
}

type ExamSubView = 'flashcards' | 'quiz' | 'paper';

export const ExamFlashcardsTab: React.FC<ExamFlashcardsTabProps> = ({
  studyPack,
  languageMode,
}) => {
  const [subView, setSubView] = useState<ExamSubView>('flashcards');

  // Flashcard State
  const [cards, setCards] = useState<FlashcardItem[]>(studyPack.flashcards);
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quiz State
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showFinalReport, setShowFinalReport] = useState(false);

  // Paper State
  const [showAnswerKey, setShowAnswerKey] = useState(true);

  useEffect(() => {
    setCards(studyPack.flashcards);
    setCardIndex(0);
    setIsFlipped(false);
    setAnswers({});
    setShowFinalReport(false);
  }, [studyPack.id, studyPack.flashcards]);

  const currentCard = cards[cardIndex] ?? cards[0];

  const evaluation = useMemo(
    () => evaluateQuiz(studyPack.mcqs, answers),
    [studyPack.mcqs, answers]
  );

  const handleNextCard = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleShuffleCards = () => {
    setIsFlipped(false);
    const shuffled = [...cards];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setCards(shuffled);
    setCardIndex(0);
  };

  const speakCard = (card: FlashcardItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const text = `${card.term}. ${card.hindiTitle}. ${pickText(card.explanation, languageMode)}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'hi-IN';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  };

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (answers[questionId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setShowFinalReport(false);
  };

  const handlePrintPaper = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Sub-tool Switcher (Hidden in Print) */}
      <section className="no-print rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900">
              Instant Exam Paper &amp; Active Recall Lab
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
              {studyPack.title} · {studyPack.classLevel} · 100% Offline-Capable Self-Test Engine
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Exam & Flashcard Modes"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={subView === 'flashcards'}
              onClick={() => setSubView('flashcards')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                subView === 'flashcards'
                  ? 'bg-white text-[#1E3A8A] shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>3D Flashcards ({cards.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subView === 'quiz'}
              onClick={() => setSubView('quiz')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                subView === 'quiz'
                  ? 'bg-white text-[#1E3A8A] shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              <span>10-Q MCQ Quiz</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subView === 'paper'}
              onClick={() => setSubView('paper')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                subView === 'paper'
                  ? 'bg-white text-[#1E3A8A] shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>20-Mark PDF Paper</span>
            </button>
          </div>
        </div>
      </section>

      {/* SUB-VIEW 1: 3D FLIP FLASHCARDS */}
      {subView === 'flashcards' && currentCard && (
        <section aria-label="3D Flip Flashcards" className="no-print mx-auto max-w-2xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium text-slate-600">
            <span className="font-mono tabular-nums font-semibold text-[#1E3A8A]">
              Card {cardIndex + 1} / {cards.length}
            </span>
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline text-xs text-slate-500">
                Click card to flip English ↔ Hindi
              </span>
              <button
                type="button"
                onClick={(e) => speakCard(currentCard, e)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#059669] px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Listen Pronunciation</span>
              </button>
            </div>
          </div>

          {/* 3D Flip Interactive Button Surface */}
          <div className="flashcard-scene h-[310px] sm:h-[320px] w-full">
            <button
              type="button"
              onClick={() => setIsFlipped((f) => !f)}
              aria-label={`Flashcard ${cardIndex + 1}: ${currentCard.term}. Press to flip.`}
              className={`flashcard-inner block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-2xl ${
                isFlipped ? 'is-flipped' : ''
              }`}
            >
              {/* FRONT FACE */}
              <div className="flashcard-face flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>English NCERT Term</span>
                  <span className="font-mono text-[#1E3A8A]">{studyPack.subject}</span>
                </div>

                <div className="text-center space-y-2.5 my-auto">
                  <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E3A8A]">
                    {currentCard.term}
                  </p>
                  <p className="font-mono text-xs sm:text-sm text-slate-500">
                    Pronunciation: {currentCard.phonetic}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-slate-500">
                  <span>Tap anywhere on card to reveal Hindi meaning</span>
                  <span className="text-[#1E3A8A]">Flip →</span>
                </div>
              </div>

              {/* BACK FACE */}
              <div className="flashcard-face flashcard-back flex flex-col justify-between rounded-2xl border border-indigo-200 bg-indigo-50/50 p-6 sm:p-8 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#1E3A8A]">{currentCard.term}</p>
                    <p className="text-lg font-bold text-slate-900">{currentCard.hindiTitle}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#1E3A8A]">Flip back →</span>
                </div>

                <p className="my-auto text-sm sm:text-base leading-relaxed text-slate-800">
                  {pickText(currentCard.explanation, languageMode)}
                </p>

                <div className="rounded-lg border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-900">
                  <span className="font-bold">Board Exam Tip: </span>
                  {pickText(currentCard.examTip, languageMode)}
                </div>
              </div>
            </button>
          </div>

          {/* Flashcard Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrevCard}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={handleShuffleCards}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Shuffle className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
              <span>Shuffle Deck</span>
            </button>

            <button
              type="button"
              onClick={handleNextCard}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-900"
            >
              <span>Next Card</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* SUB-VIEW 2: 10-QUESTION INTERACTIVE MCQ QUIZ */}
      {subView === 'quiz' && (
        <section aria-label="10-Question Interactive MCQ Quiz" className="no-print space-y-5">
          {/* Progress & Scorecard Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">Live Self-Test Progress</p>
              <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                Score: <span className="text-[#059669]">{evaluation.score}</span> / {evaluation.total}
                <span className="ml-3 text-sm font-medium text-slate-500">
                  ({evaluation.answeredCount} of {evaluation.total} answered)
                </span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowFinalReport(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-indigo-900"
              >
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                <span>View Scorecard &amp; Weak Areas</span>
              </button>
              <button
                type="button"
                onClick={handleResetQuiz}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Retake Quiz</span>
              </button>
            </div>
          </div>

          {/* Final Scorecard & Weak Area Diagnosis Panel */}
          {(showFinalReport || evaluation.answeredCount === evaluation.total) && (
            <div
              data-testid="quiz-scorecard"
              className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-[#1E3A8A]">Diagnostic Scorecard</p>
                  <p className="mt-1 text-2xl font-extrabold font-mono text-slate-900 tabular-nums">
                    {evaluation.score} / {evaluation.total} ({evaluation.percentage}%)
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {pickText(evaluation.gradeLabel, languageMode)}
                  </p>
                </div>
              </div>

              {evaluation.weakAreas.length > 0 ? (
                <div className="border-t border-indigo-200/70 pt-3">
                  <p className="text-xs font-bold text-slate-800">
                    Weak-Area Diagnosis (Revise these sub-topics first):
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {evaluation.weakAreas.map((area) => (
                      <div
                        key={area.topicTag}
                        className="flex items-center justify-between rounded-lg border border-amber-200 bg-white px-3 py-2 text-xs"
                      >
                        <span className="font-semibold text-slate-800">{area.topicTag}</span>
                        <span className="font-mono font-semibold text-[#D97706] tabular-nums">
                          {area.missedCount}/{area.totalCount} missed
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-sm font-semibold text-[#059669]">
                  Zero weak areas detected — 100% accuracy achieved!
                </p>
              )}
            </div>
          )}

          {/* 10 Questions List */}
          <div className="space-y-4">
            {studyPack.mcqs.map((q, qIdx) => {
              const chosen = answers[q.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = isAnswered && chosen === q.correctIndex;

              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm sm:text-base font-bold text-slate-900">
                      <span className="mr-2 font-mono text-[#1E3A8A] tabular-nums">
                        Q{qIdx + 1}.
                      </span>
                      {pickText(q.question, languageMode)}
                    </p>
                    <span className="shrink-0 text-xs font-medium text-slate-500">
                      {q.topicTag}
                    </span>
                  </div>

                  <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const isThisSelected = chosen === optIdx;
                      const isRightOption = optIdx === q.correctIndex;

                      let btnStyle =
                        'border-slate-200 bg-[#F8FAFC] text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40';
                      if (isAnswered) {
                        if (isRightOption) {
                          btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                        } else if (isThisSelected) {
                          btnStyle = 'border-rose-500 bg-rose-50 text-rose-950 font-semibold';
                        } else {
                          btnStyle = 'border-slate-200 bg-white text-slate-500 opacity-75';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${btnStyle}`}
                        >
                          <span>
                            <span className="mr-2 font-mono text-xs font-bold">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            {pickText(opt, languageMode)}
                          </span>
                          {isAnswered && isRightOption && (
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-[#059669]"
                              aria-hidden="true"
                            />
                          )}
                          {isAnswered && isThisSelected && !isRightOption && (
                            <XCircle
                              className="h-4 w-4 shrink-0 text-rose-600"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-3.5 rounded-lg border p-3 text-xs sm:text-sm ${
                        isCorrect
                          ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                          : 'border-rose-200 bg-rose-50/70 text-rose-950'
                      }`}
                    >
                      <span className="font-bold">
                        {isCorrect ? 'Correct! ' : 'Incorrect — Explanation: '}
                      </span>
                      {pickText(q.explanation, languageMode)}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* SUB-VIEW 3: PRINTABLE 20-MARK BOARD PRACTICE PAPER */}
      {subView === 'paper' && (
        <section aria-label="Printable 20-Mark Board Practice Test Paper" className="space-y-4">
          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-2xs">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowAnswerKey((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {showAnswerKey ? (
                  <>
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                    <span>Hide Answer Key</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>Show Answer Key</span>
                  </>
                )}
              </button>
            </div>
            <button
              type="button"
              onClick={handlePrintPaper}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-900"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print / Save Official Test Paper PDF</span>
            </button>
          </div>

          {/* Printable Formal Exam Paper Sheet */}
          <div className="print-only-paper rounded-xl border border-slate-200 bg-white p-6 sm:p-10 shadow-2xs">
            {/* Official Paper Header */}
            <div className="border-b-2 border-slate-900 pb-4 text-center">
              <p className="text-xs font-bold tracking-wider text-slate-600">
                GYANDRISHTI AI — BOARD PATTERN PRACTICE EXAMINATION
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900">
                {studyPack.classLevel} · {studyPack.subject} — {studyPack.title}
              </h2>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 font-mono text-xs font-semibold text-slate-700 tabular-nums">
                <span>Time Allowed: {studyPack.paper.timeMinutes} Minutes</span>
                <span>Student Name: ________________________</span>
                <span>Maximum Marks: {studyPack.paper.totalMarks}</span>
              </div>
            </div>

            {/* Section A: 5 x 1 = 5 Marks */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                <h3 className="text-sm font-bold text-slate-900">
                  Section A — Multiple Choice Questions
                </h3>
                <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                  5 × 1 = 5 Marks
                </span>
              </div>
              <ol className="space-y-3.5 text-sm text-slate-800">
                {studyPack.paper.sectionA.map((item, idx) => (
                  <li key={idx} className="print-break-avoid">
                    <p className="font-semibold text-slate-900">
                      {idx + 1}. {pickText(item.question, languageMode)}
                    </p>
                    <div className="mt-1.5 grid grid-cols-2 gap-x-4 gap-y-1 pl-4 text-xs sm:text-sm text-slate-700">
                      {item.options.map((opt, oIdx) => (
                        <span key={oIdx}>{pickText(opt, languageMode)}</span>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Section B: 3 x 2 = 6 Marks */}
            <div className="mt-7 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                <h3 className="text-sm font-bold text-slate-900">
                  Section B — Short Answer Questions (30–50 words)
                </h3>
                <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                  3 × 2 = 6 Marks
                </span>
              </div>
              <ol start={6} className="space-y-3 text-sm text-slate-800">
                {studyPack.paper.sectionB.map((item, idx) => (
                  <li
                    key={idx}
                    className="print-break-avoid flex items-start justify-between gap-4"
                  >
                    <p>
                      <span className="font-semibold text-slate-900">{idx + 6}. </span>
                      {pickText(item.question, languageMode)}
                    </p>
                    <span className="shrink-0 font-mono text-xs font-semibold text-slate-600 tabular-nums">
                      [{item.marks}]
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Section C: Long Answer (4 + 5 = 9 Marks) */}
            <div className="mt-7 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                <h3 className="text-sm font-bold text-slate-900">
                  Section C — Long Answer &amp; Analytical Questions
                </h3>
                <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                  4 + 5 = 9 Marks
                </span>
              </div>
              <ol start={9} className="space-y-3 text-sm text-slate-800">
                {studyPack.paper.sectionC.map((item, idx) => (
                  <li
                    key={idx}
                    className="print-break-avoid flex items-start justify-between gap-4"
                  >
                    <p>
                      <span className="font-semibold text-slate-900">{idx + 9}. </span>
                      {pickText(item.question, languageMode)}
                    </p>
                    <span className="shrink-0 font-mono text-xs font-semibold text-slate-600 tabular-nums">
                      [{item.marks}]
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Answer Key & Marking Scheme */}
            {showAnswerKey && (
              <div className="mt-8 border-t-2 border-dashed border-slate-300 pt-6 space-y-4">
                <h3 className="text-sm font-bold text-[#1E3A8A]">
                  Official Model Answer Key &amp; Marking Hints
                </h3>
                <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                  <p>
                    <strong className="text-slate-900">Section A (MCQs): </strong>
                    {studyPack.paper.sectionA
                      .map((item, idx) => `Q${idx + 1}: ${item.correctLabel}`)
                      .join('  ·  ')}
                  </p>
                  {studyPack.paper.sectionB.map((item, idx) => (
                    <p key={idx} className="print-break-avoid">
                      <strong className="text-slate-900">Q{idx + 6} ({item.marks}M): </strong>
                      {pickText(item.modelAnswer, languageMode)}
                    </p>
                  ))}
                  {studyPack.paper.sectionC.map((item, idx) => (
                    <p key={idx} className="print-break-avoid">
                      <strong className="text-slate-900">Q{idx + 9} ({item.marks}M): </strong>
                      {pickText(item.modelAnswer, languageMode)}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
