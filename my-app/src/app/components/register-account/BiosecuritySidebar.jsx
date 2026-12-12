"use client";
import { useState } from "react";
import { HOTLINKED_VET_HERO_IMAGE } from "../../data/register/bangladeshLocations.js";
import { TRANSLATIONS } from "../../data/register/translations.js";
export function BiosecuritySidebar({ language, onOpenEmergencyModal }) {
  const t = TRANSLATIONS[language];
  const [imgError, setImgError] = useState(false);

  return (
    <aside className="lg:col-span-4 flex flex-col gap-6">
      <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm flex flex-col gap-4 relative overflow-hidden">
        <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-primary-fixed/20 pointer-events-none blur-2xl" />
        <div className="w-12 h-12 rounded-xl bg-primary-container flex items-center justify-center text-on-primary">
          <span className="material-symbols-outlined text-[28px]">verified_user</span>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs tracking-wider text-secondary font-bold">
            {t.biosecurityBadge}
          </span>
          <h2 className="font-display text-2xl leading-snug text-on-surface font-bold">
            {t.registryTitle}
          </h2>
          <p className="text-sm leading-relaxed text-on-surface-variant">
            {t.registryDesc}
          </p>
        </div>

        {/* Trust Matrix Points */}
        <div className="flex flex-col gap-4 mt-2 bg-surface-container-low p-4 rounded-lg">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">
              health_and_safety
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-on-surface">{t.trust1Title}</span>
              <span className="text-xs leading-relaxed text-on-surface-variant">
                {t.trust1Desc}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">
              cell_tower
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-on-surface">{t.trust2Title}</span>
              <span className="text-xs leading-relaxed text-on-surface-variant">
                {t.trust2Desc}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">
              pin_drop
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-on-surface">{t.trust3Title}</span>
              <span className="text-xs leading-relaxed text-on-surface-variant">
                {t.trust3Desc}
              </span>
            </div>
          </div>
        </div>

        {/* Live Emergency Hotline Promo */}
        <button
          type="button"
          onClick={onOpenEmergencyModal}
          className="bg-secondary/10 hover:bg-secondary/15 transition-colors p-4 rounded-lg flex items-center justify-between text-left cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-secondary text-[24px]">
              support_agent
            </span>
            <div className="flex flex-col">
              <span className="text-xs text-secondary font-bold">{t.helplineLabel}</span>
              <span className="text-lg font-bold text-on-surface tabular-nums">
                {t.helplineNumber}
              </span>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded bg-secondary text-on-primary text-xs font-semibold whitespace-nowrap shrink-0">
            {t.live247}
          </span>
        </button>
      </div>

      {/* Photographic Visual Enrichment (Contextual Livestock & Farm Inspection) */}
      <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm relative group">
        {!imgError ? (
          <img
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
            src={HOTLINKED_VET_HERO_IMAGE}
            alt="Bangladeshi veterinary doctor examining a dairy cow in a modern livestock farm"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-primary-container/15 via-surface-container to-primary-fixed/30 flex flex-col items-center justify-center gap-2 p-6 text-center">
            <span className="material-symbols-outlined text-primary text-[40px]">
              stethoscope
            </span>
            <span className="text-xs font-semibold text-primary">
              Certified Agro-Vet Field Inspection Unit
            </span>
          </div>
        )}
        <div className="p-4 flex flex-col gap-1 bg-surface-container-lowest">
          <span className="text-xs text-primary font-bold tracking-wider">
            {t.certifiedNetwork}
          </span>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {t.certifiedNetworkDesc}
          </p>
        </div>
      </div>
    </aside>
  );
}
