"use client";
import { useContent } from '../../lib/useContent';
import { useMemo, useState } from 'react';
import { TRIAGE_OUTCOMES as TRIAGE_OUTCOMES_DATA, TRIAGE_SUBJECTS as TRIAGE_SUBJECTS_DATA } from '../../data/nature/natureCareData';

export function SymptomCheckerView({ lang, onNavigate }) {
  const TRIAGE_OUTCOMES = useContent('triage-outcomes', TRIAGE_OUTCOMES_DATA);
  const TRIAGE_SUBJECTS = useContent('triage-subjects', TRIAGE_SUBJECTS_DATA);
  const [selectedSubjectId, setSelectedSubjectId] = useState('cattle');
  const [selectedSymptoms, setSelectedSymptoms] = useState(['cattle-fever']);

  const activeSubject = useMemo(
    () => TRIAGE_SUBJECTS.find((s) => s.id === selectedSubjectId) || TRIAGE_SUBJECTS[0],
    [TRIAGE_SUBJECTS, selectedSubjectId]
  );

  const handleSubjectChange = (id) => {
    setSelectedSubjectId(id);
    const subj = TRIAGE_SUBJECTS.find((s) => s.id === id);
    setSelectedSymptoms(subj && subj.symptoms.length > 0 ? [subj.symptoms[0].id] : []);
  };

  const toggleSymptom = (symptomId) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptomId)
        ? prev.filter((item) => item !== symptomId)
        : [...prev, symptomId]
    );
  };

  const matchedOutcomes = useMemo(() => {
    if (selectedSymptoms.length === 0) return [];
    const scored = Object.values(TRIAGE_OUTCOMES)
      .map((outcome) => {
        const overlap = outcome.matchingSymptomIds.filter((id) =>
          selectedSymptoms.includes(id)
        ).length;
        return { outcome, overlap };
      })
      .filter((item) => item.overlap > 0)
      .sort((a, b) => b.overlap - a.overlap);

    return scored.map((item) => item.outcome);
  }, [TRIAGE_OUTCOMES, selectedSymptoms]);

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-gradient-to-b from-surface-container-low/70 via-surface to-surface px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
            <span className="material-symbols-outlined text-[16px]">stethoscope</span>
            <span>
              {lang === 'bn'
                ? 'প্রাথমিক ভেটেরিনারি ও ফসল লক্ষণ বিশ্লেষণ'
                : 'Structured Veterinary & Crop Symptom Triage'}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-on-surface text-balance">
            {lang === 'bn'
              ? 'রোগের লক্ষণ যাচাই ও প্রাথমিক করণীয়'
              : 'Animal & Crop Disease Symptom Checker'}
          </h1>
          <p className="text-base text-on-surface-variant max-w-2xl leading-relaxed">
            {lang === 'bn'
              ? 'প্রাণী বা ফসলের ধরন বেছে নিয়ে দৃশ্যমান লক্ষণগুলো চিহ্নিত করুন। তাৎক্ষণিক ঝুঁকির মাত্রা ও প্রাথমিক সেবা জেনে নিন।'
              : 'Select the species or crop below and check all observed signs to generate immediate biosecurity steps and specialist triage.'}
          </p>
        </div>
      </section>

      <section className="w-full px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Selection Wizard */}
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-6 space-y-6">
            <div className="space-y-3">
              <h2 className="font-display text-base font-bold text-on-surface">
                {lang === 'bn' ? '১. প্রাণী বা ফসল নির্বাচন করুন' : '1. Select Animal or Crop'}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {TRIAGE_SUBJECTS.map((subj) => {
                  const active = subj.id === selectedSubjectId;
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => handleSubjectChange(subj.id)}
                      className={`p-3 rounded-lg border text-left transition-colors flex items-center gap-2 cursor-pointer ${
                        active
                          ? 'bg-primary text-on-primary border-primary font-semibold'
                          : 'bg-surface-container-low text-on-surface border-outline-variant/40 hover:bg-surface-container'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[19px] shrink-0">
                        {subj.icon}
                      </span>
                      <span className="text-xs sm:text-sm leading-tight">
                        {lang === 'bn' ? subj.nameBn : subj.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-surface-container">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-on-surface">
                  {lang === 'bn' ? '২. দৃশ্যমান লক্ষণগুলো চিহ্নিত করুন' : '2. Check Observed Symptoms'}
                </h2>
                {selectedSymptoms.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedSymptoms([])}
                    className="text-xs font-semibold text-secondary hover:underline cursor-pointer"
                  >
                    {lang === 'bn' ? 'সব মুছুন' : 'Clear all'}
                  </button>
                )}
              </div>

              <div className="space-y-2.5">
                {activeSubject.symptoms.map((sym) => {
                  const checked = selectedSymptoms.includes(sym.id);
                  return (
                    <label
                      key={sym.id}
                      className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-primary-fixed/30 border-primary/50'
                          : 'bg-surface-container-low/50 border-outline-variant/30 hover:bg-surface-container-low'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSymptom(sym.id)}
                        className="mt-0.5 h-4 w-4 accent-primary cursor-pointer"
                      />
                      <span className="text-sm font-medium text-on-surface leading-snug">
                        {lang === 'bn' ? sym.labelBn : sym.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Panel: Live Triage Assessment */}
          <div className="lg:col-span-5 space-y-4">
            {matchedOutcomes.length === 0 ? (
              <div className="bg-surface-container-low rounded-xl border border-outline-variant/40 p-8 text-center space-y-2">
                <span className="material-symbols-outlined text-[36px] text-on-surface-variant">
                  fact_check
                </span>
                <h3 className="font-display text-lg font-semibold text-on-surface">
                  {lang === 'bn' ? 'লক্ষণ নির্বাচন করুন' : 'Select one or more symptoms'}
                </h3>
                <p className="text-sm text-on-surface-variant">
                  {lang === 'bn'
                    ? 'বাম দিক থেকে লক্ষণ বেছে নিলে সম্ভাব্য রোগ ও তাৎক্ষণিক করণীয় এখানে দেখাবে।'
                    : 'Check observed signs on the left to view likely conditions, urgent biosecurity actions, and vet referral.'}
                </p>
              </div>
            ) : (
              matchedOutcomes.map((outcome) => {
                const isUrgent = outcome.severity === 'Urgent';
                return (
                  <div
                    key={outcome.condition}
                    className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-6 space-y-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-bold text-on-surface leading-snug">
                        {lang === 'bn' ? outcome.conditionBn : outcome.condition}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 ${
                          isUrgent
                            ? 'bg-error-container text-on-error-container'
                            : 'bg-secondary-fixed text-on-secondary-fixed'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[14px]">
                          {isUrgent ? 'warning' : 'info'}
                        </span>
                        <span>{lang === 'bn' ? outcome.severityBn : outcome.severity}</span>
                      </span>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-primary uppercase tracking-wide">
                        {lang === 'bn' ? 'তাৎক্ষণিক করণীয়' : 'Immediate First Aid'}
                      </p>
                      <ul className="space-y-2 text-sm text-on-surface-variant">
                        {outcome.firstAid.map((step, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-mono text-xs font-bold text-primary mt-0.5">
                              0{i + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3.5 rounded-lg bg-error-container/40 text-xs text-on-error-container leading-relaxed">
                      <strong className="font-semibold">Avoid: </strong>
                      {outcome.avoidNote}
                    </div>

                    <div className="pt-2 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => onNavigate('find-vet-doctors')}
                        className="flex-1 py-2.5 px-4 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {lang === 'bn' ? 'ভেট ডাক্তারের সাথে কথা বলুন' : 'Book Matching Specialist'}
                      </button>
                      <a
                        href="tel:16123"
                        className="py-2.5 px-4 rounded-lg bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors whitespace-nowrap"
                      >
                        Call 16123
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
