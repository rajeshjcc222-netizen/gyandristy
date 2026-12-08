import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookMarked,
  Camera,
  CheckCircle2,
  Cpu,
  FileText,
  GraduationCap,
  Lightbulb,
  Loader2,
  RotateCcw,
  ScanSearch,
  Sparkles,
  Sprout,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SAMPLE_LIST } from '../data/ncertSamples';
import { pickText } from '../types/study';
import type { EngineMode, LanguageMode, StudyPack } from '../types/study';
import { RichText } from './RichText';

interface SnapExplainTabProps {
  studyPack: StudyPack;
  languageMode: LanguageMode;
  engineMode: EngineMode;
  serverAiConfigured: boolean;
  uploadedImagePreview: string | null;
  inputText: string;
  isAnalyzing: boolean;
  errorMessage: string | null;
  onImageSelect: (file: File | null) => void;
  onInputTextChange: (text: string) => void;
  onLoadSample: (sampleId: string) => void;
  onAnalyze: (forceOffline?: boolean) => void;
  onSendToMindMap: () => void;
}

export const SnapExplainTab: React.FC<SnapExplainTabProps> = ({
  studyPack,
  languageMode,
  engineMode,
  serverAiConfigured,
  uploadedImagePreview,
  inputText,
  isAnalyzing,
  errorMessage,
  onImageSelect,
  onInputTextChange,
  onLoadSample,
  onAnalyze,
  onSendToMindMap,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Stop speech when study pack or language changes
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [studyPack.id, languageMode]);

  const activePreviewUrl = uploadedImagePreview ?? studyPack.sampleImageUrl ?? null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (file) onImageSelect(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    }
  };

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setAudioNotice('Audio narration is not supported in this browser.');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    setAudioNotice(null);
    const narration = [
      studyPack.title,
      ...studyPack.deepSteps.map(
        (step) =>
          `${pickText(step.heading, languageMode)}. ${pickText(step.detail, languageMode).replace(/\*\*/g, '')}`
      ),
    ].join('. ');

    const utterance = new SpeechSynthesisUtterance(narration);
    utterance.lang = 'hi-IN';
    utterance.rate = 0.95;

    const voices = window.speechSynthesis.getVoices();
    const hindiVoice = voices.find((v) => v.lang.toLowerCase().startsWith('hi'));
    if (hindiVoice) {
      utterance.voice = hindiVoice;
    }

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => {
      setIsSpeaking(false);
      setAudioNotice('Could not play browser speech audio on this device.');
    };

    window.speechSynthesis.cancel();
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* LEFT COLUMN: Textbook Scanner, Text Input & 1-Click NCERT Samples */}
      <section
        aria-label="Textbook Input Scanner"
        className="space-y-5 lg:col-span-5 lg:sticky lg:top-20"
      >
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h1 className="text-lg font-bold text-slate-900">Snap &amp; Deep Explain</h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Upload NCERT photo or paste any English paragraph
              </p>
            </div>
            <span className="font-mono text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
              {studyPack.classLevel}
            </span>
          </div>

          {/* Camera & Photo Upload Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`mt-4 rounded-xl border border-dashed transition-colors ${
              isDragging
                ? 'border-[#1E3A8A] bg-indigo-50/50'
                : 'border-slate-300 bg-[#F8FAFC]'
            }`}
          >
            <input
              ref={fileInputRef}
              id="textbook-photo-input"
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="sr-only"
            />

            {activePreviewUrl ? (
              <div className="p-3">
                <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-white">
                  <img
                    src={activePreviewUrl}
                    alt={`NCERT textbook preview for ${studyPack.title}`}
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] max-h-64 w-full object-cover bg-white"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-medium text-slate-600">
                    {uploadedImagePreview
                      ? 'Uploaded textbook photo ready'
                      : `Sample NCERT diagram · ${studyPack.subject}`}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Change Photo</span>
                    </button>
                    {uploadedImagePreview && (
                      <button
                        type="button"
                        onClick={() => {
                          onImageSelect(null);
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                        className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center px-4 py-8 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-[#1E3A8A]">
                  <Upload className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-sm font-semibold text-slate-900">
                  Snap Textbook Page or Drop Photo
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Supports NCERT diagrams, formulas, and handwritten notes (JPG, PNG)
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
                >
                  <Camera className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                  <span>Open Camera / Choose Photo</span>
                </button>
              </div>
            )}
          </div>

          {/* Optional Text / Paragraph Input */}
          <div className="mt-4">
            <label
              htmlFor="ncert-paragraph-input"
              className="block text-xs font-semibold text-slate-700"
            >
              Paste English NCERT Paragraph, Formula, or Question (Optional)
            </label>
            <textarea
              id="ncert-paragraph-input"
              rows={4}
              value={inputText}
              onChange={(e) => onInputTextChange(e.target.value)}
              placeholder="Example: Ohm's Law states that V = I * R at constant temperature. Compare Ohmic vs Non-Ohmic conductors..."
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
            />
          </div>

          {/* Honest Error Banner if Live AI fails or isn't configured */}
          {errorMessage && (
            <div
              role="alert"
              className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                <div className="space-y-2">
                  <p className="font-medium leading-relaxed">{errorMessage}</p>
                  <button
                    type="button"
                    onClick={() => onAnalyze(true)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#D97706] px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700"
                  >
                    <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Analyze Now with Smart Offline Engine</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Primary CTA */}
          <button
            type="button"
            disabled={isAnalyzing}
            onClick={() => onAnalyze(false)}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-3 text-sm font-semibold text-white shadow-2xs transition-colors hover:bg-indigo-900 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Analyzing NCERT Concept...</span>
              </>
            ) : (
              <>
                <ScanSearch className="h-4 w-4" aria-hidden="true" />
                <span>Scan &amp; Deeply Explain Page</span>
              </>
            )}
          </button>

          <p className="mt-2.5 text-center text-xs text-slate-500">
            Active Engine:{' '}
            <span
              className={
                engineMode === 'live' && serverAiConfigured
                  ? 'font-semibold text-[#059669]'
                  : 'font-semibold text-[#B45309]'
              }
            >
              {engineMode === 'live' && serverAiConfigured
                ? 'Gemini Vision Live (Multimodal OCR)'
                : engineMode === 'live'
                ? 'Gemini Vision (Server Key Pending)'
                : 'Smart Offline Engine (Zero-Data NCERT Parser)'}
            </span>
          </p>
        </div>

        {/* 1-Click Sample NCERT Loaders */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              1-Click NCERT Textbook Samples
            </h2>
            <span className="text-xs text-slate-500">Works 100% offline</span>
          </div>
          <div className="mt-3 space-y-2">
            {SAMPLE_LIST.map((sample) => {
              const isSelected = studyPack.id === sample.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => onLoadSample(sample.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                    isSelected
                      ? 'border-[#1E3A8A] bg-indigo-50/70'
                      : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">{sample.badge}</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 truncate">
                      {sample.label}
                    </p>
                    <p className="text-xs text-slate-600 truncate">{sample.hindiLabel}</p>
                  </div>
                  {isSelected ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E3A8A]" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* RIGHT COLUMN: 4 Structured Explanation Cards */}
      <section aria-label="Deep Concept Breakdown" className="space-y-5 lg:col-span-7">
        {/* Concept Banner Summary */}
        <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-2xs">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>{studyPack.classLevel}</span>
              <span aria-hidden="true">·</span>
              <span>{studyPack.subject}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#059669]">
                {studyPack.sourceType === 'live-ai'
                  ? 'Analyzed by Gemini Vision'
                  : studyPack.sourceType === 'sample'
                  ? 'Verified NCERT Sample Pack'
                  : 'Smart Offline NLP Analysis'}
              </span>
            </div>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
              {studyPack.title}
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">{studyPack.hindiSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onSendToMindMap}
            className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-[#1E3A8A] transition-colors hover:bg-indigo-100 whitespace-nowrap shrink-0"
          >
            <span>Send to Mind-Map Studio</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* CARD 1: Extracted Content & Diagram Reader */}
        <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#1E3A8A]">
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>01. Extracted Content &amp; Diagram Reader (पन्ने का सार)</span>
            </h3>
          </div>
          <div className="p-5 space-y-4">
            <p className="text-[15px] leading-relaxed text-slate-700">
              {pickText(studyPack.extracted.summary, languageMode)}
            </p>
            <p className="rounded-lg bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-700 border border-slate-200/80">
              <span className="font-semibold text-slate-900">Diagram &amp; Key Reading: </span>
              {pickText(studyPack.extracted.diagramNotes, languageMode)}
            </p>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500">Detected NCERT Terms</p>
              <p className="text-sm font-medium text-slate-800 leading-relaxed">
                {studyPack.extracted.detectedTerms.join('  ·  ')}
              </p>
            </div>
            {studyPack.extracted.formulas.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-500">Detected Formulas &amp; Equations</p>
                <div className="space-y-1.5">
                  {studyPack.extracted.formulas.map((f, idx) => (
                    <div
                      key={idx}
                      className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-xs sm:text-sm font-medium text-[#1E3A8A]"
                    >
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>

        {/* CARD 2: Step-by-Step Deep Explanation + Hindi Audio Playback */}
        <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-100 bg-emerald-50/60 px-5 py-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#065F46]">
              <Lightbulb className="h-4 w-4 text-[#059669]" aria-hidden="true" />
              <span>02. Step-by-Step Deep Explanation (सरल भाषा में गहराई से समझें)</span>
            </h3>
            <button
              type="button"
              onClick={handleToggleSpeech}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isSpeaking
                  ? 'bg-rose-600 text-white hover:bg-rose-700'
                  : 'bg-[#059669] text-white hover:bg-emerald-700'
              }`}
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Stop Hindi Audio</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Listen in Hindi</span>
                </>
              )}
            </button>
          </div>
          <div className="p-5">
            {audioNotice && (
              <p className="mb-3 text-xs font-medium text-amber-700">{audioNotice}</p>
            )}
            <ol className="divide-y divide-slate-100">
              {studyPack.deepSteps.map((step, idx) => (
                <li key={idx} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-indigo-50 font-mono text-xs font-bold text-[#1E3A8A] tabular-nums">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-bold text-slate-900">
                        {pickText(step.heading, languageMode)}
                      </p>
                      <p className="text-[15px] leading-relaxed text-slate-700">
                        <RichText text={pickText(step.detail, languageMode)} />
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </article>

        {/* CARD 3: Real-Life Desi Analogy */}
        <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
          <div className="flex items-center justify-between border-b border-amber-100 bg-amber-50/70 px-5 py-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#92400E]">
              <Sprout className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
              <span>03. Real-Life Desi Analogy (देसी और रोज़मर्रा का उदाहरण)</span>
            </h3>
          </div>
          <div className="p-5 space-y-4">
            <p className="text-base font-bold text-slate-900">
              {pickText(studyPack.desiAnalogy.title, languageMode)}
            </p>
            <p className="text-[15px] leading-relaxed text-slate-700">
              <RichText text={pickText(studyPack.desiAnalogy.story, languageMode)} />
            </p>
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold text-slate-600">
                    <th className="px-4 py-2.5">NCERT Scientific Term</th>
                    <th className="px-4 py-2.5">Everyday Rural / Daily Life Match</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {studyPack.desiAnalogy.mapping.map((row, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-2.5 font-semibold text-[#1E3A8A]">{row.concept}</td>
                      <td className="px-4 py-2.5 text-slate-700">
                        {pickText(row.everyday, languageMode)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </article>

        {/* CARD 4: Board Exam Corner */}
        <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
          <div className="flex items-center justify-between border-b border-indigo-100 bg-indigo-50/60 px-5 py-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#1E3A8A]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>04. Board Exam Corner (महत्वपूर्ण सूत्र और संभावित प्रश्न)</span>
            </h3>
          </div>
          <div className="p-5 space-y-5">
            {/* Key Formulas */}
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-500">Must-Remember Board Formulas</p>
              {studyPack.examCorner.formulas.map((f, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5"
                >
                  <p className="text-xs font-bold text-slate-900">{f.name}</p>
                  <p className="mt-1 overflow-x-auto font-mono text-sm font-semibold text-[#1E3A8A]">
                    {f.expression}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {pickText(f.note, languageMode)}
                  </p>
                </div>
              ))}
            </div>

            {/* 2-Mark Questions */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-500">
                High-Probability 2-Mark Board Questions
              </p>
              {studyPack.examCorner.twoMarkQuestions.map((qa, idx) => (
                <div key={idx} className="space-y-1.5 border-t border-slate-100 pt-3 first:border-t-0 first:pt-0">
                  <p className="text-sm font-bold text-slate-900">
                    {pickText(qa.question, languageMode)}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-700">
                    <span className="font-semibold text-[#059669]">Model Answer: </span>
                    {pickText(qa.answer, languageMode)}
                  </p>
                </div>
              ))}
            </div>

            {/* 5-Mark Long Question */}
            <div className="rounded-lg border border-indigo-200/80 bg-indigo-50/40 p-4 space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A]">
                <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                <span>5-Mark Long Board Question &amp; Structure</span>
              </p>
              <p className="text-sm font-bold text-slate-900">
                {pickText(studyPack.examCorner.fiveMarkQuestion.question, languageMode)}
              </p>
              <p className="text-sm leading-relaxed text-slate-700">
                {pickText(studyPack.examCorner.fiveMarkQuestion.answer, languageMode)}
              </p>
            </div>

            {/* Footer Action to Mind-Map Studio */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <p className="text-xs text-slate-500">
                Next step: Visualize this concept as an interactive 5-branch tree
              </p>
              <button
                type="button"
                onClick={onSendToMindMap}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-900"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Send to Mind-Map Studio →</span>
              </button>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
};
