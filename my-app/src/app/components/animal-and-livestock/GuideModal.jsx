"use client";
import { useEffect } from 'react';

export function GuideModal({ guide, lang, onClose }) {
  useEffect(() => {
    if (!guide) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [guide, onClose]);

  if (!guide) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalGuideTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest rounded-2xl max-w-2xl w-full max-h-[86vh] overflow-y-auto shadow-xl border border-outline-variant/50 p-6 sm:p-8 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-primary tracking-wide">
              {guide.categoryLabel}
            </p>
            <h3
              id="modalGuideTitle"
              className="font-display text-xl sm:text-2xl font-bold text-on-surface leading-snug text-balance"
            >
              {guide.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <p className="text-sm text-on-surface-variant leading-relaxed">
          {guide.summary}
        </p>

        <div className="space-y-4 pt-1">
          {guide.steps.map((step, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-surface-container-low/70 border border-outline-variant/30 space-y-1.5"
            >
              <h4 className="font-display text-sm font-bold text-on-surface">
                {lang === 'bn' ? step.headingBn : step.heading}
              </h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {lang === 'bn' ? step.detailBn : step.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-secondary-fixed/40 border border-secondary/20 flex items-start gap-3">
          <span className="material-symbols-outlined text-secondary text-[20px] mt-0.5 shrink-0">
            clinical_notes
          </span>
          <p className="text-xs sm:text-sm text-on-secondary-fixed leading-relaxed">
            <strong className="font-semibold">
              {lang === 'bn' ? 'বিশেষজ্ঞ নোট: ' : 'Clinical Note: '}
            </strong>
            {guide.clinicalNote}
          </p>
        </div>

        <div className="pt-4 border-t border-surface-container flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              guide.onAction();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">videocam</span>
            <span>{guide.actionLabel}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
