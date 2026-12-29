import { useContent } from '../lib/useContent';
import React, { useState } from 'react';
import { LIVESTOCK_PROTOCOLS as LIVESTOCK_PROTOCOLS_DATA } from '../data/naturecareData';

export const LivestockView = ({ language, onNavigate }) => {
  const LIVESTOCK_PROTOCOLS = useContent('home-livestock-protocols', LIVESTOCK_PROTOCOLS_DATA);
  const [selectedSpecies, setSelectedSpecies] = useState('cattle');
  const [bodyWeightKg, setBodyWeightKg] = useState(250);
  const [milkYieldLiters, setMilkYieldLiters] = useState(10);

  const activeProtocol =
    LIVESTOCK_PROTOCOLS.find((p) => p.species === selectedSpecies) || LIVESTOCK_PROTOCOLS[0];

  const dryMatterKg = +(bodyWeightKg * 0.025).toFixed(1);
  const greenFodderKg = +(dryMatterKg * 2.5).toFixed(1);
  const concentrateKg = +(1.5 + milkYieldLiters * 0.4).toFixed(1);
  const albendazoleMg = Math.round(bodyWeightKg * 7.5);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-secondary">
            Module 02 • DLS Livestock &amp; Poultry Standards
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-on-surface pt-1">
            {language === 'bn'
              ? 'গবাদি পশু, ছাগল ও পোল্ট্রি পরিচর্যা কেন্দ্র'
              : 'Livestock, Poultry & Companion Care Hub'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant pt-1 max-w-2xl">
            Silage &amp; TMR feed rations, DLS vaccination schedules, deworming calibrations, and
            brooding temperatures tailored for Bangladesh farms.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('find-vet-doctors')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary text-on-secondary text-sm font-semibold hover:bg-on-secondary-container transition-colors shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">videocam</span>
          <span>Consult Livestock DVM</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {LIVESTOCK_PROTOCOLS.map((proto) => (
          <button
            key={proto.id}
            type="button"
            onClick={() => setSelectedSpecies(proto.species)}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
              selectedSpecies === proto.species
                ? 'bg-secondary text-on-secondary shadow-sm'
                : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
            }`}
          >
            {language === 'bn' ? proto.speciesLabelBn : proto.speciesLabel}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm space-y-4">
            <h2 className="font-display text-xl font-bold text-on-surface">
              {activeProtocol.title}
            </h2>

            <div className="p-4 rounded-xl bg-surface-container-low space-y-1.5">
              <div className="text-xs font-bold uppercase text-secondary">
                Feed &amp; Ration Formulation
              </div>
              <p className="text-sm text-on-surface leading-relaxed">
                {activeProtocol.rationFormula}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-primary-fixed/30 space-y-1.5">
              <div className="text-xs font-bold uppercase text-primary">
                Deworming Calibration
              </div>
              <p className="text-sm text-on-surface leading-relaxed">
                {activeProtocol.dewormingSchedule}
              </p>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-on-surface pb-3">
                DLS Standard Vaccination Chart
              </h3>
              <div className="overflow-x-auto rounded-xl border border-surface-container">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface-container-low text-xs uppercase text-on-surface-variant">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold">Age / Phase</th>
                      <th className="py-2.5 px-4 font-semibold">Vaccine</th>
                      <th className="py-2.5 px-4 font-semibold">Route &amp; Dose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container tabular-nums">
                    {activeProtocol.vaccinationChart.map((row, i) => (
                      <tr key={i} className="hover:bg-surface-container-low/50">
                        <td className="py-3 px-4 font-medium text-on-surface">{row.ageOrPhase}</td>
                        <td className="py-3 px-4 font-semibold text-primary">{row.vaccine}</td>
                        <td className="py-3 px-4 text-on-surface-variant">{row.route}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <h3 className="font-display text-base font-bold text-on-surface">
                Biosecurity &amp; Welfare Practices
              </h3>
              <ul className="space-y-2 text-sm text-on-surface-variant">
                {activeProtocol.biosecurityTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-secondary text-[18px] mt-0.5">
                      verified
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm space-y-4 sticky top-24">
            <div className="flex items-center gap-2 text-secondary">
              <span className="material-symbols-outlined">calculate</span>
              <h3 className="font-display text-lg font-bold text-on-surface">
                Ration &amp; Deworming Estimator
              </h3>
            </div>
            <p className="text-xs text-on-surface-variant">
              Adjust live body weight and milk yield to estimate daily dry matter, green fodder,
              and anthelmintic tablet dose.
            </p>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold pb-1">
                  <label htmlFor="bw-range">Body Weight (kg)</label>
                  <span className="text-primary tabular-nums">{bodyWeightKg} kg</span>
                </div>
                <input
                  id="bw-range"
                  type="range"
                  min={15}
                  max={600}
                  step={5}
                  value={bodyWeightKg}
                  onChange={(e) => setBodyWeightKg(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold pb-1">
                  <label htmlFor="milk-range">Daily Milk Yield (Liters)</label>
                  <span className="text-secondary tabular-nums">{milkYieldLiters} L/day</span>
                </div>
                <input
                  id="milk-range"
                  type="range"
                  min={0}
                  max={30}
                  step={1}
                  value={milkYieldLiters}
                  onChange={(e) => setMilkYieldLiters(Number(e.target.value))}
                  className="w-full accent-secondary"
                />
              </div>
            </div>

            <div className="bg-surface-container-low rounded-xl p-4 space-y-2.5 text-sm tabular-nums">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Daily Dry Matter:</span>
                <span className="font-bold text-on-surface">{dryMatterKg} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Green Grass / Silage:</span>
                <span className="font-bold text-primary">{greenFodderKg} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Balanced Concentrate:</span>
                <span className="font-bold text-secondary">{concentrateKg} kg</span>
              </div>
              <div className="pt-2 border-t border-outline-variant/30 flex justify-between">
                <span className="text-on-surface-variant">Albendazole (7.5mg/kg):</span>
                <span className="font-bold text-tertiary">{albendazoleMg} mg</span>
              </div>
            </div>
            <p className="text-[11px] text-on-surface-variant">
              Always confirm exact anthelmintic dosage with a registered DLS veterinarian before
              administering to pregnant animals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};