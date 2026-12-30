"use client";
import { useContent } from '../../lib/useContent';
import { useMemo, useState } from 'react';
import { LIVESTOCK_GUIDES as LIVESTOCK_GUIDES_DATA, UI_COPY, VAX_SCHEDULES as VAX_SCHEDULES_DATA } from '../../data/nature/natureCareData';
import { GuideModal } from './GuideModal';

export function AnimalLivestockView({ lang, onNavigate }) {
  const LIVESTOCK_GUIDES = useContent('livestock-guides', LIVESTOCK_GUIDES_DATA);
  const VAX_SCHEDULES = useContent('vaccine-schedules', VAX_SCHEDULES_DATA);
  const [activeSpecies, setActiveSpecies] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeVaxTab, setActiveVaxTab] = useState('cattle');
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  const t = UI_COPY[lang];

  const speciesTabs = [
    { id: 'all', icon: 'apps', label: 'All Species', labelBn: 'সকল প্রজাতি' },
    { id: 'cattle', icon: 'agriculture', label: 'Dairy & Beef Cattle', labelBn: 'দুগ্ধ ও মাংসাল গরু' },
    { id: 'goat', icon: 'grass', label: 'Goats & Sheep', labelBn: 'ছাগল ও ভেড়া' },
    { id: 'poultry', icon: 'egg_alt', label: 'Poultry & Ducks', labelBn: 'হাঁস ও মুরগি' },
    { id: 'fish', icon: 'water', label: 'Fisheries', labelBn: 'মৎস্য ও পুকুর' },
    { id: 'pet', icon: 'pets', label: 'Companion Pets', labelBn: 'পোষা প্রাণী' },
  ];

  const vaxTabs = [
    { id: 'cattle', label: 'Cattle & Buffalo', labelBn: 'গরু ও মহিষ' },
    { id: 'goat', label: 'Goats & Sheep', labelBn: 'ছাগল ও ভেড়া' },
    { id: 'poultry', label: 'Poultry & Ducks', labelBn: 'হাঁস ও মুরগি' },
  ];

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LIVESTOCK_GUIDES.filter((guide) => {
      const matchesSpecies = activeSpecies === 'all' || guide.species === activeSpecies;
      const searchable = [
        guide.keywords,
        guide.title,
        guide.titleBn,
        guide.summary,
        guide.summaryBn,
        guide.speciesLabel,
      ]
        .join(' ')
        .toLowerCase();
      const matchesQuery = !q || searchable.includes(q);
      return matchesSpecies && matchesQuery;
    });
  }, [LIVESTOCK_GUIDES, activeSpecies, searchQuery]);

  const vaxRows = VAX_SCHEDULES[activeVaxTab];

  const modalData = selectedGuide
    ? {
        categoryLabel: lang === 'bn' ? selectedGuide.speciesLabelBn : selectedGuide.speciesLabel,
        title: lang === 'bn' ? selectedGuide.titleBn : selectedGuide.title,
        summary: lang === 'bn' ? selectedGuide.summaryBn : selectedGuide.summary,
        steps: selectedGuide.steps,
        clinicalNote: lang === 'bn' ? selectedGuide.clinicalNoteBn : selectedGuide.clinicalNote,
        actionLabel: lang === 'bn' ? 'ভেট ডাক্তারের পরামর্শ নিন' : 'Consult Livestock Vet',
        onAction: () => onNavigate('find-vet-doctors'),
      }
    : null;

  return (
    <div className="flex flex-col w-full">
      {/* Top DLS Seasonal Advisory Bar */}
      <section className="w-full bg-surface-container-high px-4 sm:px-6 lg:px-8 py-2.5 border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-secondary-fixed text-secondary shrink-0">
              <span className="material-symbols-outlined text-[18px]">vaccines</span>
            </span>
            <p className="text-sm text-on-surface">
              <strong className="font-semibold">{t.advisoryPrefix}</strong> {t.advisoryBody}
            </p>
          </div>
          <a
            href="#vaccination-schedule"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:underline whitespace-nowrap shrink-0"
          >
            <span>{t.viewCalendar}</span>
            <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
          </a>
        </div>
      </section>

      {/* Hero & Herd Health Snapshot */}
      <section className="w-full bg-gradient-to-b from-surface-container-low/70 via-surface to-surface px-4 sm:px-6 lg:px-8 pt-8 pb-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
              <span className="material-symbols-outlined text-[16px]">pets</span>
              <span>{t.heroKicker}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface tracking-tight text-balance leading-[1.15]">
              {t.heroTitleLead}{' '}
              <span className="text-secondary">{t.heroTitleAccent}</span>{' '}
              {t.heroTitleTail}
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed text-pretty">
              {t.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('find-vet-doctors')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">videocam</span>
                <span>{t.ctaBookVet}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('disease-symptom-checker')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant text-sm font-semibold hover:bg-surface-container transition-colors whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  stethoscope
                </span>
                <span>{t.ctaCheckSymptoms}</span>
              </button>
              <a
                href="tel:16123"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-error-container text-on-error-container text-sm font-semibold hover:brightness-95 transition-all whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]">call</span>
                <span>{t.ctaEmergency}</span>
              </a>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-4">
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/40 space-y-4">
              <div className="flex items-center justify-between gap-3 text-xs font-semibold">
                <span className="text-on-surface-variant tracking-wide">
                  {t.networkTitle}
                </span>
                <span className="text-tertiary flex items-center gap-1 whitespace-nowrap">
                  <span className="material-symbols-outlined text-[15px]">location_on</span>
                  {t.networkDistricts}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-lg bg-surface-container-low">
                  <div className="font-display text-xl font-bold text-primary tabular-nums">
                    48,200+
                  </div>
                  <div className="text-xs text-on-surface-variant mt-0.5">
                    {t.statFarmsLabel}
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-secondary-fixed/50">
                  <div className="font-display text-xl font-bold text-secondary tabular-nums">
                    312
                  </div>
                  <div className="text-xs text-on-surface-variant mt-0.5">
                    {t.statVetsLabel}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-surface-container text-sm">
                <span className="text-on-surface-variant">{t.statWaitLabel}</span>
                <span className="font-mono text-sm font-semibold text-primary tabular-nums">
                  &lt; 12 mins
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Species Filter & Search Console */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/40 flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter guides by species"
          >
            {speciesTabs.map((tab) => {
              const isActive = activeSpecies === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSpecies(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
                  <span>{lang === 'bn' ? tab.labelBn : tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center bg-surface-container-low px-3.5 py-2 rounded-lg border border-outline-variant/60 xl:w-72 shrink-0 focus-within:ring-2 focus-within:ring-primary">
            <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label="Search animal care guides"
              className="w-full bg-transparent text-on-surface text-sm focus:outline-none placeholder:text-outline"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="text-on-surface-variant hover:text-on-surface ml-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Animal & Livestock Care Guides Grid */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-2xl font-bold text-on-surface">
                {t.guidesSectionTitle}
              </h2>
              <p className="text-sm text-on-surface-variant mt-0.5">
                {t.guidesSectionSubtitle}
              </p>
            </div>
            <span className="text-sm font-medium text-on-surface-variant tabular-nums whitespace-nowrap">
              {lang === 'bn'
                ? `${LIVESTOCK_GUIDES.length}টির মধ্যে ${filteredGuides.length}টি গাইড দেখানো হচ্ছে`
                : `Showing ${filteredGuides.length} of ${LIVESTOCK_GUIDES.length} guides`}
            </span>
          </div>

          {filteredGuides.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredGuides.map((guide) => {
                const isBroken = failedImages[guide.id];
                return (
                  <article
                    key={guide.id}
                    className="flex flex-col h-full bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/40 hover:shadow-md transition-shadow"
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-surface-container">
                      {!isBroken ? (
                        <img
                          src={guide.imageUrl}
                          alt={guide.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [guide.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary-fixed/60 to-surface-container flex flex-col items-center justify-center gap-2 text-primary p-4 text-center">
                          <span className="material-symbols-outlined text-[36px]">
                            {guide.kickerIcon}
                          </span>
                          <span className="text-xs font-semibold">
                            {lang === 'bn' ? guide.speciesLabelBn : guide.speciesLabel}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
                      <span className="absolute bottom-2.5 left-3 text-xs font-semibold text-white tracking-wide">
                        {lang === 'bn' ? guide.speciesLabelBn : guide.speciesLabel}
                      </span>
                    </div>

                    <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-secondary">
                          <span className="material-symbols-outlined text-[15px]">
                            {guide.kickerIcon}
                          </span>
                          <span>{lang === 'bn' ? guide.kickerBn : guide.kicker}</span>
                        </div>
                        <h3 className="font-display text-lg font-semibold text-on-surface leading-snug text-balance">
                          {lang === 'bn' ? guide.titleBn : guide.title}
                        </h3>
                        <p className="text-sm text-on-surface-variant leading-relaxed text-pretty">
                          {lang === 'bn' ? guide.summaryBn : guide.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-surface-container flex items-center justify-between gap-2">
                        <span className="text-xs text-on-surface-variant tabular-nums">
                          {lang === 'bn' ? guide.readTimeBn : guide.readTime}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedGuide(guide)}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline cursor-pointer whitespace-nowrap"
                        >
                          <span>{t.readGuide}</span>
                          <span className="material-symbols-outlined text-[17px]">
                            arrow_forward
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-surface-container-low rounded-xl p-10 text-center space-y-3 border border-outline-variant/30">
              <span className="material-symbols-outlined text-[40px] text-on-surface-variant">
                search_off
              </span>
              <h3 className="font-display text-lg font-semibold text-on-surface">
                {lang === 'bn'
                  ? 'কোনো পশুপালন গাইড পাওয়া যায়নি'
                  : 'No matching animal care guides found'}
              </h3>
              <p className="text-sm text-on-surface-variant">
                {lang === 'bn'
                  ? 'অনুসন্ধান মুছে ফেলুন অথবা সকল প্রজাতিতে ফিরে যান।'
                  : 'Try clearing your search or switching back to All Species.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveSpecies('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
              >
                {lang === 'bn' ? 'ফিল্টার রিসেট করুন' : 'Reset Filters'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Vaccination & Deworming Calendar */}
      <section
        id="vaccination-schedule"
        className="w-full px-4 sm:px-6 lg:px-8 py-10 bg-surface-container-low/60 border-y border-outline-variant/30"
      >
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-wider text-primary uppercase">
                {t.vaxKicker}
              </p>
              <h2 className="font-display text-2xl font-bold text-on-surface mt-1">
                {t.vaxTitle}
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">{t.vaxSubtitle}</p>
            </div>

            <div
              className="inline-flex bg-surface-container-high p-1 rounded-xl shrink-0 self-start md:self-auto"
              role="tablist"
              aria-label="Vaccination species category"
            >
              {vaxTabs.map((tab) => {
                const isActive = activeVaxTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveVaxTab(tab.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {lang === 'bn' ? tab.labelBn : tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant/40 text-xs font-semibold text-on-surface-variant tracking-wide">
                    <th className="py-3.5 px-5">
                      {lang === 'bn' ? 'রোগ / টিকার নাম' : 'Disease / Vaccine'}
                    </th>
                    <th className="py-3.5 px-5">
                      {lang === 'bn' ? 'প্রথম ডোজের বয়স' : 'First Dose Age'}
                    </th>
                    <th className="py-3.5 px-5">
                      {lang === 'bn' ? 'বুস্টার / পুনরাবৃত্তি' : 'Booster / Repeat'}
                    </th>
                    <th className="py-3.5 px-5">
                      {lang === 'bn' ? 'প্রয়োগ পদ্ধতি ও মাত্রা' : 'Route & Dose'}
                    </th>
                    <th className="py-3.5 px-5">
                      {lang === 'bn' ? 'সরকারি সরবরাহ' : 'DLS Govt Supply'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container text-sm">
                  {vaxRows.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-surface-container-low/50 transition-colors"
                    >
                      <td className="py-3.5 px-5 font-semibold text-on-surface">
                        {lang === 'bn' ? row.nameBn : row.name}
                      </td>
                      <td className="py-3.5 px-5 tabular-nums text-on-surface-variant whitespace-nowrap">
                        {lang === 'bn' ? row.ageBn : row.age}
                      </td>
                      <td className="py-3.5 px-5 text-on-surface-variant">
                        {lang === 'bn' ? row.boosterBn : row.booster}
                      </td>
                      <td className="py-3.5 px-5 font-mono text-xs text-on-surface tabular-nums whitespace-nowrap">
                        {lang === 'bn' ? row.routeBn : row.route}
                      </td>
                      <td className="py-3.5 px-5 font-medium text-primary whitespace-nowrap">
                        {lang === 'bn' ? row.supplyBn : row.supply}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Livestock First-Aid & Telehealth CTA */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-7xl mx-auto bg-inverse-surface text-inverse-on-surface rounded-2xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-error-container">
              <span className="material-symbols-outlined text-[18px]">e911_emergency</span>
              <span>{t.redFlagsBadge}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-inverse-on-surface leading-snug text-balance">
              {t.redFlagsTitle}
            </h2>
            <p className="text-sm sm:text-base text-surface-container max-w-2xl leading-relaxed">
              {t.redFlagsBody}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('find-vet-doctors')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-secondary-container text-on-secondary-container text-sm font-semibold hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]">videocam</span>
                <span>{t.startVideoConsult}</span>
              </button>
              <a
                href="tel:16123"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-lowest/12 text-inverse-on-surface text-sm font-semibold hover:bg-surface-container-lowest/20 transition-all whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]">call</span>
                <span>{t.callHelpline}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-3.5">
            <div className="bg-surface-container-lowest/10 p-4 rounded-xl flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary-fixed text-[22px] mt-0.5 shrink-0">
                warning
              </span>
              <div>
                <div className="text-sm font-semibold text-inverse-on-surface">
                  {lang === 'bn' ? 'হঠাৎ পেট ফাঁপা (Acute Bloat)' : 'Acute Bloat (পেট ফাঁপা)'}
                </div>
                <p className="text-xs sm:text-sm text-surface-container mt-0.5 leading-relaxed">
                  {lang === 'bn'
                    ? 'বাম দিকের পেট ফুলে ওঠা ও শ্বাসকষ্ট—গরুকে দাঁড় করিয়ে রাখুন এবং তাৎক্ষণিক ভেটকে কল করুন।'
                    : 'Left-flank swelling & labored breathing—keep standing and call vet immediately.'}
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest/10 p-4 rounded-xl flex items-start gap-3">
              <span className="material-symbols-outlined text-primary-fixed text-[22px] mt-0.5 shrink-0">
                thermostat
              </span>
              <div>
                <div className="text-sm font-semibold text-inverse-on-surface">
                  {lang === 'bn'
                    ? '১০৪°ফা. বেশি জ্বর ও মুখে ঘা'
                    : 'Fever > 104°F with Mouth Lesions'}
                </div>
                <p className="text-xs sm:text-sm text-surface-container mt-0.5 leading-relaxed">
                  {lang === 'bn'
                    ? 'সম্ভাব্য খুরারোগ (FMD); আক্রান্ত পশু আলাদা করে কাপড় কাচা সোডা দিয়ে গোয়াল ধুয়ে ফেলুন।'
                    : 'Possible FMD; isolate herd and disinfect shed floors with washing soda.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GuideModal
        guide={modalData}
        lang={lang}
        onClose={() => setSelectedGuide(null)}
      />
    </div>
  );
}
