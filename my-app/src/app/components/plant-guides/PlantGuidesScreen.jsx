"use client";
import { useContent } from '../../lib/useContent';
import { useMemo, useState } from "react";
import { SmartImage } from "../../components/plant-guides/SmartImage.jsx";
import { CROP_CALENDAR_DATA as CROP_CALENDAR_DATA_DATA, PLANT_GUIDES as PLANT_GUIDES_DATA, TRANSLATIONS } from "../../data/plant/natureCareData.js";

const PLANT_CATEGORIES = [
  { id: "all", icon: "apps", labelEn: "All Plants", labelBn: "সকল উদ্ভিদ" },
  { id: "crops", icon: "grass", labelEn: "Field Crops", labelBn: "মাঠ ফসল" },
  { id: "orchards", icon: "park", labelEn: "Fruits & Orchards", labelBn: "ফল ও বাগান" },
  { id: "vegetables", icon: "nutrition", labelEn: "Vegetables", labelBn: "শাকসবজি" },
  { id: "rooftop", icon: "potted_plant", labelEn: "Rooftop & Indoor", labelBn: "ছাদবাগান ও ইনডোর" },
  { id: "soil", icon: "compost", labelEn: "Soil & Fertilizer", labelBn: "মাটি ও সার" },
];

export const PlantGuidesScreen = ({ lang, onNavigate, onOpenGuide }) => {
  const CROP_CALENDAR_DATA = useContent('crop-calendar', CROP_CALENDAR_DATA_DATA);
  const PLANT_GUIDES = useContent('plant-guides', PLANT_GUIDES_DATA);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSeason, setActiveSeason] = useState("rabi");

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PLANT_GUIDES.filter((guide) => {
      const matchesCat = activeCategory === "all" || guide.category === activeCategory;
      const hay = `${guide.keywords || ""} ${guide.title || ""} ${guide.titleBn || ""} ${guide.summary || ""} ${guide.categoryLabel || ""}`.toLowerCase();
      const matchesQuery = !q || hay.includes(q);
      return matchesCat && matchesQuery;
    });
  }, [PLANT_GUIDES, activeCategory, searchQuery]);

  const calendarRows = CROP_CALENDAR_DATA[activeSeason] || [];

  return (
    <div className="flex flex-col w-full">
      {/* Top DAE AgroMet Advisory Bar */}
      <section className="w-full bg-surface-container-high px-4 md:px-8 py-2.5 border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary-fixed text-on-primary-fixed-variant shrink-0">
              <span className="material-symbols-outlined text-[18px]">eco</span>
            </span>
            <p className="text-sm text-on-surface">
              <strong className="font-semibold">{t.advisoryPrefix}</strong> {t.advisoryText}
            </p>
          </div>
          <a
            href="#crop-calendar"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline shrink-0 whitespace-nowrap"
          >
            <span>{t.viewCropCalendar}</span>
            <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
          </a>
        </div>
      </section>

      {/* Hero & Botanical Care Snapshot */}
      <section className="w-full bg-gradient-to-b from-surface-container-low/65 via-surface to-surface px-4 md:px-8 pt-8 pb-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-on-primary-fixed-variant">
              <span className="material-symbols-outlined text-[17px] text-primary">psychiatry</span>
              <span>{t.heroBadge}</span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3rem)] leading-[1.15] font-bold text-on-surface tracking-tight text-balance">
              {t.heroTitlePrefix}
              <span className="text-primary">{t.heroTitleAccent}</span>
              {t.heroTitleSuffix}
            </h1>

            <p className="text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed text-pretty">
              {t.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate("disease-symptom-checker")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold shadow-sm hover:bg-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">document_scanner</span>
                <span>{t.scanLeafBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("community-qa")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant text-sm font-semibold hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] text-primary">forum</span>
                <span>{t.askAgronomistBtn}</span>
              </button>
              <a
                href="tel:16123"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary-fixed text-on-secondary-fixed text-sm font-semibold hover:bg-secondary-fixed-dim transition-colors whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">call</span>
                <span>{t.krishiCallBtn}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-md border border-outline-variant/40 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wide text-on-surface-variant">
                  {t.kbHeader}
                </span>
                <span className="text-xs font-semibold text-tertiary whitespace-nowrap">
                  {t.kbZones}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-lg bg-surface-container-low">
                  <div className="font-display text-2xl text-primary font-bold tabular-nums">
                    {t.kbGuidesCount}
                  </div>
                  <div className="text-xs font-medium text-on-surface-variant mt-0.5">
                    {t.kbGuidesLabel}
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-primary-fixed/40">
                  <div className="font-display text-2xl text-primary font-bold tabular-nums">
                    {t.kbAccuracyCount}
                  </div>
                  <div className="text-xs font-medium text-on-surface-variant mt-0.5">
                    {t.kbAccuracyLabel}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-surface-container text-sm">
                <span className="text-on-surface-variant">{t.kbAdvisoryLabel}</span>
                <span className="font-mono text-xs font-semibold text-primary">
                  {t.kbAdvisoryValue}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter & Search Console */}
      <section className="w-full px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/30 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Plant Categories">
            {PLANT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-primary text-on-primary shadow-sm"
                      : "bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">{cat.icon}</span>
                  <span>{lang === "bn" ? cat.labelBn : cat.labelEn}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center bg-surface-container-low px-3 py-2 rounded-lg border border-outline-variant/50 lg:w-72 shrink-0">
            <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label="Search plant guides"
              className="w-full bg-transparent text-on-surface text-sm focus:outline-none placeholder:text-outline"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-on-surface-variant hover:text-on-surface ml-1 cursor-pointer"
                aria-label="Clear search"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Plant & Crop Care Guides Grid */}
      <section className="w-full px-4 md:px-8 py-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-2xl font-bold text-on-surface">{t.gridTitle}</h2>
              <p className="text-sm text-on-surface-variant mt-0.5">{t.gridSubtitle}</p>
            </div>
            <span className="text-sm font-medium text-on-surface-variant tabular-nums shrink-0">
              Showing {filteredGuides.length} of {PLANT_GUIDES.length} guides
            </span>
          </div>

          {filteredGuides.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredGuides.map((guide) => (
                <article
                  key={guide.id}
                  className="flex flex-col h-full bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant/40 hover:shadow-md transition-shadow"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-surface-container">
                    <SmartImage
                      src={guide.imageUrl}
                      alt={guide.imageAlt || guide.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      fallbackIcon={guide.kickerIcon}
                      fallbackLabel={guide.categoryLabel}
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div className="space-y-2">
                      <div
                        className={`flex items-center gap-1.5 text-xs font-semibold ${
                          guide.kickerColor === "secondary" ? "text-secondary" : "text-primary"
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          {guide.kickerIcon}
                        </span>
                        <span>
                          {lang === "bn" ? guide.categoryLabelBn : guide.categoryLabel} ·{" "}
                          {guide.kickerText}
                        </span>
                      </div>

                      <h3 className="font-display text-lg text-on-surface font-semibold leading-snug text-balance">
                        {lang === "bn" ? guide.titleBn : guide.title}
                      </h3>

                      <p className="text-sm text-on-surface-variant leading-relaxed text-pretty">
                        {lang === "bn" ? guide.summaryBn : guide.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-surface-container flex items-center justify-between">
                      <span className="text-xs font-medium text-on-surface-variant">
                        {guide.readTime}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenGuide({
                            badge: lang === "bn" ? guide.categoryLabelBn : guide.categoryLabel,
                            title: lang === "bn" ? guide.titleBn : guide.title,
                            imageUrl: guide.imageUrl,
                            imageAlt: guide.imageAlt || guide.title,
                            steps: guide.steps,
                            dosageNote: guide.dosageNote,
                            domain: "plant",
                          })
                        }
                        className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <span>{t.readCareGuide}</span>
                        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-surface-container-low rounded-xl p-12 text-center space-y-3 border border-outline-variant/30">
              <span className="material-symbols-outlined text-[40px] text-on-surface-variant">
                search_off
              </span>
              <h3 className="font-display text-lg font-semibold text-on-surface">
                No matching plant guides found
              </h3>
              <p className="text-sm text-on-surface-variant">
                Try clearing your search or switching back to All Plants.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
                className="px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Seasonal Crop & Fertilizer Calendar */}
      <section id="crop-calendar" className="w-full px-4 md:px-8 py-10 bg-surface-container-low/55">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-wide text-primary">{t.calendarKicker}</span>
              <h2 className="font-display text-2xl font-bold text-on-surface mt-1">
                {t.calendarTitle}
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">{t.calendarSubtitle}</p>
            </div>

            <div
              className="inline-flex bg-surface-container-high p-1 rounded-xl shrink-0 self-start md:self-auto"
              role="tablist"
              aria-label="Cropping Season"
            >
              {[
                { key: "rabi", label: "Rabi (Winter)" },
                { key: "kharif1", label: "Kharif-1 (Summer)" },
                { key: "kharif2", label: "Kharif-2 (Monsoon)" },
              ].map((season) => {
                const isActive = activeSeason === season.key;
                return (
                  <button
                    key={season.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSeason(season.key)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-primary text-on-primary shadow-sm"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    {season.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/40 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant/40 text-xs font-semibold text-on-surface-variant">
                    <th className="py-3.5 px-6">Crop / Plant</th>
                    <th className="py-3.5 px-6">Sowing / Transplanting Window</th>
                    <th className="py-3.5 px-6">Key NPK &amp; Micronutrients</th>
                    <th className="py-3.5 px-6">Primary Pest / Disease Watch</th>
                    <th className="py-3.5 px-6">DAE Extension Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container text-sm">
                  {calendarRows.map((row) => (
                    <tr key={row.crop} className="hover:bg-surface-container-low/50 transition-colors">
                      <td className="py-3.5 px-6 font-semibold text-on-surface">{row.crop}</td>
                      <td className="py-3.5 px-6 tabular-nums text-on-surface-variant">
                        {row.window}
                      </td>
                      <td className="py-3.5 px-6 text-on-surface-variant">{row.npk}</td>
                      <td className="py-3.5 px-6 font-medium text-secondary">{row.pest}</td>
                      <td className="py-3.5 px-6 text-xs font-semibold text-primary">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Leaf Triage & Community CTA Band */}
      <section className="w-full px-4 md:px-8 py-10">
        <div className="max-w-7xl mx-auto bg-inverse-surface text-inverse-on-surface rounded-2xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary-fixed">
              <span className="material-symbols-outlined text-[16px]">document_scanner</span>
              <span>{t.triageKicker}</span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-inverse-on-surface text-balance">
              {t.triageTitle}
            </h2>
            <p className="text-sm md:text-base text-surface-container max-w-2xl leading-relaxed">
              {t.triageSubtitle}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate("disease-symptom-checker")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-fixed text-on-primary-fixed text-sm font-semibold hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">stethoscope</span>
                <span>{t.openSymptomChecker}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("community-qa")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-lowest/10 text-inverse-on-surface text-sm font-semibold hover:bg-surface-container-lowest/20 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">forum</span>
                <span>{t.askCommunityForum}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-3">
            <div className="bg-surface-container-lowest/10 p-4 rounded-xl flex items-start gap-3">
              <span className="material-symbols-outlined text-primary-fixed text-[22px] mt-0.5">
                energy_savings_leaf
              </span>
              <div>
                <div className="text-sm font-semibold text-inverse-on-surface">
                  Nitrogen vs. Iron Chlorosis
                </div>
                <p className="text-xs md:text-sm text-surface-container mt-0.5 leading-relaxed">
                  Older leaves yellowing first signals Nitrogen lack; young leaves turning yellow
                  signals Iron/Zinc deficiency.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest/10 p-4 rounded-xl flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary-fixed text-[22px] mt-0.5">
                bug_report
              </span>
              <div>
                <div className="text-sm font-semibold text-inverse-on-surface">
                  Sap-Sucking Whiteflies &amp; Aphids
                </div>
                <p className="text-xs md:text-sm text-surface-container mt-0.5 leading-relaxed">
                  Check leaf undersides for sticky honeydew; install yellow sticky traps before
                  chemical sprays.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
