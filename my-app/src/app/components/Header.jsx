import React, { useState } from 'react';
import { STITCH_IMAGES } from '../data/naturecareData';
import { SafeImage } from './SafeImage';

const NAV_ITEMS = [
  { path: 'home', labelEn: 'Home', labelBn: 'হোম' },
  { path: 'plant-guides', labelEn: 'Plant Guides', labelBn: 'উদ্ভিদ নির্দেশিকা' },
  { path: 'animal-and-livestock', labelEn: 'Animal & Livestock', labelBn: 'প্রাণিসম্পদ' },
  { path: 'disease-symptom-checker', labelEn: 'Disease Symptom Checker', labelBn: 'রোগ নির্ণয়' },
  { path: 'find-vet-doctors', labelEn: 'Find Vet Doctors', labelBn: 'ভেট ডাক্তার' },
  { path: 'community-qa', labelEn: 'Community Q&A', labelBn: 'কমিউনিটি প্রশ্ন' },
];

export const Header = ({
  activeRoute,
  onNavigate,
  language,
  onToggleLanguage,
  onOpenAskModal,
  alerts,
  onSelectAlert,
}) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-20 w-full px-4 md:px-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            onNavigate('home');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-50 to-indigo-50 flex items-center justify-center border border-emerald-100 shrink-0">
            <span className="material-symbols-outlined text-primary text-[22px]">
              eco
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-[1.25rem] font-bold text-primary leading-tight tracking-tight whitespace-nowrap">
              NatureCare
            </span>
            <span className="text-[11px] text-on-surface-variant font-medium whitespace-nowrap hidden sm:block">
              {language === 'bn'
                ? 'উদ্ভিদ ও প্রাণীর ডিজিটাল সেবা'
                : 'Digital Care for Plants & Animals'}
            </span>
          </div>
        </button>

        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.path;
            return (
              <button
                key={item.path}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(item.path)}
                className={`text-sm transition-colors py-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                  isActive
                    ? 'text-primary font-bold border-b-2 border-primary'
                    : 'font-semibold text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {language === 'bn' ? item.labelBn : item.labelEn}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0 relative">
          <a
            href="tel:16123"
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:bg-secondary-fixed-dim transition-colors whitespace-nowrap shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" aria-hidden="true" />
            <span>
              {language === 'bn'
                ? 'কল ১৬১২৩ (কৃষি/ভেট হেল্পলাইন)'
                : 'Call 16123 (Krishi/Vet Helpline)'}
            </span>
          </a>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="px-2.5 py-1.5 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Switch Language (Bangla / English)"
          >
            {language === 'bn' ? 'EN / বাংলা' : 'বাংলা / EN'}
          </button>

          <button
            type="button"
            onClick={onOpenAskModal}
            className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-xs md:text-sm font-semibold hover:bg-primary transition-all shadow-[0_1px_2px_rgba(0,0,0,0.05)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {language === 'bn' ? 'প্রশ্ন করুন' : 'Ask Question'}
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Biosecurity notifications"
              className="p-2 text-on-surface-variant hover:text-on-surface rounded-full hover:bg-surface-container transition-colors relative cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-surface-container-lowest rounded-xl shadow-xl border border-outline-variant/40 p-3 z-50">
                <div className="flex items-center justify-between pb-2 border-b border-surface-container">
                  <span className="text-xs font-bold uppercase tracking-wide text-primary">
                    {language === 'bn' ? 'জরুরি সতর্কতা (৪টি)' : 'Live Division Alerts (4)'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    className="text-xs text-on-surface-variant hover:text-on-surface"
                  >
                    Close
                  </button>
                </div>
                <div className="divide-y divide-surface-container max-h-72 overflow-y-auto mt-1">
                  {alerts.map((alert) => (
                    <button
                      key={alert.id}
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        onSelectAlert(alert);
                      }}
                      className="w-full text-left py-2.5 px-2 hover:bg-surface-container-low rounded-lg transition-colors"
                    >
                      <div className="flex items-center justify-between text-[11px] font-semibold">
                        <span className="text-error">{alert.severity}</span>
                        <span className="text-on-surface-variant">{alert.region}</span>
                      </div>
                      <p className="text-xs font-bold text-on-surface mt-0.5">{alert.title}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('find-vet-doctors')}
            className="hidden sm:flex items-center gap-1.5 pl-1 hover:opacity-90 transition-opacity cursor-pointer"
            title="View Veterinarian Roster"
          >
            <SafeImage
              src={STITCH_IMAGES.profile}
              alt="Dr. Anjali Das"
              className="w-8 h-8 rounded-full object-cover"
              fallbackIcon="person"
            />
            <div className="hidden 2xl:flex flex-col text-left">
              <span className="text-xs font-semibold text-on-surface leading-tight whitespace-nowrap">
                Dr. Anjali Das
              </span>
              <span className="text-[10px] text-on-surface-variant leading-none whitespace-nowrap">
                Farmer Rafiq Support
              </span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
              expand_more
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="xl:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-t border-surface-container px-4 py-3 space-y-1 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => {
                  onNavigate(item.path);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-primary-fixed/50 text-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-low'
                }`}
              >
                {language === 'bn' ? item.labelBn : item.labelEn}
              </button>
            );
          })}
          <a
            href="tel:16123"
            className="flex items-center justify-center gap-2 mt-2 px-3 py-2.5 rounded-lg bg-secondary-fixed text-on-secondary-fixed text-sm font-semibold"
          >
            <span className="material-symbols-outlined text-[18px]">call</span>
            <span>Call 16123 (Krishi/Vet Helpline)</span>
          </a>
        </div>
      )}
    </header>
  );
};
