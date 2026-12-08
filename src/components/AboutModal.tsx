import React, { useEffect } from 'react';
import { Award, BookOpenCheck, Cpu, Globe, Layers, X } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-semibold text-[#1E3A8A]">
              Next-Gen Innovators Challenge 2.0 (NIC 2.0)
            </p>
            <h2
              id="about-modal-title"
              className="mt-1 text-xl sm:text-2xl font-bold text-slate-900"
            >
              GyanDrishti AI (ज्ञानदृष्टि AI)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Developed Solo by <strong className="text-slate-900">Prince Vishwakarma</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close About dialog"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-700">
          <section>
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Globe className="h-4 w-4 text-[#1E3A8A]" aria-hidden="true" />
              Problem Statement
            </h3>
            <p className="mt-2">
              Millions of Class 9–12 students from Indian rural and Hindi/state-board schools face a
              steep language cliff when transitioning to English-medium NCERT textbooks and
              competitive STEM syllabi. Dense English paragraphs, unannotated diagrams, and expensive
              coaching apps push students toward rote memorization rather than conceptual mastery.
            </p>
          </section>

          <section>
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Layers className="h-4 w-4 text-[#059669]" aria-hidden="true" />
              4-Module Interconnected Architecture
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <p className="font-semibold text-slate-900">1. Snap &amp; Deep Explain</p>
                <p className="mt-1 text-xs text-slate-600">
                  Multimodal textbook page analysis producing bilingual Hinglish/Pure Hindi steps,
                  Hindi audio narration, rural Desi analogies, and 2-mark / 5-mark Board Q&amp;As.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <p className="font-semibold text-slate-900">2. Visual Mind-Map Studio</p>
                <p className="mt-1 text-xs text-slate-600">
                  Interactive 5-branch SVG concept tree, automatic Comparison Matrix table, and
                  1-click Canvas PNG download for phone gallery revision.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <p className="font-semibold text-slate-900">3. Offline Exam &amp; Flashcards</p>
                <p className="mt-1 text-xs text-slate-600">
                  3D active-recall flashcards, 10-question diagnostic MCQ quiz with weak-area
                  scoring, and a printable 20-mark board practice paper PDF.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <p className="font-semibold text-slate-900">4. Career &amp; Free Skill GPS</p>
                <p className="mt-1 text-xs text-slate-600">
                  Class 9–12 zero-cost project roadmaps, verified Government/Industry certificates
                  (SWAYAM, Skill India, Microsoft, TCS, Google), and NSP/INSPIRE-MANAK checklists.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Cpu className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
              Dual-Engine Resilience (Live Gemini Vision + Smart Offline)
            </h3>
            <p className="mt-1.5 text-xs text-slate-600">
              GyanDrishti AI combines server-side <strong>Gemini 2.5 Flash</strong> multimodal vision
              for real textbook photo understanding with a deterministic <strong>Smart Offline Engine</strong>{' '}
              built for low-connectivity rural districts — ensuring every explanation, mind-map,
              quiz, and printable paper works reliably anytime.
            </p>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <Award className="h-4 w-4 text-[#1E3A8A]" aria-hidden="true" />
              <span>Built Solo by Prince Vishwakarma · NIC 2.0 Submission</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-900"
            >
              <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Study Lab</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
