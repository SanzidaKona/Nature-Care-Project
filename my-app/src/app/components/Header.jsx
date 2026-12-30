"use client";

import { startTranslator, toggleSiteLanguage } from "../lib/translate";
import { logout } from "../lib/api";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { STITCH_IMAGES } from "../data/naturecareData";
import { SafeImage } from "./SafeImage";

const PRIMARY_SESSION_KEY = "naturecare_user_session_v1";
const LEGACY_SESSION_KEY = "naturecare_active_user_v1";

const NAV_ITEMS = [
  { href: "/", labelEn: "Home", labelBn: "হোম" },
  { href: "/plant-guides", labelEn: "Plant Guides", labelBn: "উদ্ভিদ নির্দেশিকা" },
  { href: "/animal-and-livestock", labelEn: "Animal & Livestock", labelBn: "প্রাণিসম্পদ" },
  { href: "/disease-symptom-checker", labelEn: "Disease Symptom Checker", labelBn: "রোগ নির্ণয়" },
  { href: "/find-vet-doctors", labelEn: "Find Vet Doctors", labelBn: "ভেট ডাক্তার" },
  { href: "/community", labelEn: "Community Q&A", labelBn: "কমিউনিটি প্রশ্ন" },
];

function getInitials(name) {
  const parts = String(name || "NC")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "NC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function readStoredSession() {
  if (typeof window === "undefined") return null;
  for (const key of [PRIMARY_SESSION_KEY, LEGACY_SESSION_KEY]) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw && raw !== "null") {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return parsed;
        }
      }
    } catch {
      // ignore storage read error
    }
  }
  return null;
}

