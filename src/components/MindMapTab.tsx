import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Download,
  Layers,
  Loader2,
  Network,
  Search,
  Settings,
  Sprout,
  Table2,
} from 'lucide-react';
import { pickText } from '../types/study';
import type { LanguageMode, MindMapBranch, MindMapColorKey, StudyPack } from '../types/study';
import { downloadMindMapAsPng } from '../utils/mindMapCanvas';

interface MindMapTabProps {
  studyPack: StudyPack;
  languageMode: LanguageMode;
  isGenerating: boolean;
  onGenerateTopic: (topic: string) => void;
  onGoToExam: () => void;
}

const BRANCH_STYLES: Record<
  MindMapColorKey,
  {
    border: string;
    activeRing: string;
    headerBg: string;
    titleText: string;
    stroke: string;
    dotBg: string;
  }
> = {
  blue: {
    border: 'border-blue-200 hover:border-blue-400',
    activeRing: 'ring-2 ring-blue-600 border-blue-600',
    headerBg: 'bg-blue-50',
    titleText: 'text-blue-900',
    stroke: '#2563EB',
    dotBg: 'bg-blue-600',
  },
  emerald: {
    border: 'border-emerald-200 hover:border-emerald-400',
    activeRing: 'ring-2 ring-emerald-600 border-emerald-600',
    headerBg: 'bg-emerald-50',
    titleText: 'text-emerald-900',
    stroke: '#059669',
    dotBg: 'bg-emerald-600',
  },
  amber: {
    border: 'border-amber-200 hover:border-amber-400',
    activeRing: 'ring-2 ring-amber-600 border-amber-600',
    headerBg: 'bg-amber-50',
    titleText: 'text-amber-900',
    stroke: '#D97706',
    dotBg: 'bg-amber-600',
  },
  violet: {
    border: 'border-violet-200 hover:border-violet-400',
    activeRing: 'ring-2 ring-violet-600 border-violet-600',
    headerBg: 'bg-violet-50',
    titleText: 'text-violet-900',
    stroke: '#7C3AED',
    dotBg: 'bg-violet-600',
  },
  rose: {
    border: 'border-rose-200 hover:border-rose-400',
    activeRing: 'ring-2 ring-rose-600 border-rose-600',
    headerBg: 'bg-rose-50',
    titleText: 'text-rose-900',
    stroke: '#E11D48',
    dotBg: 'bg-rose-600',
  },
};

function getBranchIcon(id: MindMapBranch['id']) {
  switch (id) {
    case 'definition':
      return BookOpen;
    case 'components':
      return Layers;
    case 'process':
      return Settings;
    case 'example':
      return Sprout;
    case 'traps':
      return AlertTriangle;
  }
}

