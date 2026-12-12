"use client";
export function PortalHomeView({
  language,
  activeUser,
  onNavigate,
  onOpenEmergencyModal,
  onScrollToSessionHub,
}) {
  return (
    <div className="flex flex-col gap-6">
      <div className="bg-surface-container-lowest p-6 sm:p-10 rounded-xl shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="text-xs font-bold tracking-wider uppercase text-secondary">
            {language === 'bn'
              ? 'জাতীয় এগ্রো-ক্লিনিক্যাল ও টেলি-ভেট পোর্টাল'
              : 'National Agro-Clinical & Tele-Vet Network'}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-on-surface leading-tight">
            {language === 'bn'
              ? '৬৪ জেলায় নিরাপদ প্রাণিসম্পদ ও কৃষি পরামর্শ সেবা'
              : 'Verified Veterinary Triage & Crop Pathology Across 64 Districts'}
          </h1>
          <p className="text-base text-on-surface-variant leading-relaxed max-w-2xl">
            {language === 'bn'
              ? 'কৃষক, বিসিএস/বিভিসি নিবন্ধিত পশু চিকিৎসক এবং কৃষি সম্প্রসারণ অধিদপ্তরের (DAE) মাঠ পর্যায়ের কর্মকর্তাদের জন্য একীভূত ডিজিটাল প্ল্যাটফর্ম।'
              : 'Connecting homestead farmers, BVC-registered veterinary surgeons, and DAE Sub-Assistant Agriculture Officers through encrypted Jitsi tele-consultations and real-time biosecurity alerts.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('register')}
              className="px-6 py-3 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-sm font-bold shadow-md transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>
                {language === 'bn' ? 'নতুন নিবন্ধন শুরু করুন' : 'Start Account Registration'}
              </span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>

            {activeUser ? (
              <button
                type="button"
                onClick={onScrollToSessionHub}
                className="px-5 py-3 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary text-sm font-semibold transition-colors cursor-pointer"
              >
                {language === 'bn' ? 'সক্রিয় সেশন দেখুন' : 'Open Active Session Hub'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="px-5 py-3 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary text-sm font-semibold transition-colors cursor-pointer"
              >
                {language === 'bn' ? 'লগইন করুন' : 'Sign In'}
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          <div className="bg-surface-container-low p-4 rounded-xl flex flex-col gap-1">
            <span className="text-xs text-on-surface-variant font-medium">
              {language === 'bn' ? 'মাঠ ইউনিট' : 'Gov Field Units'}
            </span>
            <span className="font-display text-2xl font-bold text-primary tabular-nums">
              14,200+
            </span>
            <span className="text-xs text-on-surface-variant">DAE &amp; DLS blocks</span>
          </div>
          <div className="bg-surface-container-low p-4 rounded-xl flex flex-col gap-1">
            <span className="text-xs text-on-surface-variant font-medium">
              {language === 'bn' ? 'সদস্য খামারি' : 'Active Keepers'}
            </span>
            <span className="font-display text-2xl font-bold text-primary tabular-nums">
              85,400+
            </span>
            <span className="text-xs text-on-surface-variant">Livestock &amp; rooftop</span>
          </div>
          <div className="bg-surface-container-low p-4 rounded-xl flex flex-col gap-1">
            <span className="text-xs text-on-surface-variant font-medium">
              {language === 'bn' ? 'কভারেজ' : 'District Coverage'}
            </span>
            <span className="font-display text-2xl font-bold text-on-surface tabular-nums">
              64 / 64
            </span>
            <span className="text-xs text-on-surface-variant">Upazila synced</span>
          </div>
          <button
            type="button"
            onClick={onOpenEmergencyModal}
            className="bg-secondary/10 hover:bg-secondary/15 transition-colors p-4 rounded-xl flex flex-col gap-1 text-left cursor-pointer"
          >
            <span className="text-xs text-secondary font-bold">
              {language === 'bn' ? '২৪/৭ হটলাইন' : 'Emergency Triage'}
            </span>
            <span className="font-display text-2xl font-bold text-secondary tabular-nums">
              16123
            </span>
            <span className="text-xs text-on-surface-variant">Tap for rapid dispatch</span>
          </button>
        </div>
      </div>
    </div>
  );
}
