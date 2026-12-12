"use client";
import { useState } from 'react';

export function HomeView({
  lang,
  onNavigate,
  checklist,
  onToggleChecklist,
  onAddChecklistItem,
  onDeleteChecklistItem,
  appointmentCount,
}) {
  const [newTask, setNewTask] = useState('');
  const [newCategory, setNewCategory] = useState('Cattle');

  const completedCount = checklist.filter((item) => item.completed).length;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;
    onAddChecklistItem(trimmed, newCategory, lang === 'bn' ? 'আজ' : 'Today');
    setNewTask('');
  };

  const modules = [
    {
      route: 'animal-and-livestock',
      icon: 'pets',
      kicker: lang === 'bn' ? 'DLS অনুমোদিত প্রোটোকল' : 'DLS Aligned Protocols',
      title: lang === 'bn' ? 'প্রাণী ও গবাদিপশু সেবা' : 'Animal & Livestock Care',
      description:
        lang === 'bn'
          ? 'দুগ্ধবতী গরু, ব্ল্যাক বেঙ্গল ছাগল, পোল্ট্রি ও মৎস্য খামারের গাইড এবং টিকাদান ক্যালেন্ডার।'
          : 'Dairy cattle, Black Bengal goats, poultry heat stress, aquaculture ponds, and official DLS vaccination calendars.',
      cta: lang === 'bn' ? 'প্রাণিসম্পদ কেন্দ্রে যান' : 'Open Livestock Hub',
      tone: 'text-secondary',
    },
    {
      route: 'plant-guides',
      icon: 'eco',
      kicker: lang === 'bn' ? 'DAE ফসল ও বালাই ব্যবস্থাপনা' : 'DAE Crop & Pest Guides',
      title: lang === 'bn' ? 'উদ্ভিদ ও ফসল সুরক্ষা' : 'Plant & Crop Care',
      description:
        lang === 'bn'
          ? 'ধানের ব্লাস্ট, আলুর মড়ক, আম বাগান পরিচর্যা ও শতাংশ অনুযায়ী সুষম সার হিসাব।'
          : 'Rice blast, potato late blight, mango orchard IPM, rooftop gardens, and a Decimal/Bigha NPK fertilizer calculator.',
      cta: lang === 'bn' ? 'ফসল গাইড দেখুন' : 'Explore Plant Guides',
      tone: 'text-primary',
    },
    {
      route: 'disease-symptom-checker',
      icon: 'stethoscope',
      kicker: lang === 'bn' ? 'তাৎক্ষণিক প্রাথমিক রোগ যাচাই' : 'Rapid Triage Assessment',
      title: lang === 'bn' ? 'রোগের লক্ষণ যাচাই' : 'Disease Symptom Checker',
      description:
        lang === 'bn'
          ? 'লক্ষণ নির্বাচন করে জরুরি ঝুঁকি, প্রাথমিক করণীয় ও সঠিক বিশেষজ্ঞ খুঁজুন।'
          : 'Select observed animal or crop symptoms to receive severity ratings, first-aid steps, and specialist routing.',
      cta: lang === 'bn' ? 'লক্ষণ যাচাই শুরু করুন' : 'Start Symptom Check',
      tone: 'text-secondary',
    },
    {
      route: 'find-vet-doctors',
      icon: 'videocam',
      kicker: lang === 'bn' ? '৬৪ জেলায় টেলিহেলথ' : '64-District Telehealth',
      title: lang === 'bn' ? 'ভেট ও কৃষিবিদ খুঁজুন' : 'Find Vet Doctors',
      description:
        lang === 'bn'
          ? 'নিবন্ধিত BAU, DLS ও DAE বিশেষজ্ঞদের সাথে ভিডিও বা ফোন পরামর্শ বুক করুন।'
          : 'Filter verified BAU, DLS, and DAE practitioners by district and book video or phone appointments.',
      cta: lang === 'bn' ? 'ডাক্তার বুক করুন' : 'Browse Practitioner Roster',
      tone: 'text-primary',
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Unified Hero */}
      <section className="w-full bg-gradient-to-b from-surface-container-low/70 via-surface to-surface px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold text-primary tracking-wide">
              {lang === 'bn'
                ? 'ডিজিটাল কৃষি ও ভেটেরিনারি সেবা · বাংলাদেশ'
                : 'Digital Care for Plants & Animals · Bangladesh'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface tracking-tight text-balance leading-[1.15]">
              {lang === 'bn'
                ? 'খামার, ফসল ও পোষা প্রাণীর সমন্বিত স্বাস্থ্যসেবা'
                : 'Unified Veterinary & Crop Care Across 64 Districts'}
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed text-pretty">
              {lang === 'bn'
                ? 'বিজ্ঞানসম্মত গবাদিপশু ও ফসল গাইড, রোগের লক্ষণ যাচাই এবং নিবন্ধিত ভেট ডাক্তারদের সাথে সরাসরি টেলিহেলথ পরামর্শ।'
                : 'Practical Bangla and English husbandry protocols, DAE crop calendars, rapid symptom triage, and direct telehealth access with registered veterinarians and agronomists.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('animal-and-livestock')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]">agriculture</span>
                <span>{lang === 'bn' ? 'প্রাণিসম্পদ সেবা' : 'Animal & Livestock Hub'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('disease-symptom-checker')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-sm font-semibold hover:bg-surface-container transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  stethoscope
                </span>
                <span>{lang === 'bn' ? 'লক্ষণ যাচাই' : 'Run Symptom Triage'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-on-surface-variant">
                <span>{lang === 'bn' ? 'আজকের মৌসুমি সারাংশ' : 'Seasonal Field Snapshot'}</span>
                <span className="text-primary tabular-nums">
                  {appointmentCount > 0
                    ? `${appointmentCount} Booked`
                    : '16123 Helpline Active'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-lg bg-surface-container-low">
                  <div className="font-display text-lg font-bold text-primary tabular-nums">
                    64
                  </div>
                  <div className="text-xs text-on-surface-variant">Districts</div>
                </div>
                <div className="p-3 rounded-lg bg-secondary-fixed/40">
                  <div className="font-display text-lg font-bold text-secondary tabular-nums">
                    312
                  </div>
                  <div className="text-xs text-on-surface-variant">Verified Vets</div>
                </div>
                <div className="p-3 rounded-lg bg-tertiary-fixed/40">
                  <div className="font-display text-lg font-bold text-tertiary tabular-nums">
                    10
                  </div>
                  <div className="text-xs text-on-surface-variant">Care Guides</div>
                </div>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed border-t border-surface-container pt-3">
                {lang === 'bn'
                  ? 'বোরো ধান, আলুর নাবী ধ্বসা এবং খুরারোগ/এলএসডি প্রতিরোধে আপনার খামারের দৈনন্দিন চেকলিস্ট নিচে আপডেট রাখুন।'
                  : 'Track your daily herd biosecurity, pond oxygen checks, and crop scouting tasks in the field checklist below.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Care Modules */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto space-y-5">
          <h2 className="font-display text-2xl font-bold text-on-surface">
            {lang === 'bn' ? 'সেবা মডিউলসমূহ' : 'Core Care Modules'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modules.map((mod) => (
              <div
                key={mod.route}
                className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-6 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
              >
                <div className="space-y-2">
                  <div className={`flex items-center gap-2 text-xs font-semibold ${mod.tone}`}>
                    <span className="material-symbols-outlined text-[18px]">{mod.icon}</span>
                    <span>{mod.kicker}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-on-surface">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {mod.description}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate(mod.route)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline cursor-pointer"
                  >
                    <span>{mod.cta}</span>
                    <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Farm & Herd Care Checklist */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-on-surface">
                {lang === 'bn'
                  ? 'আমার খামার ও ফসলের দৈনিক চেকলিস্ট'
                  : 'My Herd & Crop Daily Checklist'}
              </h2>
              <p className="text-sm text-on-surface-variant mt-0.5">
                {lang === 'bn'
                  ? 'আপনার ব্রাউজারে সংরক্ষিত দৈনন্দিন টিকা ও পরিচর্যার তালিকা।'
                  : 'Saved locally on your device so you can track daily biosecurity and scouting routines.'}
              </p>
            </div>
            <div className="text-sm font-semibold text-primary tabular-nums whitespace-nowrap">
              {completedCount} / {checklist.length}{' '}
              {lang === 'bn' ? 'সম্পন্ন' : 'Completed'}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder={
                lang === 'bn'
                  ? 'নতুন খামার বা ফসলের কাজ লিখুন...'
                  : 'Add a herd, pond, or crop task (e.g. Spray neem on chili)...'
              }
              className="flex-1 px-4 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              aria-label="Task category"
              className="px-3.5 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="Cattle">Cattle</option>
              <option value="Goat">Goat</option>
              <option value="Poultry">Poultry</option>
              <option value="Fisheries">Fisheries</option>
              <option value="Crops">Crops</option>
            </select>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors whitespace-nowrap cursor-pointer"
            >
              {lang === 'bn' ? 'কাজ যোগ করুন' : 'Add Task'}
            </button>
          </form>

          <div className="divide-y divide-surface-container">
            {checklist.map((item) => (
              <div
                key={item.id}
                className="py-3.5 flex items-center justify-between gap-4"
              >
                <label className="flex items-start gap-3 cursor-pointer flex-1">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => onToggleChecklist(item.id)}
                    className="mt-1 h-4 w-4 rounded accent-primary cursor-pointer"
                  />
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        item.completed
                          ? 'line-through text-outline'
                          : 'text-on-surface'
                      }`}
                    >
                      {lang === 'bn' ? item.taskBn : item.task}
                    </p>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {item.category} · {item.dueLabel}
                    </p>
                  </div>
                </label>
                <button
                  type="button"
                  onClick={() => onDeleteChecklistItem(item.id)}
                  aria-label="Remove checklist task"
                  className="p-1.5 rounded-lg text-outline hover:text-error hover:bg-error-container/40 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
