"use client";
import { useMemo, useState } from "react";
import { SmartImage } from "../../components/plant-guides/SmartImage.jsx";
import { ANIMAL_GUIDES, LIVESTOCK_SCHEDULES } from "../../data/plant/natureCareData.js";

const ANIMAL_CATEGORIES = [
  { id: "all", icon: "apps", label: "All Animals" },
  { id: "cattle", icon: "pets", label: "Dairy & Cattle" },
  { id: "goat", icon: "cruelty_free", label: "Goats & Sheep" },
  { id: "poultry", icon: "egg", label: "Poultry & Ducks" },
  { id: "pets", icon: "favorite", label: "Pets & Companion" },
];

export const AnimalLivestockScreen = ({ onNavigate, onOpenGuide }) => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [scheduleSpecies, setScheduleSpecies] = useState("cattle");

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ANIMAL_GUIDES.filter((g) => {
      const matchesCat = activeCategory === "all" || g.category === activeCategory;
      const hay = `${g.title || ""} ${g.summary || ""} ${g.categoryLabel || ""} ${g.kickerText || ""}`.toLowerCase();
      return matchesCat && (!q || hay.includes(q));
    });
  }, [activeCategory, searchQuery]);

  const scheduleRows = LIVESTOCK_SCHEDULES[scheduleSpecies] || [];

  return (
    <div className="flex flex-col w-full">
      {/* DLS Advisory Bar */}
      <section className="w-full bg-surface-container-high px-4 md:px-8 py-2.5 border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-secondary-fixed text-on-secondary-fixed shrink-0">
              <span className="material-symbols-outlined text-[18px]">vaccines</span>
            </span>
            <p className="text-sm text-on-surface">
              <strong className="font-semibold">DLS Livestock Advisory:</strong> Pre-monsoon
              Anthrax &amp; HS vaccination recommended across Sirajganj, Pabna &amp; Bogura dairy
              belts.
            </p>
          </div>
          <a
            href="#vaccination-schedule"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline shrink-0"
          >
            <span>View Vaccination Schedule</span>
            <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
          </a>
        </div>
      </section>

      {/* Hero */}
      <section className="w-full bg-gradient-to-b from-surface-container-low/65 via-surface to-surface px-4 md:px-8 pt-8 pb-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-on-primary-fixed-variant">
              <span className="material-symbols-outlined text-[17px] text-primary">
                health_and_safety
              </span>
              <span>Department of Livestock Services (DLS) &amp; BVC Aligned</span>
            </div>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3rem)] leading-[1.15] font-bold text-on-surface tracking-tight text-balance">
              Animal &amp; <span className="text-primary">Livestock Welfare</span> Guides
            </h1>
            <p className="text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Practical triage, vaccination timetables, biosecurity housing, and nutrition care for
              dairy cattle, Black Bengal goats, poultry flocks, and companion pets.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate("disease-symptom-checker")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold shadow-sm hover:bg-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">stethoscope</span>
                <span>Animal Symptom Checker</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("find-vet-doctors")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant text-sm font-semibold hover:bg-surface-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] text-primary">
                  video_call
                </span>
                <span>Book Vet Telehealth</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-md border border-outline-variant/40 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-on-surface-variant">
                  Veterinary Coverage
                </span>
                <span className="text-xs font-semibold text-tertiary">BVC Verified</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-lg bg-surface-container-low">
                  <div className="font-display text-2xl font-bold text-primary tabular-nums">
                    495
                  </div>
                  <div className="text-xs font-medium text-on-surface-variant">
                    Upazila Vet Desks
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-secondary-fixed/40">
                  <div className="font-display text-2xl font-bold text-secondary tabular-nums">
                    24/7
                  </div>
                  <div className="text-xs font-medium text-on-surface-variant">
                    16123 Helpline
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-surface-container text-sm">
                <span className="text-on-surface-variant">Protocol Standard</span>
                <span className="font-mono text-xs font-semibold text-primary">
                  DLS / BLRI 2025
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Console */}
      <section className="w-full px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/30 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {ANIMAL_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-primary text-on-primary shadow-sm"
                      : "bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">{cat.icon}</span>
                  <span>{cat.label}</span>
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
              placeholder="Search LSD, PPR, Ranikhet, rabies..."
              className="w-full bg-transparent text-sm text-on-surface focus:outline-none placeholder:text-outline"
            />
          </div>
        </div>
      </section>

      {/* Animal Guide Cards */}
      <section className="w-full px-4 md:px-8 py-6">
        <div className="max-w-7xl mx-auto space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-on-surface">
                Clinical &amp; Husbandry Care Protocols
              </h2>
              <p className="text-sm text-on-surface-variant mt-0.5">
                Reviewed by BVC-registered livestock and small-animal practitioners.
              </p>
            </div>
            <span className="text-sm text-on-surface-variant tabular-nums">
              Showing {filteredGuides.length} of {ANIMAL_GUIDES.length} guides
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {filteredGuides.map((guide) => (
              <article
                key={guide.id}
                className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between gap-4"
              >
                {guide.imageUrl && (
                  <div className="h-44 w-full overflow-hidden bg-surface-container">
                    <SmartImage
                      src={guide.imageUrl}
                      alt={guide.imageAlt || guide.title}
                      className="w-full h-full object-cover"
                      fallbackIcon={guide.speciesIcon || "pets"}
                      fallbackLabel={guide.categoryLabel}
                    />
                  </div>
                )}

                <div className="p-6 pb-0 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        guide.kickerColor === "secondary" ? "text-secondary" : "text-primary"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        {guide.kickerIcon}
                      </span>
                      <span>
                        {guide.categoryLabel} · {guide.kickerText}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-lg ${guide.accentBg || "bg-surface-container-low"}`}
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {guide.speciesIcon}
                      </span>
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-on-surface">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{guide.summary}</p>
                </div>

                <div className="px-6 py-4 border-t border-surface-container flex items-center justify-between">
                  <span className="text-xs font-medium text-on-surface-variant">
                    {guide.readTime}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenGuide({
                        badge: guide.categoryLabel,
                        title: guide.title,
                        imageUrl: guide.imageUrl,
                        imageAlt: guide.imageAlt || guide.title,
                        steps: guide.steps,
                        dosageNote: guide.dosageNote,
                        domain: "animal",
                      })
                    }
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline cursor-pointer"
                  >
                    <span>Read Care Protocol</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DLS Vaccination Schedule */}
      <section id="vaccination-schedule" className="w-full px-4 md:px-8 py-10 bg-surface-container-low/55">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-primary">DLS &amp; BLRI Immunization</span>
              <h2 className="font-display text-2xl font-bold text-on-surface mt-1">
                Herd &amp; Flock Vaccination Schedule
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Select species to review core immunization timing and booster intervals.
              </p>
            </div>

            <div className="inline-flex bg-surface-container-high p-1 rounded-xl shrink-0 self-start md:self-auto">
              {[
                { key: "cattle", label: "Cattle & Buffalo" },
                { key: "goat", label: "Goat & Sheep" },
                { key: "poultry", label: "Poultry & Duck" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setScheduleSpecies(tab.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-semibold transition-colors cursor-pointer ${
                    scheduleSpecies === tab.key
                      ? "bg-primary text-on-primary shadow-sm"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/40 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant/40 text-xs font-semibold text-on-surface-variant">
                    <th className="py-3.5 px-6">Vaccine / Dewormer</th>
                    <th className="py-3.5 px-6">Age / Stage</th>
                    <th className="py-3.5 px-6">Dosage &amp; Route</th>
                    <th className="py-3.5 px-6">Booster Interval</th>
                    <th className="py-3.5 px-6">DLS Field Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container text-sm">
                  {scheduleRows.map((row) => (
                    <tr key={row.vaccine} className="hover:bg-surface-container-low/50">
                      <td className="py-3.5 px-6 font-semibold text-on-surface">{row.vaccine}</td>
                      <td className="py-3.5 px-6 tabular-nums text-on-surface-variant">
                        {row.ageStage}
                      </td>
                      <td className="py-3.5 px-6 text-on-surface-variant">{row.dosage}</td>
                      <td className="py-3.5 px-6 font-medium text-secondary">{row.booster}</td>
                      <td className="py-3.5 px-6 text-xs font-semibold text-primary">
                        {row.dlsNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
