"use client";
import { useContent } from '../../lib/useContent';
import { SmartImage } from '../../components/plant-guides/SmartImage.jsx';
import { ASSETS, PLANT_GUIDES as PLANT_GUIDES_DATA } from '../../data/plant/natureCareData.js';

export const HomeScreen = ({ lang, onNavigate, onOpenAskModal }) => {
  const PLANT_GUIDES = useContent('plant-guides', PLANT_GUIDES_DATA);
  const featured = PLANT_GUIDES.slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      {/* AgroMet & DLS Alert Bar */}
      <section className="w-full bg-surface-container-high px-4 md:px-8 py-2.5 border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary-fixed text-on-primary-fixed-variant shrink-0">
              <span className="material-symbols-outlined text-[18px]">campaign</span>
            </span>
            <p className="text-sm text-on-surface">
              <strong className="font-semibold">
                {lang === 'bn' ? 'সাপ্তাহিক অ্যাগ্রো-ভেট বুলেটিন:' : 'Weekly AgroVet Bulletin:'}
              </strong>{' '}
              {lang === 'bn'
                ? 'রবি মৌসুমের আলু ক্ষেত ও গবাদিপশুর খুরা/পিপিআর টিকা ক্যাম্পেইন ৬৪ জেলায় চলমান।'
                : 'Rabi season potato blight monitoring & DLS PPR/FMD vaccination drive active across 64 districts.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('plant-guides')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline shrink-0 cursor-pointer"
          >
            <span>{lang === 'bn' ? 'সব উদ্ভিদ নির্দেশিকা দেখুন' : 'Explore Plant Guides'}</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* Hero Split */}
      <section className="w-full bg-gradient-to-b from-surface-container-low/70 via-surface to-surface px-4 md:px-8 py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
              <span className="material-symbols-outlined text-[17px]">verified</span>
              <span>
                {lang === 'bn'
                  ? 'বাংলাদেশ অ্যাগ্রো-ভেট টেলিহেলথ ও গাইড পোর্টাল'
                  : 'Bangladesh Unified Plant, Crop & Veterinary Care Portal'}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.125rem)] leading-[1.15] font-bold text-on-surface tracking-tight text-balance">
              {lang === 'bn' ? (
                <>
                  ফসল ও প্রাণীর জন্য <span className="text-primary">নির্ভরযোগ্য ডিজিটাল</span> সেবা
                </>
              ) : (
                <>
                  Trusted Field &amp; Homestead Care for{' '}
                  <span className="text-primary">Plants &amp; Animals</span>
                </>
              )}
            </h1>

            <p className="text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              {lang === 'bn'
                ? 'ডিএই, বিআরআরআই এবং প্রাণিসম্পদ অধিদপ্তরের নির্দেশনা অনুযায়ী ফসলের রোগ শনাক্তকরণ, সার ব্যবস্থাপনা এবং নিবন্ধিত ভেট ডাক্তারের পরামর্শ নিন।'
                : 'Access BRRI & BARI crop protection protocols, seasonal NPK calendars, DLS livestock vaccination schedules, and verified BVC veterinarians in one place.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('plant-guides')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold shadow-sm hover:bg-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">menu_book</span>
                <span>Plant &amp; Crop Guides</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('disease-symptom-checker')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-sm font-semibold hover:bg-surface-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] text-primary">
                  stethoscope
                </span>
                <span>Run Symptom Checker</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('find-vet-doctors')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary-fixed text-on-secondary-fixed text-sm font-semibold hover:bg-secondary-fixed-dim transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">local_hospital</span>
                <span>Find Vet Doctors</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-md border border-outline-variant/40">
              <div className="h-56 w-full overflow-hidden">
                <SmartImage
                  src={ASSETS.amanPaddy}
                  alt="Green rice paddy fields across rural Bangladesh"
                  className="w-full h-full object-cover"
                  fallbackIcon="eco"
                />
              </div>
              <div className="p-5 grid grid-cols-3 gap-3 text-center">
                <div className="p-2.5 rounded-lg bg-surface-container-low">
                  <div className="font-display text-xl font-bold text-primary tabular-nums">64</div>
                  <div className="text-[11px] font-medium text-on-surface-variant">Districts</div>
                </div>
                <div className="p-2.5 rounded-lg bg-primary-fixed/40">
                  <div className="font-display text-xl font-bold text-primary tabular-nums">
                    140+
                  </div>
                  <div className="text-[11px] font-medium text-on-surface-variant">Care Guides</div>
                </div>
                <div className="p-2.5 rounded-lg bg-secondary-fixed/50">
                  <div className="font-display text-xl font-bold text-secondary tabular-nums">
                    16123
                  </div>
                  <div className="text-[11px] font-medium text-on-surface-variant">Helpline</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Care Pillars */}
      <section className="w-full px-4 md:px-8 py-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              path: 'plant-guides',
              icon: 'potted_plant',
              title: 'Plant & Crop Guides',
              desc: 'BRRI paddy, Rajshahi mango, winter potato blight, and Chhadbagan rooftop protocols.',
            },
            {
              path: 'animal-and-livestock',
              icon: 'pets',
              title: 'Animal & Livestock',
              desc: 'Dairy LSD/FMD isolation, Black Bengal PPR vaccine schedule, and poultry biosecurity.',
            },
            {
              path: 'disease-symptom-checker',
              icon: 'document_scanner',
              title: 'Symptom Checker',
              desc: 'Step-by-step triage matrix to separate fungal blight, pests, and nutrient deficiency.',
            },
            {
              path: 'find-vet-doctors',
              icon: 'medical_services',
              title: 'Verified Vet Roster',
              desc: 'Book telehealth consultations with BVC-registered vets and DAE agronomists.',
            },
          ].map((pillar) => (
            <button
              key={pillar.path}
              type="button"
              onClick={() => onNavigate(pillar.path)}
              className="text-left p-5 rounded-xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm hover:shadow-md hover:border-primary/40 transition-all flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-2.5">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary-fixed text-on-primary-fixed-variant">
                  <span className="material-symbols-outlined text-[22px]">{pillar.icon}</span>
                </span>
                <h2 className="font-display text-lg font-semibold text-on-surface">
                  {pillar.title}
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">{pillar.desc}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                Open Module
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Guides Preview */}
      <section className="w-full px-4 md:px-8 py-8 bg-surface-container-low/50">
        <div className="max-w-7xl mx-auto space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-on-surface">
                Featured Seasonal Guides
              </h2>
              <p className="text-sm text-on-surface-variant mt-0.5">
                Most referenced protocols this week across Bangladesh.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('plant-guides')}
              className="text-sm font-semibold text-primary hover:underline cursor-pointer shrink-0"
            >
              View All Plant Guides →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((guide) => (
              <div
                key={guide.id}
                onClick={() => onNavigate('plant-guides')}
                className="bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/40 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col"
              >
                <div className="h-44 w-full overflow-hidden">
                  <SmartImage
                    src={guide.imageUrl}
                    alt={guide.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackIcon={guide.kickerIcon}
                  />
                </div>
                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-primary">
                      {guide.categoryLabel} · {guide.readTime}
                    </div>
                    <h3 className="font-display text-base font-semibold text-on-surface mt-1">
                      {guide.title}
                    </h3>
                  </div>
                  <p className="text-xs text-on-surface-variant line-clamp-2">{guide.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Ask Banner */}
      <section className="w-full px-4 md:px-8 py-8">
        <div className="max-w-7xl mx-auto bg-inverse-surface text-inverse-on-surface rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl md:text-2xl font-bold">
              Need Field Advice for Your Crop or Herd Today?
            </h2>
            <p className="text-sm text-surface-container max-w-2xl">
              Post symptoms to our DAE agronomists &amp; BVC veterinarians or call 16123 toll-free.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenAskModal}
              className="px-5 py-2.5 rounded-lg bg-primary-fixed text-on-primary-fixed text-sm font-semibold hover:brightness-105 cursor-pointer"
            >
              Ask a Question
            </button>
            <button
              type="button"
              onClick={() => onNavigate('community-qa')}
              className="px-5 py-2.5 rounded-lg bg-surface-container-lowest/10 text-inverse-on-surface text-sm font-semibold hover:bg-surface-container-lowest/20 cursor-pointer"
            >
              Browse Forum
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
