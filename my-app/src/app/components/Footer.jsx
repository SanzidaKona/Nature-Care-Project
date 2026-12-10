import React from 'react';

export const Footer = ({
  language,
  onNavigate,
  onOpenAskModal,
  onOpenInfoModal,
}) => {
  return (
    <footer className="w-full bg-surface-container-low text-on-surface-variant pt-12 pb-8 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-outline-variant/30">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl text-primary font-bold">NatureCare</span>
              <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-semibold">
                Bangladesh AgroVet
              </span>
            </div>
            <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">
              {language === 'bn'
                ? 'বাংলাদেশের ৬৪টি জেলার কৃষক, খামারি, পোষা প্রাণীর অভিভাবক ও ছাদবাগানিদের জন্য রিমোট টেলিহেলথ, ভেরিফায়েড ভেট নেটওয়ার্ক এবং ফসলের রোগ নির্ণয় সেবা।'
                : 'Empowering farmers, homesteaders, pet parents, and commercial horticulturists across all 64 districts in Bangladesh. Combining remote telehealth, verified vet networks, and AI-assisted botanical diagnostic workflows.'}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest text-on-surface text-xs font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
                <span className="w-2 h-2 rounded-full bg-tertiary-container" aria-hidden="true" />
                <span>64-District AgroVet Network</span>
              </span>
              <a
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary text-xs font-semibold hover:bg-tertiary transition-colors"
                href="https://wa.me/8801700000000"
                target="_blank"
                rel="noreferrer"
              >
                <span className="material-symbols-outlined text-[16px]">chat</span>
                <span>WhatsApp Agro Support</span>
              </a>
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-display text-base text-on-surface font-semibold">
              Clinical &amp; Guides
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('plant-guides')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Plant &amp; Crop Care
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('animal-and-livestock')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Livestock &amp; Dairy Welfare
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('disease-symptom-checker')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Symptom Checker Library
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('find-vet-doctors')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Telehealth Video Appts
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-display text-base text-on-surface font-semibold">
              Community &amp; Portal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('community-qa')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Farmer-Expert Forum
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAskModal}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Ask Digital Question
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('guidelines')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Community Guidelines
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('find-vet-doctors')}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Verified Practitioner Roster
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-display text-base text-on-surface font-semibold">
              Govt &amp; Emergency
            </h3>
            <div className="space-y-1 text-sm">
              <p className="text-on-surface font-semibold">Krishi / Vet Call Center:</p>
              <a
                href="tel:16123"
                className="text-secondary font-bold text-sm hover:underline inline-block"
              >
                16123 (Toll Free)
              </a>
              <p className="text-on-surface font-semibold pt-1.5">Department of Livestock:</p>
              <p className="text-on-surface-variant text-xs">DLS Bangladesh Affiliated</p>
              <p className="text-on-surface font-semibold pt-1.5">Agricultural Extension:</p>
              <p className="text-on-surface-variant text-xs">DAE Portal Integrated</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-on-surface-variant text-xs font-medium">
          <p>Copyright © 2025 NatureCare Digital. All rights reserved. Across 64 Districts, Bangladesh.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenInfoModal('privacy')}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal('terms')}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Terms of Veterinary Service
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal('security')}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Security &amp; Data Protection
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
