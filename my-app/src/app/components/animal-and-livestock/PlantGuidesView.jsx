"use client";
import { useContent } from '../../lib/useContent';
import { useMemo, useState } from 'react';
import { PLANT_GUIDES as PLANT_GUIDES_DATA } from '../../data/nature/natureCareData';
import { GuideModal } from './GuideModal';

const FERTILIZER_RATES_PER_DECIMAL = {
  rice: { label: 'Boro Paddy (High Yield)', ureaKg: 1.1, tspKg: 0.4, mopKg: 0.5, gypsumKg: 0.35 },
  potato: { label: 'BARI Alu / Potato', ureaKg: 1.0, tspKg: 0.65, mopKg: 0.9, gypsumKg: 0.4 },
  mango: { label: 'Bearing Mango Orchard (per tree)', ureaKg: 1.0, tspKg: 0.5, mopKg: 0.75, gypsumKg: 0.25 },
};

export function PlantGuidesView({ lang, onNavigate }) {
  const PLANT_GUIDES = useContent('nature-plant-guides', PLANT_GUIDES_DATA);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [calcCrop, setCalcCrop] = useState('rice');
  const [decimals, setDecimals] = useState(33);

  const categories = [
    { id: 'all', label: 'All Crops', labelBn: 'সকল ফসল', icon: 'apps' },
    { id: 'rice', label: 'Paddy & Rice', labelBn: 'ধান চাষ', icon: 'grass' },
    { id: 'vegetables', label: 'Potato & Vegetables', labelBn: 'আলু ও সবজি', icon: 'eco' },
    { id: 'orchard', label: 'Mango & Fruit', labelBn: 'আম ও ফল', icon: 'park' },
    { id: 'homestead', label: 'Homestead & Rooftop', labelBn: 'ছাদবাগান', icon: 'yard' },
  ];

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PLANT_GUIDES.filter((g) => {
      const matchCat = activeCategory === 'all' || g.category === activeCategory;
      const text = `${g.title} ${g.titleBn} ${g.summary} ${g.categoryLabel}`.toLowerCase();
      return matchCat && (!q || text.includes(q));
    });
  }, [PLANT_GUIDES, activeCategory, searchQuery]);

  const rate = FERTILIZER_RATES_PER_DECIMAL[calcCrop];
  const safeUnits = Math.max(1, Math.min(5000, Number.isFinite(decimals) ? decimals : 1));

  const modalData = selectedGuide
    ? {
        categoryLabel: lang === 'bn' ? selectedGuide.categoryLabelBn : selectedGuide.categoryLabel,
        title: lang === 'bn' ? selectedGuide.titleBn : selectedGuide.title,
        summary: lang === 'bn' ? selectedGuide.summaryBn : selectedGuide.summary,
        steps: selectedGuide.steps,
        clinicalNote: selectedGuide.dosageNote,
        actionLabel: lang === 'bn' ? 'কৃষিবিদের পরামর্শ নিন' : 'Consult Crop Agronomist',
        onAction: () => onNavigate('find-vet-doctors'),
      }
    : null;

  return (
    <div className="flex flex-col w-full">
      {/* Header Hero */}
      <section className="w-full bg-gradient-to-b from-surface-container-low/70 via-surface to-surface px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <span className="material-symbols-outlined text-[16px]">eco</span>
              <span>
                {lang === 'bn'
                  ? 'কৃষি সম্প্রসারণ অধিদপ্তর (DAE) নির্দেশিত ফসল গাইড'
                  : 'Department of Agricultural Extension (DAE) Aligned Guides'}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface tracking-tight text-balance">
              {lang === 'bn' ? 'উদ্ভিদ ও ' : 'Plant & '}
              <span className="text-primary">{lang === 'bn' ? 'ফসল' : 'Crop'}</span>{' '}
              {lang === 'bn' ? 'সুরক্ষা কেন্দ্র' : 'Care Hub'}
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              {lang === 'bn'
                ? 'ধানের ব্লাস্ট, আলুর নাবী ধ্বসা, আম বাগানের বালাই ব্যবস্থাপনা এবং জমির শতাংশ অনুযায়ী সুষম সার প্রয়োগের হিসাব।'
                : 'Integrated pest management, seasonal fungicide protocols, rooftop potting mixes, and DAE balanced fertilizer calculators for Bangladesh growers.'}
            </p>
          </div>

          <div className="lg:col-span-4 bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/40 space-y-3">
            <div className="text-xs font-semibold text-on-surface-variant">
              {lang === 'bn' ? 'জরুরি ফসল পরামর্শ' : 'Crop Pest Triage'}
            </div>
            <p className="text-sm text-on-surface leading-relaxed">
              {lang === 'bn'
                ? 'পাতায় দাগ, কাণ্ড পচা বা পোকার আক্রমণ হলে দ্রুত লক্ষণ যাচাই টুল ব্যবহার করুন।'
                : 'Notice leaf spots, wilting stems, or hopper burn? Run a quick symptom check or connect with a DAE agronomist.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('disease-symptom-checker')}
              className="w-full py-2.5 px-4 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'ফসলের লক্ষণ যাচাই করুন' : 'Check Crop Symptoms'}
            </button>
          </div>
        </div>
      </section>

      {/* Filter Console */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/40 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                    active
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">{cat.icon}</span>
                  <span>{lang === 'bn' ? cat.labelBn : cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center bg-surface-container-low px-3.5 py-2 rounded-lg border border-outline-variant/60 lg:w-72">
            <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'bn' ? 'ব্লাস্ট, মড়ক, মরিচ খুঁজুন...' : 'Search blast, blight, mango...'}
              className="w-full bg-transparent text-sm text-on-surface focus:outline-none placeholder:text-outline"
            />
          </div>
        </div>
      </section>

      {/* Plant Guides Grid */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredGuides.map((guide) => (
            <article
              key={guide.id}
              className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-6 flex flex-col justify-between gap-5 hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-primary flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[17px]">{guide.icon}</span>
                    <span>{lang === 'bn' ? guide.categoryLabelBn : guide.categoryLabel}</span>
                  </span>
                  <span className="text-on-surface-variant">
                    {lang === 'bn' ? guide.seasonBn : guide.season}
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-on-surface text-balance">
                  {lang === 'bn' ? guide.titleBn : guide.title}
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {lang === 'bn' ? guide.summaryBn : guide.summary}
                </p>
              </div>
              <div className="pt-3 border-t border-surface-container flex items-center justify-between">
                <span className="text-xs text-on-surface-variant">{guide.readTime}</span>
                <button
                  type="button"
                  onClick={() => setSelectedGuide(guide)}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline cursor-pointer"
                >
                  <span>{lang === 'bn' ? 'পূর্ণ প্রোটোকল পড়ুন' : 'Read Crop Protocol'}</span>
                  <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive NPK Fertilizer Calculator */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-10 bg-surface-container-low/60 border-t border-outline-variant/30">
        <div className="max-w-7xl mx-auto bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-wider text-primary uppercase">
                DAE Soil Nutrition Tool
              </p>
              <h2 className="font-display text-2xl font-bold text-on-surface mt-1">
                {lang === 'bn'
                  ? 'শতাংশ / বিঘা অনুযায়ী সুষম সার ক্যালকুলেটর'
                  : 'Decimal / Bigha Balanced Fertilizer Calculator'}
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">
                {lang === 'bn'
                  ? '১ বিঘা = ৩৩ শতাংশ। আপনার ফসল ও জমির পরিমাণ অনুযায়ী সারের মাত্রা হিসাব করুন।'
                  : '1 Bigha = 33 Decimals. Calculate basal and top-dressing Urea, TSP, MoP, and Gypsum quantities.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-on-surface-variant">
                Crop Selection
              </span>
              <select
                value={calcCrop}
                onChange={(e) => setCalcCrop(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="rice">Boro Paddy (per decimal)</option>
                <option value="potato">BARI Potato (per decimal)</option>
                <option value="mango">Bearing Mango Orchard (per tree)</option>
              </select>
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-on-surface-variant">
                {calcCrop === 'mango' ? 'Number of Trees' : 'Land Area (Decimals · 33 = 1 Bigha)'}
              </span>
              <input
                type="number"
                min={1}
                max={5000}
                value={decimals}
                onChange={(e) => setDecimals(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-surface-container-low">
              <div className="text-xs text-on-surface-variant">Urea (ইউরিয়া)</div>
              <div className="font-mono text-xl font-bold text-primary tabular-nums mt-1">
                {(rate.ureaKg * safeUnits).toFixed(1)} kg
              </div>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low">
              <div className="text-xs text-on-surface-variant">TSP (টিএসপি)</div>
              <div className="font-mono text-xl font-bold text-primary tabular-nums mt-1">
                {(rate.tspKg * safeUnits).toFixed(1)} kg
              </div>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low">
              <div className="text-xs text-on-surface-variant">MoP (এমওপি)</div>
              <div className="font-mono text-xl font-bold text-secondary tabular-nums mt-1">
                {(rate.mopKg * safeUnits).toFixed(1)} kg
              </div>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low">
              <div className="text-xs text-on-surface-variant">Gypsum (জিপসাম)</div>
              <div className="font-mono text-xl font-bold text-on-surface tabular-nums mt-1">
                {(rate.gypsumKg * safeUnits).toFixed(1)} kg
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
