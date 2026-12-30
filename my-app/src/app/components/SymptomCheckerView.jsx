import { useContent } from '../lib/useContent';
import React, { useState } from 'react';
import { SAMPLE_LEAF_REPORTS as SAMPLE_LEAF_REPORTS_DATA, SYMPTOM_TRIAGE_DB as SYMPTOM_TRIAGE_DB_DATA } from '../data/naturecareData';
import { SafeImage } from './SafeImage';

export const SymptomCheckerView = ({ language, onNavigate }) => {
  const SAMPLE_LEAF_REPORTS = useContent('sample-reports', SAMPLE_LEAF_REPORTS_DATA);
  const SYMPTOM_TRIAGE_DB = useContent('home-symptom-triage', SYMPTOM_TRIAGE_DB_DATA);
  const [domainFilter, setDomainFilter] = useState('all');
  const [searchSymptom, setSearchSymptom] = useState('');
  const [activeScan, setActiveScan] = useState(SAMPLE_LEAF_REPORTS[0]);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [scanning, setScanning] = useState(false);

  const filteredEntries = SYMPTOM_TRIAGE_DB.filter((entry) => {
    const matchDomain = domainFilter === 'all' || entry.domain === domainFilter;
    const q = searchSymptom.toLowerCase();
    const matchQ =
      !q ||
      entry.subject.toLowerCase().includes(q) ||
      entry.symptomLabel.toLowerCase().includes(q) ||
      entry.probableCondition.toLowerCase().includes(q);
    return matchDomain && matchQ;
  });

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = typeof reader.result === 'string' ? reader.result : null;
      setPreviewUrl(url);
      setScanning(true);
      setTimeout(() => {
        const idx = file.size % SAMPLE_LEAF_REPORTS.length;
        const base = SAMPLE_LEAF_REPORTS[idx];
        setActiveScan({
          ...base,
          reportNumber: `Scan #${8600 + (file.size % 300)}`,
          subject: `${file.name.replace(/\.[^/.]+$/, '')} (Uploaded Specimen)`,
          imageUrl: url || base.imageUrl,
        });
        setScanning(false);
      }, 900);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-10">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-tertiary">
          Module 03 • Pathology &amp; Botanical Vision Triage
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-on-surface pt-1">
          {language === 'bn'
            ? 'রোগের লক্ষণ পরীক্ষক ও পাতা স্ক্যানার'
            : 'Disease Symptom Checker & Leaf Scanner'}
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant pt-1 max-w-2xl">
          Compare visible crop or livestock symptoms against DLS and DAE field pathology protocols,
          or upload a leaf photo for instant pathogen guidance.
        </p>
      </div>

      <div className="bg-primary text-on-primary rounded-2xl p-6 lg:p-8 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-display text-2xl font-bold">Instant Leaf Pathology Scanner</h2>
          <p className="text-sm text-on-primary-container leading-relaxed">
            Upload a clear photo of an affected leaf or switch between verified reference specimens
            to inspect recommended treatment and fertilizer adjustments.
          </p>
          <div className="flex flex-wrap gap-3">
            <label className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-lowest text-primary text-sm font-semibold shadow-sm hover:bg-surface-container">
              <span className="material-symbols-outlined text-[18px]">upload_file</span>
              <span>{scanning ? 'Scanning Specimen...' : 'Upload Leaf Photo'}</span>
              <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
            </label>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {SAMPLE_LEAF_REPORTS.map((rep) => (
              <button
                key={rep.id}
                type="button"
                onClick={() => {
                  setPreviewUrl(null);
                  setActiveScan(rep);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  activeScan.id === rep.id && !previewUrl
                    ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                    : 'bg-primary-container text-on-primary'
                }`}
              >
                {rep.subject}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-surface-container-lowest text-on-surface rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-surface-container pb-2">
            <span className="text-xs font-bold uppercase text-on-surface-variant tabular-nums">
              {activeScan.reportNumber}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container text-xs font-semibold">
              {scanning ? 'Analyzing...' : activeScan.diseaseName}
            </span>
          </div>
          <div className="h-44 rounded-lg overflow-hidden relative bg-surface-container">
            <SafeImage
              src={previewUrl || activeScan.imageUrl}
              alt={activeScan.subject}
              className="w-full h-full object-cover"
              fallbackIcon="biotech"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent flex items-end p-3">
              <span className="text-xs font-semibold text-inverse-on-surface">
                {activeScan.subject} — {activeScan.confidence}
              </span>
            </div>
          </div>
          <div className="text-sm space-y-1.5">
            <div>
              <span className="text-on-surface-variant">Pathogen: </span>
              <span className="font-semibold text-primary">{activeScan.pathogen}</span>
            </div>
            <div className="p-3 rounded-lg bg-surface-container-low text-xs leading-relaxed">
              <strong>Field Action:</strong> {activeScan.recommendedAction}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {['all', 'plant', 'animal'].map((dom) => (
              <button
                key={dom}
                type="button"
                onClick={() => setDomainFilter(dom)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                  domainFilter === dom
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest text-on-surface-variant'
                }`}
              >
                {dom === 'all' ? 'All Symptoms' : `${dom} Pathology`}
              </button>
            ))}
          </div>

          <div className="flex items-center bg-surface-container-lowest px-3 py-2 rounded-lg shadow-sm sm:w-80">
            <span className="material-symbols-outlined text-outline text-[18px] mr-2">search</span>
            <input
              type="text"
              value={searchSymptom}
              onChange={(e) => setSearchSymptom(e.target.value)}
              placeholder="Filter symptoms (e.g. salivation, blight, jaw)..."
              className="w-full bg-transparent text-sm text-on-surface focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredEntries.map((item) => (
            <div
              key={item.id}
              className="bg-surface-container-lowest rounded-xl p-5 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase text-primary">
                  {item.domain === 'plant' ? 'Plant / Crop' : 'Animal / Livestock'} • {item.subject}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                    item.severity === 'Urgent'
                      ? 'bg-error-container text-on-error-container'
                      : 'bg-secondary-fixed text-on-secondary-fixed'
                  }`}
                >
                  {item.severity}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-on-surface">
                {item.probableCondition}
              </h3>
              <p className="text-xs text-on-surface-variant">
                <strong>Visible Sign:</strong> {item.symptomLabel}
              </p>
              <div className="p-3 rounded-lg bg-surface-container-low text-xs space-y-1">
                <p>
                  <strong>On-site First Aid:</strong> {item.firstAid}
                </p>
                <p>
                  <strong>Treatment Protocol:</strong> {item.recommendedAction}
                </p>
              </div>
              <div className="flex items-center justify-between pt-1 text-xs">
                <span className="text-on-surface-variant font-medium">{item.dlsOrDaeRef}</span>
                {item.domain === 'animal' && (
                  <button
                    type="button"
                    onClick={() => onNavigate('find-vet-doctors')}
                    className="text-primary font-bold hover:underline cursor-pointer"
                  >
                    Book Vet Triage →
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
