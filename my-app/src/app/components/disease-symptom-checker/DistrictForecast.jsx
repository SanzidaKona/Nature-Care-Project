"use client";
import { useContent } from '../../lib/useContent';
import { useState } from 'react';
import { DISTRICT_ALERTS as DISTRICT_ALERTS_DATA } from '../../data/disease/agroVetData.js';

export const DistrictForecast = ({ language, onSelectDistrictAlert }) => {
  const DISTRICT_ALERTS = useContent('district-alerts', DISTRICT_ALERTS_DATA);
  const [showAllDivisions, setShowAllDivisions] = useState(false);

  const visibleAlerts = showAllDivisions ? DISTRICT_ALERTS : DISTRICT_ALERTS.slice(0, 4);

  const getRiskPillClass = (tone) => {
    if (tone === 'error') return 'bg-error-container text-on-error-container';
    if (tone === 'secondary') return 'bg-secondary-fixed text-on-secondary-fixed';
    return 'bg-surface-container-high text-on-surface';
  };

  const getActionTextClass = (tone) => {
    if (tone === 'error') return 'text-error';
    if (tone === 'secondary') return 'text-secondary';
    if (tone === 'tertiary') return 'text-tertiary-container';
    return 'text-primary';
  };

  return (
    <section className="w-full bg-surface-container-low px-4 md:px-8 py-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-3">
          <div>
            <span className="text-xs uppercase tracking-wider text-secondary font-bold">
              {language === 'bn' ? 'আগাম সতর্কবার্তা রাডার' : 'Early Warning Radar'}
            </span>
            <h2 className="font-display text-2xl font-semibold text-on-surface">
              {language === 'bn'
                ? 'বাংলাদেশ জেলাভিত্তিক কৃষি-জলবায়ু রোগ পূর্বাভাস'
                : 'Bangladesh District Agro-Climatic Pathology Forecast'}
            </h2>
            <p className="text-sm text-on-surface-variant">
              {language === 'bn'
                ? 'আবহাওয়া অধিদপ্তরের স্যাটেলাইট ডেটা ও আর্দ্রতা বিশ্লেষণ থেকে সংকলিত ঝুঁকি মানচিত্র।'
                : 'Synthesized from BMD satellite telemetry, humidity saturation models, and historical vector outbreaks.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest text-on-surface shadow-sm">
              <span className="w-2 h-2 rounded-full bg-error" />
              Severe Risk (&gt;80%)
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest text-on-surface shadow-sm">
              <span className="w-2 h-2 rounded-full bg-secondary-container" />
              Moderate Risk
            </span>
            <button
              type="button"
              onClick={() => setShowAllDivisions((v) => !v)}
              className="px-3 py-1 rounded-full bg-primary-container text-on-primary hover:bg-primary transition-colors cursor-pointer"
            >
              {showAllDivisions ? 'Show Top 4 Zones' : 'View All 8 Divisions'}
            </button>
          </div>
        </div>

        {/* District Cards Mosaic */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleAlerts.map((alert) => (
            <button
              key={alert.id}
              type="button"
              onClick={() => onSelectDistrictAlert(alert)}
              className="text-left bg-surface-container-lowest rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-3 cursor-pointer group"
            >
              <div className="space-y-2 w-full">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-bold text-on-surface group-hover:text-primary transition-colors">
                    {alert.zone}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-bold whitespace-nowrap ${getRiskPillClass(
                      alert.riskTone
                    )}`}
                  >
                    {alert.riskBadge}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-on-surface-variant font-mono text-xs tabular-nums">
                  <span className="material-symbols-outlined text-[16px]">device_thermostat</span>
                  <span>
                    {alert.tempC}°C • {alert.humidityPct}% RH
                  </span>
                </div>
                <p className="text-sm text-on-surface leading-relaxed">{alert.summary}</p>
              </div>
              <div className="pt-3 border-t border-surface-container flex items-center justify-between text-xs w-full">
                <span className={`font-semibold ${getActionTextClass(alert.actionTone)}`}>
                  {alert.actionLabel}
                </span>
                <span className="text-on-surface-variant font-medium">{alert.timeframe}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
