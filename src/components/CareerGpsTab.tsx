import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckSquare,
  Compass,
  ExternalLink,
  GraduationCap,
  Laptop,
  Square,
  Wrench,
} from 'lucide-react';
import {
  FREE_CERTIFICATES,
  SCHOLARSHIPS,
  SKILL_ROADMAPS,
} from '../data/careerData';
import type { ClassLevel, LanguageMode } from '../types/study';

interface CareerGpsTabProps {
  classLevel: ClassLevel;
  languageMode: LanguageMode;
}

type CareerFilter = 'all' | 'roadmap' | 'certificates' | 'scholarships';

const CHECKLIST_STORAGE_KEY = 'gyandrishti_scholarship_checklist_v1';

export const CareerGpsTab: React.FC<CareerGpsTabProps> = ({
  classLevel,
  languageMode,
}) => {
  const [sectionFilter, setSectionFilter] = useState<CareerFilter>('all');
  const [onlyMyClass, setOnlyMyClass] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) setCheckedItems(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const visibleRoadmaps = onlyMyClass
    ? SKILL_ROADMAPS.filter((r) => r.classLevel === classLevel)
    : SKILL_ROADMAPS;

  const visibleCertificates = onlyMyClass
    ? FREE_CERTIFICATES.filter((c) => c.recommendedFor.includes(classLevel))
    : FREE_CERTIFICATES;

  return (
    <div className="space-y-6">
      {/* Header & Filter Controls */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-900">
              <Compass className="h-5 w-5 text-[#1E3A8A]" aria-hidden="true" />
              <span>Career &amp; Free Skill GPS</span>
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
              Zero-cost skill projects, verified Govt/Industry certificates &amp; rural student scholarships
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Career GPS Category Filter"
              className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-100 p-1"
            >
              {(
                [
                  { id: 'all', label: 'All Resources' },
                  { id: 'roadmap', label: 'Skill Roadmap' },
                  { id: 'certificates', label: 'Free Certificates' },
                  { id: 'scholarships', label: 'Scholarships' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={sectionFilter === tab.id}
                  onClick={() => setSectionFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    sectionFilter === tab.id
                      ? 'bg-white text-[#1E3A8A] shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-pressed={onlyMyClass}
              onClick={() => setOnlyMyClass((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                onlyMyClass
                  ? 'border-[#1E3A8A] bg-indigo-50 text-[#1E3A8A]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Filter: {classLevel} Only</span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 1: Class-Wise Skill & Mini-Project Roadmap */}
      {(sectionFilter === 'all' || sectionFilter === 'roadmap') && (
        <section aria-label="Class-Wise Skill and Mini-Project Roadmap" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Wrench className="h-4 w-4 text-[#1E3A8A]" aria-hidden="true" />
              <span>01. Class-Wise Skill &amp; Zero-Cost Mini-Project Roadmap (Class 9–12)</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {visibleRoadmaps.map((item) => {
              const isCurrentClass = item.classLevel === classLevel;
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-xl border bg-white p-5 shadow-2xs ${
                    isCurrentClass ? 'border-[#1E3A8A]' : 'border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                      <span className="font-bold text-[#1E3A8A]">
                        {item.classLevel}
                        {isCurrentClass ? ' · Your Selected Class' : ''}
                      </span>
                      <span className="font-mono">{item.duration}</span>
                    </div>

                    <h3 className="mt-2 text-base font-bold text-slate-900">
                      {languageMode === 'hindi' ? item.hindiTitle : item.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                      <Laptop className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.deviceRequirement}</span>
                    </p>

                    <div className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5">
                      <p className="text-xs font-bold text-slate-800">
                        Zero-Cost Practical Mini-Project
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700">
                        {languageMode === 'hindi' ? item.hindiProject : item.zeroCostProject}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
                    <p>
                      <strong className="text-slate-800">Core Skills: </strong>
                      {item.skills.join(' · ')}
                    </p>
                    <p>
                      <strong className="text-slate-800">Future Careers: </strong>
                      {item.careerPaths.join(' · ')}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION 2: 100% Free Govt & Industry Certificates */}
      {(sectionFilter === 'all' || sectionFilter === 'certificates') && (
        <section aria-label="100% Free Government and Industry Certificates" className="space-y-4">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Award className="h-4 w-4 text-[#059669]" aria-hidden="true" />
            <span>02. 100% Free Verified Govt &amp; Industry Certificates</span>
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleCertificates.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#059669]">{cert.cost}</span>
                    <span>{cert.domain}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900">{cert.title}</h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">{cert.provider}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    {cert.hindiDesc}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <span className="text-xs text-slate-500">
                    {cert.recommendedFor.join(', ')}
                  </span>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1E3A8A] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Official Portal</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 3: Verified Scholarships & Innovation Grants */}
      {(sectionFilter === 'all' || sectionFilter === 'scholarships') && (
        <section aria-label="Verified Scholarships and Innovation Grants" className="space-y-4">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <GraduationCap className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
            <span>03. Verified Scholarships &amp; Science Innovation Grants</span>
          </h2>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {SCHOLARSHIPS.map((sch) => {
              const completedCount = sch.eligibilityChecklist.filter(
                (_, idx) => checkedItems[`${sch.id}-${idx}`]
              ).length;

              return (
                <article
                  key={sch.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
                >
                  <div>
                    <p className="text-xs font-bold text-[#B45309]">{sch.benefit}</p>
                    <h3 className="mt-1.5 text-base font-bold text-slate-900">
                      {languageMode === 'hindi' ? sch.hindiName : sch.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {sch.provider} · {sch.deadlineNote}
                    </p>

                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                        <span>Eligibility Checklist</span>
                        <span className="font-mono tabular-nums text-[#059669]">
                          {completedCount}/{sch.eligibilityChecklist.length} Ready
                        </span>
                      </div>
                      <ul className="space-y-2">
                        {sch.eligibilityChecklist.map((criterion, idx) => {
                          const key = `${sch.id}-${idx}`;
                          const isChecked = Boolean(checkedItems[key]);
                          return (
                            <li key={key}>
                              <button
                                type="button"
                                onClick={() => toggleCheck(key)}
                                aria-pressed={isChecked}
                                className="flex w-full items-start gap-2 rounded-md p-1 text-left text-xs leading-relaxed text-slate-700 hover:bg-slate-50"
                              >
                                {isChecked ? (
                                  <CheckSquare
                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Square
                                    className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                                    aria-hidden="true"
                                  />
                                )}
                                <span className={isChecked ? 'line-through text-slate-400' : ''}>
                                  {criterion}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <a
                      href={sch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-bold text-[#1E3A8A] transition-colors hover:bg-indigo-100"
                    >
                      <span>Visit Official Govt Portal</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
