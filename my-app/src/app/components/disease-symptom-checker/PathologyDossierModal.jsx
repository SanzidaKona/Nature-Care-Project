"use client";
import React, { useState } from 'react';
import { SmartImage } from './SmartImage.jsx';

export const PathologyDossierModal = ({
  disease,
  onClose,
  onConsultDoctor,
  onLoadInChecker,
}) => {
  const [copied, setCopied] = useState(false);

  if (!disease) return null;

  const handleCopySummary = () => {
    const text = [
      `NatureCare Clinical Dossier: ${disease.title} (${disease.titleBn})`,
      `Pathogen: ${disease.pathogenName} (${disease.pathogenClass})`,
      `Symptoms: ${disease.keySymptoms}`,
      `Protocol: ${disease.containmentSteps.join(' | ')}`,
      `Dosage Note: ${disease.dosageCalculatorNote}`,
      `Authority: ${disease.regulatoryAuthority}`,
    ].join('\n');

    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-6 py-4 bg-surface-container-low border-b border-surface-container flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
              <span className="text-primary">{disease.categoryBadge}</span>
              <span>•</span>
              <span className="font-mono">{disease.pathogenClass}</span>
              <span>•</span>
              <span>{disease.regulatoryAuthority}</span>
            </div>
            <h2 id="dossier-title" className="font-display text-2xl font-bold text-on-surface">
              {disease.title} — <span className="text-primary">{disease.titleBn}</span>
            </h2>
            <p className="text-sm text-on-surface-variant italic">{disease.scientificSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            aria-label="Close dossier"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Reference Visuals */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-surface-container-low p-2 rounded-xl">
            <div className="relative rounded-lg overflow-hidden h-48">
              <SmartImage
                src={disease.healthyReferenceUrl || disease.imageUrl}
                alt={`Healthy baseline for ${disease.title}`}
                className="w-full h-full object-cover"
                fallbackIcon="eco"
                fallbackLabel={disease.healthyReferenceLabel || 'Reference Healthy'}
              />
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-surface/90 text-on-surface text-xs font-semibold">
                {disease.healthyReferenceLabel || 'Reference Healthy'}
              </span>
            </div>
            <div className="relative rounded-lg overflow-hidden h-48">
              <SmartImage
                src={disease.imageUrl}
                alt={disease.imageAlt}
                className="w-full h-full object-cover"
                fallbackIcon="coronavirus"
                fallbackLabel={disease.infectedReferenceLabel || 'Clinical Pathology'}
              />
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-error text-on-error text-xs font-semibold">
                {disease.infectedReferenceLabel || 'Clinical Pathology'}
              </span>
            </div>
          </div>

          {/* Symptoms & Transmission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-surface-container-low p-4 rounded-xl space-y-1.5">
              <h3 className="text-sm font-bold text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[18px]">
                  clinical_notes
                </span>
                Clinical Field Manifestations
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {disease.keySymptoms}
              </p>
            </div>
            <div className="bg-surface-container-low p-4 rounded-xl space-y-1.5">
              <h3 className="text-sm font-bold text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  air
                </span>
                Vector &amp; Transmission Pathway
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {disease.transmission}
              </p>
            </div>
          </div>

          {/* Containment Steps */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-on-surface flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-[18px]">
                verified_user
              </span>
              {disease.containmentHeading}
            </h3>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              {disease.containmentSteps.map((step, i) => (
                <li key={i} className="flex items-start gap-2 bg-surface-container-low/60 p-3 rounded-lg">
                  <span className="material-symbols-outlined text-primary text-[18px] shrink-0">
                    check_circle
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Dosage & Field Calibration */}
          <div className="bg-primary-fixed/30 p-4 rounded-xl space-y-1.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-primary flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px]">calculate</span>
                Field Dosage &amp; Calibration Reference
              </h3>
              <span className="text-xs font-mono font-semibold text-on-primary-fixed-variant">
                {disease.footerStatus}
              </span>
            </div>
            <p className="text-sm text-on-surface leading-relaxed">{disease.dosageCalculatorNote}</p>
          </div>

          {/* Differential Diagnosis */}
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Rule Out / Differential Diagnoses
            </h3>
            <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface font-medium">
              {disease.differentialDiagnosis.map((diff, i) => (
                <React.Fragment key={diff}>
                  {i > 0 && <span className="text-on-surface-variant">·</span>}
                  <span>{diff}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-surface-container-low border-t border-surface-container flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopySummary}
            className="px-4 py-2 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span>{copied ? 'Dossier Copied' : 'Copy Field Summary'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onLoadInChecker(disease);
                onClose();
              }}
              className="px-4 py-2 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              Load in Symptom Checker
            </button>
            <button
              type="button"
              onClick={() => {
                onConsultDoctor(disease.domain);
                onClose();
              }}
              className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">video_call</span>
              <span>Consult Specialist</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
