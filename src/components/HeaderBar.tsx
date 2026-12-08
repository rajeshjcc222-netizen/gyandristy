import React from 'react';
import {
  BookOpen,
  Camera,
  Compass,
  Cpu,
  FileCheck2,
  Info,
  Network,
  Sparkles,
} from 'lucide-react';
import type { ClassLevel, EngineMode, LanguageMode, TabId } from '../types/study';

interface HeaderBarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  classLevel: ClassLevel;
  onClassLevelChange: (level: ClassLevel) => void;
  languageMode: LanguageMode;
  onLanguageModeChange: (mode: LanguageMode) => void;
  engineMode: EngineMode;
  onEngineModeChange: (mode: EngineMode) => void;
  serverAiConfigured: boolean;
  onOpenAbout: () => void;
}

const TABS: Array<{
  id: TabId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'explain', label: 'Snap & Explain', shortLabel: 'Explain', icon: Camera },
  { id: 'mindmap', label: 'Mind-Map Studio', shortLabel: 'Mind-Map', icon: Network },
  { id: 'exam', label: 'Exam & Cards', shortLabel: 'Exam', icon: FileCheck2 },
  { id: 'career', label: 'Career GPS', shortLabel: 'Career', icon: Compass },
];

const CLASS_OPTIONS: ClassLevel[] = ['Class 9', 'Class 10', 'Class 11', 'Class 12'];

export const HeaderBar: React.FC<HeaderBarProps> = ({
  activeTab,
  onTabChange,
  classLevel,
  onClassLevelChange,
  languageMode,
  onLanguageModeChange,
  engineMode,
  onEngineModeChange,
  serverAiConfigured,
  onOpenAbout,
}) => {
  const isLiveActive = engineMode === 'live' && serverAiConfigured;

  return (
    <>
      {/* Zone-disciplined Top Navigation Bar */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[52px] md:h-16 max-w-7xl items-center justify-between gap-4 md:gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onTabChange('explain')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-md"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E3A8A] text-white">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-base md:text-lg font-extrabold tracking-tight text-[#1E3A8A]">
              GyanDrishti AI
            </span>
          </button>

          {/* Zone 2: Desktop Single-Line Navigation Links */}
          <nav
            aria-label="Primary Workspace Categories"
            className="hidden md:flex items-center gap-6"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-sm ${
                    isActive
                      ? 'text-[#1E3A8A]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-[#1E3A8A]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Header Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenAbout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
            >
              <Info className="h-4 w-4 text-[#1E3A8A]" aria-hidden="true" />
              <span>About NIC 2.0</span>
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Study Controls Tier (Non-sticky to preserve mobile viewport space) */}
      <div className="no-print border-b border-slate-200 bg-[#F8FAFC]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-4 py-2.5 sm:px-6 xl:flex-row xl:items-center xl:justify-between xl:gap-6 lg:px-8">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-slate-600 xl:truncate">
              <span className="font-semibold text-slate-900">ज्ञानदृष्टि AI</span>
              <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
              <span>Snap Textbook Page → Deep Hindi-English Explanation, Mind-Map &amp; Exam Paper</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 xl:flex-nowrap">
            {/* Class Selector */}
            <div className="flex items-center gap-1.5 shrink-0">
              <label htmlFor="class-level-select" className="text-xs font-semibold text-slate-600 whitespace-nowrap">
                Class
              </label>
              <select
                id="class-level-select"
                value={classLevel}
                onChange={(e) => onClassLevelChange(e.target.value as ClassLevel)}
                className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-800 shadow-2xs focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
              >
                {CLASS_OPTIONS.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>

            {/* Language Mode Segmented Toggle */}
            <div
              role="group"
              aria-label="Explanation Language Mode"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 shrink-0"
            >
              <button
                type="button"
                aria-pressed={languageMode === 'hinglish'}
                onClick={() => onLanguageModeChange('hinglish')}
                className={`h-7 rounded-md px-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  languageMode === 'hinglish'
                    ? 'bg-white text-[#1E3A8A] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Hinglish (हिंदी + Eng)
              </button>
              <button
                type="button"
                aria-pressed={languageMode === 'hindi'}
                onClick={() => onLanguageModeChange('hindi')}
                className={`h-7 rounded-md px-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  languageMode === 'hindi'
                    ? 'bg-white text-[#1E3A8A] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                शुद्ध हिंदी
              </button>
            </div>

            {/* Engine Mode Segmented Toggle (Server-side Gemini Vision vs Smart Offline) */}
            <div
              role="group"
              aria-label="Study Analysis Engine"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 shrink-0"
            >
              <button
                type="button"
                aria-pressed={engineMode === 'offline'}
                onClick={() => onEngineModeChange('offline')}
                className={`inline-flex h-7 items-center gap-1 rounded-md px-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  engineMode === 'offline'
                    ? 'bg-white text-[#B45309] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Smart Offline</span>
              </button>
              <button
                type="button"
                aria-pressed={engineMode === 'live'}
                onClick={() => onEngineModeChange('live')}
                className={`inline-flex h-7 items-center gap-1 rounded-md px-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  engineMode === 'live'
                    ? 'bg-white text-[#059669] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isLiveActive ? 'Gemini Vision Live' : 'Gemini Vision'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Navigation (56px height to stay strictly under 15% mobile viewport cap) */}
      <nav
        aria-label="Mobile Navigation"
        className="no-print fixed inset-x-0 bottom-0 z-30 flex h-14 items-center justify-around border-t border-slate-200 bg-white/95 px-2 backdrop-blur-sm md:hidden"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-[44px] min-w-[64px] flex-col items-center justify-center gap-0.5 rounded-md px-2 text-[11px] font-semibold transition-colors ${
                isActive ? 'text-[#1E3A8A]' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className="whitespace-nowrap">{tab.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
