"use client";
import { useContent } from '../../lib/useContent';
import { CARE_GUIDES as CARE_GUIDES_DATA, DISEASES_CATALOG as DISEASES_CATALOG_DATA, DISTRICT_ALERTS as DISTRICT_ALERTS_DATA } from '../../data/disease/agroVetData.js';

export const SecondaryViews = ({ page, onNavigate, onStartTriage, onOpenDossier }) => {
  const CARE_GUIDES = useContent('care-guides', CARE_GUIDES_DATA);
  const DISEASES_CATALOG = useContent('diseases', DISEASES_CATALOG_DATA);
  const DISTRICT_ALERTS = useContent('district-alerts', DISTRICT_ALERTS_DATA);
  if (page === 'home') {
    return (
      <section className="w-full px-4 md:px-8 py-10">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Hero Summary */}
          <div className="bg-surface-container-lowest rounded-2xl p-8 md:p-10 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs uppercase tracking-wider text-primary font-bold">
                Bangladesh 64-District AgroVet Platform
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-on-surface leading-tight text-balance">
                Unified Symptom Triage &amp; Preventive Care for Crops and Livestock
              </h1>
              <p className="text-base text-on-surface-variant max-w-2xl">
                Built with BARI, BRRI, and DLS diagnostic protocols to protect winter potato fields,
                Boro paddy, commercial poultry sheds, and smallholder dairy cattle.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onStartTriage('plant')}
                  className="px-5 py-3 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">psychiatry</span>
                  <span>Launch Crop Symptom Checker</span>
                </button>
                <button
                  type="button"
                  onClick={() => onStartTriage('animal')}
                  className="px-5 py-3 rounded-lg bg-secondary-fixed text-on-secondary-fixed text-sm font-semibold hover:bg-secondary-fixed-dim transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">pets</span>
                  <span>Launch Livestock Triage</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="bg-surface-container-low p-4 rounded-xl space-y-1">
                <span className="font-mono text-2xl font-bold text-primary tabular-nums">64</span>
                <p className="text-xs font-semibold text-on-surface">Districts Monitored</p>
                <p className="text-[11px] text-on-surface-variant">Live BMD humidity alerts</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl space-y-1">
                <span className="font-mono text-2xl font-bold text-secondary tabular-nums">16123</span>
                <p className="text-xs font-semibold text-on-surface">Krishi &amp; Vet Helpline</p>
                <p className="text-[11px] text-on-surface-variant">Toll-free escalation</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl space-y-1">
                <span className="font-mono text-2xl font-bold text-on-surface tabular-nums">
                  {DISEASES_CATALOG.length}
                </span>
                <p className="text-xs font-semibold text-on-surface">Pathology Dossiers</p>
                <p className="text-[11px] text-on-surface-variant">Bilingual EN / বাংলা</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl space-y-1">
                <span className="font-mono text-2xl font-bold text-tertiary tabular-nums">
                  {DISTRICT_ALERTS.length}
                </span>
                <p className="text-xs font-semibold text-on-surface">Regional Threat Radars</p>
                <p className="text-[11px] text-on-surface-variant">Seasonal outbreak index</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => onNavigate('plant-guides')}
              className="text-left bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-all space-y-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-primary text-[28px]">eco</span>
              <h2 className="text-lg font-bold text-on-surface">Seasonal Plant Guides</h2>
              <p className="text-sm text-on-surface-variant">
                Rabi potato blight protection, Boro paddy nitrogen balance, and orchard checklists.
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('animal-and-livestock')}
              className="text-left bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-all space-y-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-secondary text-[28px]">vaccines</span>
              <h2 className="text-lg font-bold text-on-surface">Livestock &amp; Poultry Care</h2>
              <p className="text-sm text-on-surface-variant">
                DLS vaccination calendars for cattle, Black Bengal goats, and broiler biosecurity.
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('find-vet-doctors')}
              className="text-left bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-all space-y-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-tertiary text-[28px]">
                video_call
              </span>
              <h2 className="text-lg font-bold text-on-surface">Telehealth Clinician Roster</h2>
              <p className="text-sm text-on-surface-variant">
                Book same-day consultations with registered veterinarians and crop specialists.
              </p>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const targetDomain = page === 'plant-guides' ? 'plant' : 'animal';
  const guides = CARE_GUIDES.filter((g) => g.domain === targetDomain);

  return (
    <section className="w-full px-4 md:px-8 py-10">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-primary font-bold">
              {targetDomain === 'plant' ? 'DAE & BARI Agronomy Guides' : 'DLS & BLRI Husbandry'}
            </span>
            <h1 className="font-display text-3xl font-bold text-on-surface mt-1">
              {targetDomain === 'plant'
                ? 'Plant & Crop Protection Guides'
                : 'Animal, Dairy & Poultry Welfare Guides'}
            </h1>
            <p className="text-sm text-on-surface-variant max-w-2xl mt-1">
              Field-ready preventive calendars and containment checklists calibrated for Bangladesh
              agro-ecological zones.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onStartTriage(targetDomain)}
            className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors self-start cursor-pointer whitespace-nowrap"
          >
            Open {targetDomain === 'plant' ? 'Crop' : 'Livestock'} Symptom Checker
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guides.map((guide) => {
            const linkedDisease = DISEASES_CATALOG.find((d) => d.id === guide.linkedDiseaseId);
            return (
              <article
                key={guide.id}
                className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-on-surface-variant">
                    <span className="font-semibold text-primary">{guide.season}</span>
                    <span>{guide.region}</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-on-surface">{guide.title}</h2>
                    <p className="text-sm font-semibold text-primary">{guide.titleBn}</p>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{guide.summary}</p>
                  <ul className="space-y-2 pt-1">
                    {guide.checklist.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-on-surface">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5 shrink-0">
                          check_circle
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {linkedDisease && (
                  <div className="pt-4 border-t border-surface-container flex items-center justify-between">
                    <span className="text-xs text-on-surface-variant">
                      Primary Focus: <strong>{linkedDisease.title}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenDossier(linkedDisease)}
                      className="px-3 py-1.5 rounded-lg bg-surface-container text-xs font-semibold text-on-surface hover:bg-surface-container-high cursor-pointer"
                    >
                      View Pathology Dossier
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