export const MindMapTab: React.FC<MindMapTabProps> = ({
  studyPack,
  languageMode,
  isGenerating,
  onGenerateTopic,
  onGoToExam,
}) => {
  const [topicQuery, setTopicQuery] = useState(studyPack.title);
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    studyPack.mindMap.branches[0]?.id ?? 'definition'
  );
  const [downloadStatus, setDownloadStatus] = useState<string | null>(null);

  useEffect(() => {
    setTopicQuery(studyPack.title);
    setSelectedBranchId(studyPack.mindMap.branches[0]?.id ?? 'definition');
  }, [studyPack.id, studyPack.title, studyPack.mindMap.branches]);

  const branches = studyPack.mindMap.branches.slice(0, 5);
  const selectedBranch =
    branches.find((b) => b.id === selectedBranchId) ?? branches[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = topicQuery.trim();
    if (!trimmed) return;
    onGenerateTopic(trimmed);
  };

  const handleDownloadPng = () => {
    downloadMindMapAsPng(studyPack, languageMode);
    setDownloadStatus('Mind-Map PNG saved to your downloads.');
    window.setTimeout(() => setDownloadStatus(null), 3000);
  };

  const renderBranchNode = (branch: MindMapBranch) => {
    const style = BRANCH_STYLES[branch.colorKey] ?? BRANCH_STYLES.blue;
    const Icon = getBranchIcon(branch.id);
    const isSelected = selectedBranch?.id === branch.id;

    return (
      <button
        key={branch.id}
        type="button"
        onClick={() => setSelectedBranchId(branch.id)}
        aria-pressed={isSelected}
        className={`w-full rounded-xl border bg-white text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
          isSelected ? style.activeRing : style.border
        }`}
      >
        <div
          className={`flex items-center justify-between gap-2 rounded-t-[11px] px-3.5 py-2.5 ${style.headerBg}`}
        >
          <span className={`flex items-center gap-2 text-xs sm:text-sm font-bold ${style.titleText}`}>
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {branch.title} ({branch.hindiTitle})
            </span>
          </span>
        </div>
        <div className="px-3.5 py-3">
          <p className="text-xs sm:text-sm leading-snug text-slate-700 line-clamp-2">
            {pickText(branch.summary, languageMode)}
          </p>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Auto-Sync Topic Search & Export Toolbar */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-900">
              <Network className="h-5 w-5 text-[#1E3A8A]" aria-hidden="true" />
              <span>Visual Mind-Map Studio</span>
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
              Auto-synced from Snap &amp; Explain · Click any branch node to inspect details
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto lg:min-w-[440px]"
          >
            <label htmlFor="mindmap-topic-input" className="sr-only">
              Enter NCERT chapter or topic to generate Mind-Map
            </label>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="mindmap-topic-input"
                type="text"
                value={topicQuery}
                onChange={(e) => setTopicQuery(e.target.value)}
                placeholder="Type any NCERT topic (e.g., Speed vs Velocity, Ohm's Law)..."
                className="h-10 w-full rounded-lg border border-slate-200 bg-[#F8FAFC] pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
              />
            </div>
            <button
              type="submit"
              disabled={isGenerating}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-900 disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Generating...</span>
                </>
              ) : (
                <span>Generate Mind-Map</span>
              )}
            </button>
          </form>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-800">{studyPack.title}</span>
            <span aria-hidden="true">·</span>
            <span>{studyPack.classLevel}</span>
            <span aria-hidden="true">·</span>
            <span>{studyPack.subject}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {downloadStatus && (
              <span className="text-xs font-semibold text-[#059669]">{downloadStatus}</span>
            )}
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4 text-[#1E3A8A]" aria-hidden="true" />
              <span>Download Mind-Map as PNG Image</span>
            </button>
            <button
              type="button"
              onClick={onGoToExam}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-[#1E3A8A] transition-colors hover:bg-indigo-100 whitespace-nowrap shrink-0"
            >
              <span>Practice Exam &amp; Cards</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* INTERACTIVE 5-BRANCH VISUAL NODE TREE */}
      <section
        aria-label="Interactive Concept Mind-Map Tree"
        className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs"
      >
        {/* Desktop Radial/Hierarchical Interactive Diagram with Curved SVG Connectors */}
        <div className="relative hidden lg:block">
          <div className="relative mx-auto max-w-5xl">
            {/* Curved Bezier SVG Connector Layer */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 470"
              className="pointer-events-none absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
            >
              {/* Center (500, 150) -> Top Left (320, 62) */}
              <path
                d="M 500 150 C 415 150, 405 62, 320 62"
                fill="none"
                stroke={BRANCH_STYLES.blue.stroke}
                strokeWidth="2.5"
                strokeOpacity={selectedBranch?.id === branches[0]?.id ? 1 : 0.45}
              />
              {/* Center (500, 150) -> Top Right (680, 62) */}
              <path
                d="M 500 150 C 585 150, 595 62, 680 62"
                fill="none"
                stroke={BRANCH_STYLES.emerald.stroke}
                strokeWidth="2.5"
                strokeOpacity={selectedBranch?.id === branches[1]?.id ? 1 : 0.45}
              />
              {/* Center (500, 150) -> Mid Left (320, 232) */}
              <path
                d="M 500 150 C 415 150, 405 232, 320 232"
                fill="none"
                stroke={BRANCH_STYLES.amber.stroke}
                strokeWidth="2.5"
                strokeOpacity={selectedBranch?.id === branches[2]?.id ? 1 : 0.45}
              />
              {/* Center (500, 150) -> Mid Right (680, 232) */}
              <path
                d="M 500 150 C 585 150, 595 232, 680 232"
                fill="none"
                stroke={BRANCH_STYLES.violet.stroke}
                strokeWidth="2.5"
                strokeOpacity={selectedBranch?.id === branches[3]?.id ? 1 : 0.45}
              />
              {/* Center (500, 150) -> Bottom Center (500, 355) */}
              <path
                d="M 500 150 L 500 355"
                fill="none"
                stroke={BRANCH_STYLES.rose.stroke}
                strokeWidth="2.5"
                strokeOpacity={selectedBranch?.id === branches[4]?.id ? 1 : 0.45}
              />
            </svg>

            {/* 3-Column Positioned Tree Grid */}
            <div className="relative z-10 grid grid-cols-12 items-center gap-6">
              {/* Left 2 Branches */}
              <div className="col-span-4 space-y-8">
                {branches[0] && renderBranchNode(branches[0])}
                {branches[2] && renderBranchNode(branches[2])}
              </div>

              {/* Central Concept Hub */}
              <div className="col-span-4 flex flex-col items-center justify-center py-6">
                <div className="w-full max-w-[260px] rounded-2xl border-2 border-indigo-300 bg-[#1E3A8A] px-5 py-6 text-center text-white shadow-md">
                  <p className="text-xs font-medium text-indigo-200">Central Concept</p>
                  <h2 className="mt-1 text-lg font-extrabold leading-snug">
                    {studyPack.mindMap.centerLabel}
                  </h2>
                  <p className="mt-1.5 text-xs font-medium text-indigo-100">
                    {pickText(studyPack.mindMap.centerSublabel, languageMode)}
                  </p>
                </div>
              </div>

              {/* Right 2 Branches */}
              <div className="col-span-4 space-y-8">
                {branches[1] && renderBranchNode(branches[1])}
                {branches[3] && renderBranchNode(branches[3])}
              </div>
            </div>

            {/* Bottom 5th Branch (Exam Traps) */}
            {branches[4] && (
              <div className="relative z-10 mx-auto mt-8 max-w-md">
                {renderBranchNode(branches[4])}
              </div>
            )}
          </div>
        </div>

        {/* Mobile & Tablet Clean Stacked Tree Layout */}
        <div className="space-y-4 lg:hidden">
          <div className="rounded-xl border-2 border-indigo-300 bg-[#1E3A8A] px-4 py-4 text-center text-white">
            <p className="text-xs font-medium text-indigo-200">Central Concept</p>
            <h2 className="mt-0.5 text-lg font-extrabold">{studyPack.mindMap.centerLabel}</h2>
            <p className="mt-1 text-xs text-indigo-100">
              {pickText(studyPack.mindMap.centerSublabel, languageMode)}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {branches.map((branch) => renderBranchNode(branch))}
          </div>
        </div>

        {/* Selected Node Detailed Explanatory Inspector Card */}
        {selectedBranch && (
          <div
            data-testid="mindmap-node-inspector"
            className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Selected Node: {selectedBranch.title} ({selectedBranch.hindiTitle})
              </h3>
              <span className="text-xs font-medium text-slate-500">
                {selectedBranch.points.length} key study points
              </span>
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-800">
              {pickText(selectedBranch.summary, languageMode)}
            </p>
            <ul className="mt-3 space-y-2">
              {selectedBranch.points.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                >
                  <span
                    className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                      (BRANCH_STYLES[selectedBranch.colorKey] ?? BRANCH_STYLES.blue).dotBg
                    }`}
                    aria-hidden="true"
                  />
                  <span>{pickText(pt, languageMode)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* AUTO COMPARISON MATRIX TABLE */}
      <section
        aria-label="Concept Comparison Matrix"
        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs"
      >
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <h2 className="flex items-center gap-2 text-sm sm:text-base font-bold text-slate-900">
            <Table2 className="h-4 w-4 text-[#1E3A8A]" aria-hidden="true" />
            <span>
              Comparison Matrix: {pickText(studyPack.comparison.title, languageMode)}
            </span>
          </h2>
          <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
            Board-Exam Format
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="w-1/4 bg-[#F8FAFC] px-5 py-3 text-xs font-bold text-slate-600">
                  Basis / Aspect
                </th>
                <th className="w-[37.5%] bg-indigo-50/70 px-5 py-3 text-xs font-bold text-[#1E3A8A]">
                  {studyPack.comparison.leftHeader}
                </th>
                <th className="w-[37.5%] bg-emerald-50/70 px-5 py-3 text-xs font-bold text-[#065F46]">
                  {studyPack.comparison.rightHeader}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {studyPack.comparison.rows.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60">
                  <td className="bg-[#F8FAFC]/60 px-5 py-3 font-semibold text-slate-800">
                    {pickText(row.aspect, languageMode)}
                  </td>
                  <td className="px-5 py-3 text-slate-700">
                    {pickText(row.left, languageMode)}
                  </td>
                  <td className="px-5 py-3 text-slate-700">
                    {pickText(row.right, languageMode)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
