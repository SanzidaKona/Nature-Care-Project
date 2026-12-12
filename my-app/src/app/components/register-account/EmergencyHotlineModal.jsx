"use client";
export function EmergencyHotlineModal({ open, language, onClose }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hotlineModalTitle"
    >
      <div className="bg-surface-container-lowest max-w-md w-full rounded-xl p-8 shadow-xl flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
            <span className="material-symbols-outlined text-[28px]">support_agent</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-on-surface-variant hover:text-on-surface p-1 rounded-lg cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-secondary">
            {language === 'bn' ? 'জাতীয় জরুরি এগ্রো-ভেট হটলাইন' : 'National Agro-Vet Emergency Desk'}
          </span>
          <h4
            id="hotlineModalTitle"
            className="font-display text-2xl font-bold text-on-surface tabular-nums"
          >
            {language === 'bn' ? 'টোল-ফ্রি হেল্পলাইন: ১৬১২৩' : 'Toll-Free Dispatch: 16123'}
          </h4>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {language === 'bn'
              ? 'জরুরি গবাদিপশু মহামারী, পোল্ট্রি ফ্লক সংকট বা ফসলের আকস্মিক রোগের জন্য ২৪/৭ উপজেলা প্রাণিসম্পদ ও ডিএই ডিসপ্যাচ ডেস্কে যোগাযোগ করুন।'
              : 'Available 24/7 across all 64 districts for acute livestock outbreaks, sudden poultry mortality triage, and DAE emergency crop blight alerts.'}
          </p>
        </div>

        <div className="bg-surface-container-low p-4 rounded-lg flex flex-col gap-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant">
              {language === 'bn' ? 'পশু চিকিৎসা ট্রায়াজ' : 'Veterinary Triage Desk'}
            </span>
            <span className="font-mono font-semibold text-primary tabular-nums">Ext. 1</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant">
              {language === 'bn' ? 'ফসল ও বালাই দমন (DAE)' : 'Crop & Pest Extension (DAE)'}
            </span>
            <span className="font-mono font-semibold text-primary tabular-nums">Ext. 2</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            {language === 'bn' ? 'বন্ধ করুন' : 'Close'}
          </button>
          <a
            href="tel:16123"
            className="px-5 py-2 rounded-lg bg-secondary text-on-secondary text-sm font-bold shadow-sm hover:opacity-90 transition-opacity flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]">call</span>
            <span className="tabular-nums">Call 16123</span>
          </a>
        </div>
      </div>
    </div>
  );
}
