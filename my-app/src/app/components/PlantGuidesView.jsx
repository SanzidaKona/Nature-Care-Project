import { useContent } from '../lib/useContent';
import React, { useMemo, useState } from 'react';
import { DISTRICT_OPTIONS, PLANT_GUIDES as PLANT_GUIDES_DATA } from '../data/naturecareData';

export const PlantGuidesView = ({ language, initialIntent, onOpenAskModal }) => {
  const PLANT_GUIDES = useContent('home-plant-guides', PLANT_GUIDES_DATA);
  const [query, setQuery] = useState(initialIntent?.query || '');
  const [symptom, setSymptom] = useState(initialIntent?.symptom || '');
  const [district, setDistrict] = useState(initialIntent?.district || '');
  const [category, setCategory] = useState('All');
  const [selectedGuide, setSelectedGuide] = useState(null);

  const filteredGuides = useMemo(() => {
    return PLANT_GUIDES.filter((g) => {
      const matchesQuery =
        !query ||
        g.name.toLowerCase().includes(query.toLowerCase()) ||
        g.nameBn.toLowerCase().includes(query.toLowerCase()) ||
        g.summary.toLowerCase().includes(query.toLowerCase());
      const matchesSymptom = !symptom || g.commonSymptoms.includes(symptom);
      const matchesDistrict = !district || g.districts.includes(district);
      const matchesCat = category === 'All' || g.category === category;
      return matchesQuery && matchesSymptom && matchesDistrict && matchesCat;
    });
  }, [PLANT_GUIDES, query, symptom, district, category]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Module 01 • Botanical &amp; Field Crop Library
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-on-surface pt-1">
            {language === 'bn'
              ? 'উদ্ভিদ ও সবজি চাষাবাদ নির্দেশিকা'
              : 'Plant & Vegetable Cultivation Guides'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant pt-1 max-w-2xl">
            Verified NPK fertilization schedules, Trichoderma organic compost recipes, soil pH
            ranges, and rooftop micro-irrigation protocols across Bangladesh.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenAskModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">add_comment</span>
          <span>Ask Horticulturist</span>
        </button>
      </div>

      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5">
            <label className="block text-xs font-semibold text-on-surface-variant pb-1">
              Search Crop or Plant
            </label>
            <div className="flex items-center bg-surface-container-low px-3 py-2 rounded-lg">
              <span className="material-symbols-outlined text-outline text-[18px] mr-2">search</span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Aman Paddy, Lemon, Mango, Tomato, Potato..."
                className="w-full bg-transparent text-sm text-on-surface focus:outline-none"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-on-surface-variant pb-1">
              Symptom / Problem
            </label>
            <select
              value={symptom}
              onChange={(e) => setSymptom(e.target.value)}
              className="w-full bg-surface-container-low px-3 py-2.5 rounded-lg text-sm text-on-surface focus:outline-none"
            >
              <option value="">All Visible Signs</option>
              <option value="fungal">Yellowing / Leaf Spot</option>
              <option value="borer">Stem Borer / Pests</option>
              <option value="wilting">Bacterial Wilt / Dieback</option>
              <option value="soil">Nutrient / NPK Deficiency</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-on-surface-variant pb-1">
              District Focus
            </label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full bg-surface-container-low px-3 py-2.5 rounded-lg text-sm text-on-surface focus:outline-none"
            >
              {DISTRICT_OPTIONS.map((d) => (
                <option key={d.value || 'all'} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-1 flex items-end">
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSymptom('');
                setDistrict('');
                setCategory('All');
              }}
              className="w-full py-2.5 rounded-lg bg-surface-container text-xs font-semibold text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {['All', 'Field Crop', 'Fruit Orchard', 'Rooftop Vegetable'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredGuides.length === 0 ? (
        <div className="bg-surface-container-lowest rounded-xl p-10 text-center space-y-2">
          <span className="material-symbols-outlined text-4xl text-outline">potted_plant</span>
          <h3 className="font-display text-lg font-bold text-on-surface">
            No crop guides match your current filter
          </h3>
          <p className="text-sm text-on-surface-variant">
            Try clearing the district or symptom filter, or ask our DAE horticulturist directly.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.map((guide) => (
            <article
              key={guide.id}
              className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-primary">{guide.category}</span>
                  <span className="text-on-surface-variant">{guide.season}</span>
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-on-surface">{guide.name}</h2>
                  <p className="text-xs font-semibold text-tertiary">{guide.nameBn}</p>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">{guide.summary}</p>
                <div className="bg-surface-container-low rounded-lg p-3 space-y-1.5 text-xs">
                  <div>
                    <span className="font-semibold text-on-surface">Soil pH: </span>
                    <span className="text-on-surface-variant">{guide.soilPh}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-on-surface">NPK Plan: </span>
                    <span className="text-on-surface-variant">{guide.npkSchedule}</span>
                  </div>
                </div>
              </div>

              <div className="pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedGuide(guide)}
                  className="w-full py-2.5 rounded-lg bg-primary-fixed text-on-primary-fixed-variant text-sm font-semibold hover:bg-primary-fixed-dim transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Open Full Care Protocol</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedGuide && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedGuide(null)}
        >
          <div
            className="bg-surface-container-lowest rounded-2xl max-w-2xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-surface-container pb-3">
              <div>
                <span className="text-xs font-bold uppercase text-primary">
                  {selectedGuide.category} • {selectedGuide.season}
                </span>
                <h2 className="font-display text-2xl font-bold text-on-surface mt-0.5">
                  {selectedGuide.name}
                </h2>
                <p className="text-sm font-semibold text-tertiary">{selectedGuide.nameBn}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="p-3 rounded-lg bg-surface-container-low">
                <div className="text-xs font-bold text-primary uppercase">Soil &amp; pH</div>
                <p className="text-on-surface mt-1">{selectedGuide.soilPh}</p>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low">
                <div className="text-xs font-bold text-primary uppercase">Watering Cycle</div>
                <p className="text-on-surface mt-1">{selectedGuide.wateringCycle}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-primary-fixed/30 space-y-2 text-sm">
              <div className="font-bold text-primary">NPK &amp; Organic Compost Schedule</div>
              <p className="text-on-surface">
                <strong>Chemical NPK:</strong> {selectedGuide.npkSchedule}
              </p>
              <p className="text-on-surface">
                <strong>Organic / Trichoderma:</strong> {selectedGuide.organicCompost}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-base font-bold text-on-surface">
                Bio-Friendly Pest Prevention Steps
              </h3>
              <ul className="space-y-2 text-sm text-on-surface-variant">
                {selectedGuide.pestPrevention.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                      check_circle
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                className="px-5 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold cursor-pointer"
              >
                Close Protocol
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
