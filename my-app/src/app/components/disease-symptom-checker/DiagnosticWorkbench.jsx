"use client";
import {
  ANATOMY_ZONES,
  DIAGNOSTIC_SYMPTOMS,
  TARGET_OPTIONS,
} from '../../data/disease/agroVetData.js';
import { SmartImage } from './SmartImage.jsx';

export const DiagnosticWorkbench = ({
  domain,
  onSwitchDomain,
  selectedTargetId,
  onSelectTarget,
  selectedZone,
  onSelectZone,
  checkedSymptoms,
  onToggleSymptom,
  onRunDiagnostics,
  isAnalyzing,
  matchedResult,
  language,
  onConsultDoctor,
  onOpenCommunityWithDisease,
  onOpenDossier,
}) => {
  const targets = TARGET_OPTIONS[domain];
  const zones = ANATOMY_ZONES[domain];
  const symptoms = DIAGNOSTIC_SYMPTOMS[domain];
  const { disease, confidence } = matchedResult;

  return (
    <section className="w-full px-4 md:px-8 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Stack */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs uppercase tracking-wider text-primary font-bold">
                {language === 'bn' ? 'রোগ নির্ণয় মডিউল ০৪' : 'Diagnostic Module 04'}
              </span>
              <span className="text-on-surface-variant text-xs">•</span>
              <span className="text-xs font-semibold text-on-surface-variant">
                {language === 'bn'
                  ? 'ক্লিনিক্যাল ডিসিশন সাপোর্ট ইঞ্জিন'
                  : 'Clinical Decision Support Engine'}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-on-surface tracking-tight text-balance">
              {language === 'bn'
                ? 'লক্ষণ বিশ্লেষণ ও রোগ নির্ণয় কেন্দ্র'
                : 'Interactive Symptom Triaging & Pathology Hub'}
            </h1>
            <p className="text-sm sm:text-base text-on-surface-variant max-w-2xl mt-1">
              {language === 'bn'
                ? 'মাঠ পর্যায়ের লক্ষণ, রোগের বাহক এবং আবহাওয়ার তথ্য সমন্বয় করে ফসল ও গবাদিপশুর রোগ শনাক্ত করুন।'
                : 'Cross-correlate visual field indicators, pathological vectors, and micro-climatic readings across domestic agronomy and livestock herds.'}
            </p>
          </div>

          {/* Domain Mode Switcher */}
          <div className="bg-surface-container-high p-1 rounded-xl flex items-center shrink-0 shadow-sm self-start md:self-auto">
            <button
              type="button"
              onClick={() => onSwitchDomain('plant')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                domain === 'plant'
                  ? 'bg-primary-container text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">psychiatry</span>
              <span>{language === 'bn' ? 'উদ্ভিদ ও ফসল' : 'Plant & Crops'}</span>
            </button>
            <button
              type="button"
              onClick={() => onSwitchDomain('animal')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                domain === 'animal'
                  ? 'bg-primary-container text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">pets</span>
              <span>{language === 'bn' ? 'প্রাণী ও গবাদিপশু' : 'Animal & Livestock'}</span>
            </button>
          </div>
        </div>

        {/* Main Step Workflow Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Step Assistant (Left 7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6 bg-surface-container-lowest p-6 rounded-xl shadow-md">
            {/* Step 1: Target Crop or Species */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-surface-container pb-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-xs font-semibold flex items-center justify-center">
                    1
                  </span>
                  <h2 className="text-lg font-semibold text-on-surface">
                    {domain === 'plant'
                      ? language === 'bn'
                        ? 'আক্রান্ত ফসল বা উদ্ভিদ নির্বাচন করুন'
                        : 'Target Crop or Botanical Specimen'
                      : language === 'bn'
                        ? 'প্রাণী বা গবাদিপশুর প্রজাতি নির্বাচন করুন'
                        : 'Target Species or Animal Ward'}
                  </h2>
                </div>
                <span className="text-xs font-semibold text-on-surface-variant tabular-nums">
                  {language === 'bn' ? 'ধাপ ১ / ৩' : 'Step 1 of 3'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2.5">
                {targets.map((target) => {
                  const isSelected = target.id === selectedTargetId;
                  return (
                    <button
                      key={target.id}
                      type="button"
                      onClick={() => onSelectTarget(target.id)}
                      className={`flex flex-col items-center justify-center p-3 rounded-lg text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-primary text-on-primary shadow-sm font-semibold'
                          : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[24px] mb-1">
                        {target.icon}
                      </span>
                      <span className="text-xs leading-tight">
                        {language === 'bn' ? target.nameBn : target.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Affected Physiological Zone */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-surface-container pt-1 pb-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-xs font-semibold flex items-center justify-center">
                    2
                  </span>
                  <h2 className="text-lg font-semibold text-on-surface">
                    {domain === 'plant'
                      ? language === 'bn'
                        ? 'উদ্ভিদের আক্রান্ত অংশ'
                        : 'Affected Physiological Zone'
                      : language === 'bn'
                        ? 'প্রাণীর আক্রান্ত অঙ্গ'
                        : 'Clinical Anatomical Region'}
                  </h2>
                </div>
                <span className="text-xs font-semibold text-on-surface-variant tabular-nums">
                  {language === 'bn' ? 'ধাপ ২ / ৩' : 'Step 2 of 3'}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {zones.map((z) => {
                  const isActive = z.en === selectedZone;
                  return (
                    <button
                      key={z.en}
                      type="button"
                      onClick={() => onSelectZone(z.en)}
                      className={`px-4 py-1.5 rounded-full text-xs transition-all cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-primary text-on-primary font-semibold shadow-sm'
                          : 'bg-surface-container text-on-surface font-medium hover:bg-surface-container-high'
                      }`}
                    >
                      {language === 'bn' ? z.bn : z.en}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Field Manifestations & Signs */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-surface-container pt-1 pb-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-xs font-semibold flex items-center justify-center">
                    3
                  </span>
                  <h2 className="text-lg font-semibold text-on-surface">
                    {language === 'bn'
                      ? 'মাঠ পর্যায়ের দৃশ্যমান লক্ষণসমূহ'
                      : 'Field Manifestations & Signs'}
                  </h2>
                </div>
                <span className="text-xs font-semibold text-on-surface-variant tabular-nums">
                  {language === 'bn' ? 'ধাপ ৩ / ৩' : 'Step 3 of 3'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {symptoms.map((sym) => {
                  const isChecked = checkedSymptoms.includes(sym.id);
                  return (
                    <label
                      key={sym.id}
                      className={`flex items-start gap-2.5 p-2.5 rounded-lg cursor-pointer transition-colors ${
                        isChecked
                          ? 'bg-primary-fixed/30 ring-1 ring-primary/30'
                          : 'hover:bg-surface-container'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => onToggleSymptom(sym.id)}
                        className="mt-0.5 w-4 h-4 rounded accent-primary text-primary focus:ring-primary cursor-pointer"
                      />
                      <span className="text-sm text-on-surface leading-snug">
                        {language === 'bn' ? sym.labelBn : sym.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 bg-surface-container-low p-4 rounded-lg">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">verified</span>
                <span className="text-sm text-on-surface-variant">
                  {language === 'bn'
                    ? 'DLS এবং BARI প্যাথলজি ডেটাসেট অনুযায়ী ক্যালিব্রেটেড।'
                    : 'Database calibrated with DLS & BARI pathology sets.'}
                </span>
              </div>
              <button
                type="button"
                onClick={onRunDiagnostics}
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-primary text-on-primary text-sm font-semibold flex items-center justify-center gap-2 hover:bg-primary-container shadow-md transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">search_insights</span>
                <span>
                  {language === 'bn' ? 'রোগ নির্ণয় যাচাই করুন' : 'Execute Diagnostic Match'}
                </span>
              </button>
            </div>
          </div>

          {/* Diagnostic Match Result Panel (Right 5 Cols) */}
          <div
            className={`lg:col-span-5 flex flex-col gap-4 bg-surface-container-lowest p-6 rounded-xl shadow-md transition-opacity duration-200 ${
              isAnalyzing ? 'opacity-50' : 'opacity-100'
            }`}
          >
            {/* Confidence & Pathogen Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-full bg-error-container text-on-error-container text-xs font-semibold tracking-wider flex items-center gap-1.5 tabular-nums">
                <span className="w-2 h-2 rounded-full bg-error animate-ping" />
                {confidence.toFixed(1)}% CONFIDENCE MATCH
              </span>
              <span className="px-2.5 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-mono text-xs font-medium">
                Pathogen: {disease.pathogenName}
              </span>
            </div>

            {/* Diagnostic Title */}
            <div className="space-y-1">
              <div className="text-on-surface-variant text-xs font-semibold uppercase tracking-wide">
                {disease.domain === 'plant' ? 'Pathological Assessment' : 'Veterinary Assessment'}
              </div>
              <h3 className="font-display text-2xl font-semibold text-on-surface leading-tight">
                {disease.title} ({disease.titleBn})
              </h3>
              <p className="text-sm text-on-surface-variant italic">{disease.scientificSubtitle}</p>
            </div>

            {/* Side-by-Side Visual Comparison Card */}
            <div className="grid grid-cols-2 gap-2 rounded-lg overflow-hidden bg-surface-container-low p-1">
              <div className="relative group">
                <SmartImage
                  src={disease.healthyReferenceUrl || disease.imageUrl}
                  alt={`Healthy reference for ${disease.title}`}
                  className="w-full h-32 object-cover rounded"
                  fallbackIcon="eco"
                  fallbackLabel={disease.healthyReferenceLabel || 'Reference Healthy'}
                />
                <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-surface/90 text-on-surface text-[10px] font-semibold">
                  {disease.healthyReferenceLabel || 'Reference Healthy'}
                </span>
              </div>
              <div className="relative group">
                <SmartImage
                  src={disease.imageUrl}
                  alt={disease.imageAlt}
                  className="w-full h-32 object-cover rounded"
                  fallbackIcon="coronavirus"
                  fallbackLabel={disease.infectedReferenceLabel || 'Infected Tissue'}
                />
                <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-error text-on-error text-[10px] font-semibold">
                  {disease.infectedReferenceLabel || 'Infected Tissue'}
                </span>
              </div>
            </div>

            {/* Climate / Quarantine Alert Strip */}
            <div className="bg-surface-container p-3 rounded-lg flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[22px]">
                  {disease.domain === 'plant' ? 'thermostat_auto' : 'warning'}
                </span>
                <div>
                  <p className="text-xs font-semibold text-on-surface">
                    {disease.climateAlertTitle}
                  </p>
                  <p className="text-[11px] text-on-surface-variant">{disease.climateAlertDesc}</p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container text-xs font-bold whitespace-nowrap shrink-0">
                {disease.climateAlertBadge}
              </span>
            </div>

            {/* Immediate Containment Protocol */}
            <div className="space-y-1.5">
              <h4 className="text-sm font-semibold text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[18px]">
                  {disease.domain === 'plant' ? 'verified_user' : 'medical_services'}
                </span>
                {disease.containmentHeading}
              </h4>
              <ul className="space-y-1.5 text-sm text-on-surface-variant">
                {disease.containmentSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-primary text-[16px] mt-0.5 shrink-0">
                      check_circle
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Treatment Comparative Panel */}
            <div className="bg-surface-container-low rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between text-xs pb-1 border-b border-surface-container">
                <span className="font-bold text-tertiary">
                  {disease.treatmentLeft.categoryLabel}
                </span>
                <span className="font-bold text-secondary">
                  {disease.treatmentRight.categoryLabel}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-surface-container-lowest p-2.5 rounded">
                  <p className="font-semibold text-on-surface">{disease.treatmentLeft.title}</p>
                  <p className="text-on-surface-variant mt-0.5 leading-relaxed">
                    {disease.treatmentLeft.description}
                  </p>
                </div>
                <div className="bg-surface-container-lowest p-2.5 rounded">
                  <p className="font-semibold text-on-surface">{disease.treatmentRight.title}</p>
                  <p className="text-on-surface-variant mt-0.5 leading-relaxed">
                    {disease.treatmentRight.description}
                  </p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => onConsultDoctor(disease.domain)}
                className="px-3 py-2.5 rounded-lg bg-primary-container text-on-primary text-xs text-center font-semibold hover:bg-primary transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">video_call</span>
                <span>
                  {disease.domain === 'plant' ? 'Consult Plant Doctor' : 'Consult Vet Doctor'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onOpenCommunityWithDisease(disease)}
                className="px-3 py-2.5 rounded-lg bg-surface-container text-on-surface text-xs text-center font-semibold hover:bg-surface-container-high transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">forum</span>
                <span>
                  {disease.domain === 'plant' ? 'Ask Community Q&A' : 'Livestock Forum Q&A'}
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenDossier(disease)}
              className="w-full py-2 rounded-lg border border-outline-variant/60 text-xs font-semibold text-primary hover:bg-surface-container-low transition-colors flex items-center justify-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">clinical_notes</span>
              <span>Open Full Pathology Dossier &amp; Dosage Math</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
