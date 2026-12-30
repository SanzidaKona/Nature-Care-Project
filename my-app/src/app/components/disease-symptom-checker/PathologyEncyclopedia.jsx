"use client";
import { useContent } from '../../lib/useContent';
import { useMemo, useState } from 'react';
import { DISEASES_CATALOG as DISEASES_CATALOG_DATA } from '../../data/disease/agroVetData.js';
import { SmartImage } from './SmartImage.jsx';

export const PathologyEncyclopedia = ({ language, onOpenDossier }) => {
  const DISEASES_CATALOG = useContent('diseases', DISEASES_CATALOG_DATA);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts = {
      all: DISEASES_CATALOG.length,
      viral: 0,
      fungal: 0,
      bacterial: 0,
      parasitic: 0,
      deficiency: 0,
    };
    for (const item of DISEASES_CATALOG) {
      counts[item.category] += 1;
    }
    return counts;
  }, [DISEASES_CATALOG]);

  const filteredDiseases = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return DISEASES_CATALOG.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${item.title} ${item.titleBn} ${item.pathogenName} ${item.primaryHost} ${item.searchKeywords}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [DISEASES_CATALOG, selectedCategory, searchQuery]);

  const categories = [
    { id: 'all', label: `All Pathogens (${categoryCounts.all})` },
    { id: 'viral', label: `Viral (${categoryCounts.viral})` },
    { id: 'fungal', label: `Fungal (${categoryCounts.fungal})` },
    { id: 'bacterial', label: `Bacterial (${categoryCounts.bacterial})` },
    { id: 'parasitic', label: `Parasitic (${categoryCounts.parasitic})` },
    { id: 'deficiency', label: `Nutritional (${categoryCounts.deficiency})` },
  ];

  const getBadgeToneClass = (tone) => {
    switch (tone) {
      case 'error':
        return 'bg-error-container text-on-error-container';
      case 'secondary':
        return 'bg-secondary-fixed text-on-secondary-fixed';
      case 'tertiary':
        return 'bg-tertiary-fixed text-on-tertiary-fixed';
      default:
        return 'bg-primary-fixed text-on-primary-fixed';
    }
  };

  const getFooterToneClass = (tone) => {
    switch (tone) {
      case 'error':
        return 'text-error';
      case 'primary':
        return 'text-primary';
      case 'tertiary':
        return 'text-tertiary-container';
      default:
        return 'text-on-surface-variant';
    }
  };

  return (
    <section className="w-full px-4 md:px-8 py-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* Section Header & Filter Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-primary font-bold">
              {language === 'bn' ? 'বিশেষজ্ঞ যাচাইকৃত তথ্যভাণ্ডার' : 'Peer-Reviewed Repository'}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-on-surface">
              {language === 'bn'
                ? 'কৃষি ও প্রাণিসম্পদ রোগ বিশ্বকোষ'
                : 'Agro-Veterinary Pathogen Encyclopedia'}
            </h2>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Search Input Field */}
        <div className="relative w-full max-w-xl">
          <span className="material-symbols-outlined absolute left-4 top-3.5 text-on-surface-variant text-[20px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name in English or বাংলা (e.g. Anthrax, ধানের ব্লাস্ট, FMD)..."
            className="w-full bg-surface-container-lowest pl-12 pr-10 py-3 rounded-xl shadow-sm text-on-surface text-base placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-3 p-1 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
        </div>

        {/* Encyclopedia Grid */}
        {filteredDiseases.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-xl p-10 text-center space-y-3 shadow-sm">
            <span className="material-symbols-outlined text-[40px] text-on-surface-variant">
              manage_search
            </span>
            <h3 className="font-display text-lg font-semibold text-on-surface">
              No matching pathology records found
            </h3>
            <p className="text-sm text-on-surface-variant max-w-md mx-auto">
              Try searching with a crop name (Potato, Paddy, Brinjal), animal species (Cattle,
              Poultry), or reset the pathogen category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDiseases.map((disease) => (
              <article
                key={disease.id}
                className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${getBadgeToneClass(
                        disease.categoryBadgeTone
                      )}`}
                    >
                      {disease.categoryBadge}
                    </span>
                    <span className="font-mono text-xs text-on-surface-variant font-medium text-right">
                      {disease.pathogenName}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-on-surface">{disease.title}</h3>
                    <p className="text-sm text-primary font-semibold">{disease.titleBn}</p>
                  </div>

                  <div className="relative h-44 rounded-lg overflow-hidden">
                    <SmartImage
                      src={disease.imageUrl}
                      alt={disease.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackIcon={disease.domain === 'plant' ? 'psychiatry' : 'pets'}
                      fallbackLabel={disease.title}
                    />
                    <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-surface/90 text-on-surface text-[11px] font-semibold">
                      {disease.primaryHost}
                    </div>
                  </div>

                  <div className="space-y-1.5 text-sm text-on-surface-variant">
                    <p>
                      <strong className="text-on-surface font-semibold">Key Symptoms:</strong>{' '}
                      {disease.keySymptoms}
                    </p>
                    <p>
                      <strong className="text-on-surface font-semibold">Transmission:</strong>{' '}
                      {disease.transmission}
                    </p>
                  </div>

                  <div
                    className={`p-3 rounded-lg space-y-1 ${
                      disease.protocolTone === 'alert'
                        ? 'bg-error-container/30'
                        : 'bg-surface-container-low'
                    }`}
                  >
                    <div
                      className={`text-xs font-bold flex items-center gap-1 ${
                        disease.protocolTone === 'alert' ? 'text-error' : 'text-on-surface'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[16px] ${
                          disease.protocolTone === 'alert'
                            ? 'text-error'
                            : disease.domain === 'plant'
                              ? 'text-primary'
                              : 'text-secondary'
                        }`}
                      >
                        {disease.protocolIcon}
                      </span>
                      <span>{disease.protocolTitle}</span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {disease.protocolText}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-surface-container flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold ${getFooterToneClass(
                      disease.footerStatusTone
                    )}`}
                  >
                    {disease.footerStatus}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenDossier(disease)}
                    className="px-3 py-1.5 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Pathology Dossier
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Professional Disclaimer Notice Card */}
        <div className="w-full bg-surface-container-high rounded-xl p-6 flex flex-col sm:flex-row items-center gap-4 shadow-sm">
          <span className="material-symbols-outlined text-secondary text-[40px] shrink-0">
            local_hospital
          </span>
          <div className="space-y-1 flex-1">
            <h4 className="text-lg font-bold text-on-surface">
              Standard Diagnostic Advisory &amp; Emergency Escalation
            </h4>
            <p className="text-sm text-on-surface-variant">
              The algorithmic symptom checker and biological catalog are designed for field triage
              and awareness. When in doubt, consult a registered Upazila Veterinary Surgeon (DLS) or
              Sub-Assistant Agriculture Officer (SAAO / DAE) immediately before administering heavy
              systemic prescription chemicals or broad-spectrum livestock vaccines.
            </p>
          </div>
          <a
            href="tel:16123"
            className="shrink-0 px-6 py-2.5 rounded-lg bg-secondary text-on-secondary text-sm font-semibold shadow-sm hover:bg-on-secondary-container transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]">phone_in_talk</span>
            <span>Call Krishi 16123</span>
          </a>
        </div>
      </div>
    </section>
  );
};