export const Header = ({
  language = "en",
  onToggleLanguage = () => {},
  alerts = [],
  onSelectAlert = () => {},
}) => {
  const pathname = usePathname();
  const router = useRouter();
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeUser, setActiveUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const safeAlerts = Array.isArray(alerts) ? alerts : [];
  const isBn = language === "bn";
  useEffect(() => {
    const timer = setTimeout(startTranslator, 1200); // wait until the page has settled
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setNotifOpen(false);
    setMobileMenuOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const syncSession = () => {
      setActiveUser(readStoredSession());
    };

    syncSession();
    window.addEventListener("storage", syncSession);
    window.addEventListener("focus", syncSession);
    return () => {
      window.removeEventListener("storage", syncSession);
      window.removeEventListener("focus", syncSession);
    };
  }, [pathname]);

  const handleSignOut = async () => {
    await logout();
    try {
      window.localStorage.removeItem(PRIMARY_SESSION_KEY);
      window.localStorage.removeItem(LEGACY_SESSION_KEY);
    } catch {
      // ignore error
    }
    setActiveUser(null);
    setMenuOpen(false);
    router.push("/register-account");
  };

  const displayName =
    activeUser?.fullName || activeUser?.name || activeUser?.nameBn || "My Account";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-20 w-full max-w-full px-3 sm:px-4 md:px-8 flex items-center justify-between gap-1.5 sm:gap-3">
        <Link
          href="/"
          suppressHydrationWarning
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-1.5 sm:gap-2 shrink-0 min-w-0 text-left focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-emerald-50 to-indigo-50 flex items-center justify-center border border-emerald-100 shrink-0">
            <span className="material-symbols-outlined text-primary text-[20px] sm:text-[22px]">
              eco
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-display text-sm sm:text-[1.25rem] font-bold text-primary leading-tight tracking-tight whitespace-nowrap">
              NatureCare
            </span>
            <span className="text-[11px] text-on-surface-variant font-medium whitespace-nowrap hidden sm:block">
              {isBn
                ? "উদ্ভিদ ও প্রাণীর ডিজিটাল সেবা"
                : "Digital Care for Plants & Animals"}
            </span>
          </div>
        </Link>

        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                suppressHydrationWarning
                aria-current={isActive ? "page" : undefined}
                className={`text-sm transition-colors py-1 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
                  isActive
                    ? "text-primary font-bold border-b-2 border-primary"
                    : "font-semibold text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {isBn ? item.labelBn : item.labelEn}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <a
            href="tel:16123"
            suppressHydrationWarning
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:bg-secondary-fixed-dim transition-colors whitespace-nowrap shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" aria-hidden="true" />
            <span>
              {isBn
                ? "কল ১৬১২৩ (কৃষি/ভেট হেল্পলাইন)"
                : "Call 16123 (Krishi/Vet Helpline)"}
            </span>
          </a>

          <button
            type="button"
            suppressHydrationWarning
            onClick={toggleSiteLanguage}
            className="px-2 sm:px-2.5 py-1.5 rounded-lg bg-surface-container text-on-surface text-[11px] sm:text-xs font-semibold hover:bg-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Switch Language (Bangla / English)"
          >
            {isBn ? "EN / বাংলা" : "বাংলা / EN"}
          </button>

          <Link
            href="/community"
            suppressHydrationWarning
            className="inline-flex items-center justify-center px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-lg bg-primary-container text-on-primary text-[11px] sm:text-xs md:text-sm font-semibold hover:bg-primary transition-all shadow-[0_1px_2px_rgba(0,0,0,0.05)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isBn ? "প্রশ্ন করুন" : "Ask Question"}
          </Link>

          <div className="relative shrink-0">
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Biosecurity notifications"
              className="p-1.5 sm:p-2 text-on-surface-variant hover:text-on-surface rounded-full hover:bg-surface-container transition-colors relative cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              {safeAlerts.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary" />
              )}
            </button>

            {notifOpen && (
              <div className="fixed left-3 right-3 sm:left-auto sm:right-4 top-20 sm:w-80 bg-surface-container-lowest rounded-xl shadow-xl border border-outline-variant/40 p-3 z-50">
                <div className="flex items-center justify-between pb-2 border-b border-surface-container">
                  <span className="text-xs font-bold uppercase tracking-wide text-primary">
                    {isBn
                      ? `জরুরি সতর্কতা (${safeAlerts.length}টি)`
                      : `Live Division Alerts (${safeAlerts.length})`}
                  </span>
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setNotifOpen(false)}
                    className="text-xs text-on-surface-variant hover:text-on-surface"
                  >
                    {isBn ? "বন্ধ করুন" : "Close"}
                  </button>
                </div>
                <div className="divide-y divide-surface-container max-h-72 overflow-y-auto mt-1">
                  {safeAlerts.length === 0 ? (
                    <p className="py-3 px-2 text-xs text-on-surface-variant">
                      {isBn ? "কোনো সক্রিয় সতর্কতা নেই।" : "No active division alerts."}
                    </p>
                  ) : (
                    safeAlerts.map((alert) => (
                      <button
                        key={alert.id}
                        type="button"
                        suppressHydrationWarning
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
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="hidden lg:flex items-center relative shrink-0">
            {!activeUser ? (
              <Link
                href="/register-account"
                suppressHydrationWarning
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-lowest hover:bg-surface-container transition-colors border border-outline-variant/40 text-xs font-semibold text-on-surface whitespace-nowrap"
              >
                <SafeImage
                  src={STITCH_IMAGES.profile}
                  alt="Sign In or Register"
                  className="w-6 h-6 rounded-full object-cover"
                  fallbackIcon="person"
                />
                <span>{isBn ? "সাইন ইন / রেজিস্টার" : "Sign In / Register"}</span>
              </Link>
            ) : (
              <div className="relative inline-block">
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-surface-container-lowest hover:bg-surface-container transition-colors border border-outline-variant/40 cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-bold shrink-0">
                    {getInitials(displayName)}
                  </span>
                  <div className="text-left leading-tight">
                    <div className="text-xs font-bold text-on-surface">{displayName}</div>
                    <div className="text-[10px] text-on-surface-variant capitalize">
                      {activeUser.role || "Member"}
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                    expand_more
                  </span>
                </button>

                {menuOpen && (
                  <div className="absolute right-0 top-12 z-50 w-52 rounded-xl bg-surface-container-lowest shadow-lg border border-outline-variant/30 p-1.5 flex flex-col gap-1">
                    {activeUser && (
                      <Link href="/my-appointments" className="px-3 py-2 rounded-lg text-xs font-bold text-primary hover:bg-surface-container">
                        My Appointments
                      </Link>
                    )}

                    {activeUser?.role === 'admin' && (
                      <Link
                        href="/admin-dashboard"
                        onClick={() => setMenuOpen(false)}
                        className="px-3 py-2 rounded-lg text-xs font-bold text-primary hover:bg-surface-container"
                      >
                        {isBn ? "অ্যাডমিন ড্যাশবোর্ড" : "Admin Dashboard"}
                      </Link>
                    )}
                    <Link
                      href="/find-vet-doctors"
                      onClick={() => setMenuOpen(false)}
                      className="px-3 py-2 rounded-lg text-xs font-semibold text-on-surface hover:bg-surface-container"
                    >
                      {isBn ? "ভেট ডাক্তার তালিকা" : "Veterinarian Roster"}
                    </Link>
                    <Link
                      href="/register-account"
                      onClick={() => setMenuOpen(false)}
                      className="px-3 py-2 rounded-lg text-xs font-semibold text-on-surface hover:bg-surface-container"
                    >
                      {isBn ? "অ্যাকাউন্ট পরিবর্তন / রেজিস্টার" : "Switch Account / Register"}
                    </Link>
                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={handleSignOut}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold text-error hover:bg-error-container/30 cursor-pointer"
                    >
                      {isBn ? "সাইন আউট" : "Sign Out"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="xl:hidden p-1.5 sm:p-2 rounded-lg text-on-surface bg-surface-container-low hover:bg-surface-container transition-colors shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px] leading-none block">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-t border-surface-container px-4 py-3 space-y-1 shadow-lg max-h-[80vh] overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                suppressHydrationWarning
                onClick={() => setMobileMenuOpen(false)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-primary-fixed/50 text-primary"
                    : "text-on-surface-variant hover:bg-surface-container-low"
                }`}
              >
                {isBn ? item.labelBn : item.labelEn}
              </Link>
            );
          })}

          <Link
            href="/register-account"
            suppressHydrationWarning
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-primary hover:bg-surface-container-low"
          >
            {activeUser
              ? `${displayName} (${isBn ? "অ্যাকাউন্ট" : "Account"})`
              : isBn
              ? "সাইন ইন / রেজিস্টার"
              : "Sign In / Register"}
          </Link>

          {activeUser && (
            <Link href="/my-appointments" className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-on-surface hover:bg-surface-container-low">
              My Appointments
            </Link>
          )}

          {activeUser?.role === 'admin' && (
            <Link
              href="/admin-dashboard"
              suppressHydrationWarning
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-on-surface hover:bg-surface-container-low"
            >
              {isBn ? "অ্যাডমিন ড্যাশবোর্ড" : "Admin Dashboard"}
            </Link>
          )}

          <a
            href="tel:16123"
            suppressHydrationWarning
            className="flex items-center justify-center gap-2 mt-2 px-3 py-2.5 rounded-lg bg-secondary-fixed text-on-secondary-fixed text-sm font-semibold"
          >
            <span className="material-symbols-outlined text-[18px]">call</span>
            <span>
              {isBn
                ? "কল ১৬১২৩ (কৃষি/ভেট হেল্পলাইন)"
                : "Call 16123 (Krishi/Vet Helpline)"}
            </span>
          </a>
        </div>
      )}
    </header>
  );
};