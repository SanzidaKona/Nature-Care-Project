"use client";
import { useEffect } from "react";
import { SmartImage } from "./SmartImage.jsx";

export const GuideModal = ({ guide, onClose, onGoToSymptomChecker }) => {
  useEffect(() => {
    if (!guide) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [guide, onClose]);

  if (!guide) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalGuideTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-xl border border-outline-variant/50 p-6 md:p-8 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-primary tracking-wide">
              {guide.badge} · Verified Protocol
            </span>
            <h3
              id="modalGuideTitle"
              className="font-display text-xl md:text-2xl font-bold text-on-surface"
            >
              {guide.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {guide.imageUrl && (
          <div className="w-full h-52 rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant/30">
            <SmartImage
              src={guide.imageUrl}
              alt={guide.imageAlt || guide.title}
              className="w-full h-full object-cover"
              fallbackIcon={guide.domain === "animal" ? "pets" : "eco"}
              fallbackLabel={guide.badge}
            />
          </div>
        )}

        <div className="space-y-3.5 text-sm md:text-base text-on-surface-variant leading-relaxed">
          {(guide.steps || []).map((step) => (
            <div
              key={step.stepTitle}
              className="p-4 rounded-xl bg-surface-container-low/70 border border-outline-variant/30"
            >
              <div className="font-semibold text-on-surface mb-1">{step.stepTitle}</div>
              <p className="text-sm text-on-surface-variant">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-primary-fixed/35 border border-primary/20 flex items-start gap-3">
          <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">
            verified_user
          </span>
          <div className="text-xs md:text-sm text-on-primary-fixed">
            <span className="font-semibold">Extension &amp; Safety Note: </span>
            {guide.dosageNote}
          </div>
        </div>

        <div className="pt-4 border-t border-surface-container flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToSymptomChecker();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">document_scanner</span>
            <span>
              {guide.domain === "plant" ? "Check Leaf Symptoms" : "Open Animal Symptom Checker"}
            </span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
