"use client";

import { useState } from "react";
import { TRANSLATIONS } from "../../data/register/translations.js";

function getInitials(name) {
  const parts = String(name || "NC")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "NC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ActiveSessionHub({
  language = "en",
  activeUser = null,
  teleQueue = [],
  onTriggerLogout = () => {},
  onNavigate = () => {},
  onResolveTicket = () => {},
}) {
  const t = TRANSLATIONS?.[language] || TRANSLATIONS?.en || {};
  const isBn = language === "bn";
  const [selectedTicketId, setSelectedTicketId] = useState(null);

  const queue = Array.isArray(teleQueue) ? teleQueue : [];
  const displayName =
    activeUser?.fullName ||
    activeUser?.name ||
    activeUser?.nameBn ||
    "NatureCare User";
  const isVet = activeUser?.role === "veterinarian";
  const isOfficer = activeUser?.role === "extension_officer";

  const roleLabel = isBn
    ? isVet
      ? "রেজিস্টার্ড পশু চিকিৎসক"
      : isOfficer
      ? "সম্প্রসারণ কর্মকর্তা (DAE)"
      : "কৃষক / খামারি"
    : isVet
    ? "Veterinary Doctor"
    : isOfficer
    ? "Extension Officer (DAE)"
    : "Farmer / Grower";

  const activeTicket =
    queue.find((item) => item.id === selectedTicketId) || null;

  return (
    <section
      id="activeSessionHub"
      aria-label={t.accountHubTitle || "Active Session Hub"}
      className="bg-surface-container-lowest p-6 sm:p-8 rounded-xl shadow-sm flex flex-col gap-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-outline-variant/30 pb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            {activeUser
              ? t.sessionVerifiedBadge || "Session: Verified Encrypted"
              : t.sessionSignedOutBadge || "Session: Signed Out"}
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-on-surface mt-0.5">
            {t.accountHubTitle || "Account Management & Active Session Hub"}
          </h2>
          <p className="text-sm text-on-surface-variant mt-0.5">
            {t.accountHubDesc ||
              "Live telemetry monitoring your authenticated mobile session."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {activeUser ? (
            <button
              type="button"
              suppressHydrationWarning
              onClick={onTriggerLogout}
              className="px-4 py-2 rounded-lg bg-error-container text-on-error-container hover:opacity-90 transition-opacity text-sm font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">
                logout
              </span>
              <span>{t.signOutBtn || "Sign Out"}</span>
            </button>
          ) : (
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => onNavigate("login")}
              className="px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container transition-colors text-sm font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">
                login
              </span>
              <span>{t.signInNowBtn || "Sign In / Switch Account"}</span>
            </button>
          )}
        </div>
      </div>

      {activeUser ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Active Profile Card */}
          <div className="lg:col-span-5 bg-surface-container-low p-5 rounded-xl flex flex-col gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-primary text-on-primary font-display font-bold text-base flex items-center justify-center shrink-0">
                {getInitials(displayName)}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold text-on-surface truncate">
                  {displayName}
                </h3>
                <p className="text-xs font-semibold text-primary">
                  {roleLabel}
                </p>
                <p className="text-xs font-mono text-on-surface-variant tabular-nums mt-0.5">
                  +880 {activeUser?.mobileNumber || "1711223344"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="bg-surface-container-lowest p-3 rounded-lg">
                <span className="text-on-surface-variant block">
                  {isBn ? "জেলা ও উপজেলা" : "District & Upazila"}
                </span>
                <span className="font-semibold text-on-surface mt-0.5 block truncate">
                  {activeUser?.district || "Dhaka"}
                  {activeUser?.upazila ? `, ${activeUser.upazila}` : ""}
                </span>
              </div>

              <div className="bg-surface-container-lowest p-3 rounded-lg">
                <span className="text-on-surface-variant block">
                  {isVet
                    ? isBn
                      ? "বিভিসি নম্বর"
                      : "BVC License"
                    : isOfficer
                    ? isBn
                      ? "ডিএই আইডি"
                      : "DAE Gov ID"
                    : isBn
                    ? "ডিভাইস / সেশন"
                    : "Session Device"}
                </span>
                <span className="font-semibold text-on-surface mt-0.5 block truncate tabular-nums">
                  {isVet
                    ? activeUser?.bvcNumber || "BVC Verified"
                    : isOfficer
                    ? activeUser?.daeGovId || "DAE Verified"
                    : activeUser?.deviceLabel || "Web Portal"}
                </span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-3.5 rounded-lg flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-on-surface">
                  {t.emergencyLogoutTitle || "Emergency Logout?"}
                </p>
                <p className="text-[11px] text-on-surface-variant">
                  {t.emergencyLogoutDesc || "Clears tokens & video caches"}
                </p>
              </div>
              <button
                type="button"
                suppressHydrationWarning
                onClick={onTriggerLogout}
                className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-error text-xs font-bold cursor-pointer shrink-0"
              >
                {isBn ? "লগআউট" : "Logout"}
              </button>
            </div>
          </div>

          {/* Tele-Consultation Triage Queue */}
          <div className="lg:col-span-7 bg-surface-container-low p-5 rounded-xl flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  video_call
                </span>
                <h3 className="text-sm font-bold text-on-surface">
                  {t.teleConsultsLabel || "Jitsi Tele-Consults"} ({queue.length}{" "}
                  {t.waitingLabel || "Waiting"})
                </h3>
              </div>
              <span className="text-[11px] text-on-surface-variant">
                {t.lastConsultLabel ||
                  "Last active consultation: 14 mins ago (Narsingdi Dairy)"}
              </span>
            </div>

            {queue.length === 0 ? (
              <div className="bg-surface-container-lowest p-6 rounded-xl text-center text-sm text-on-surface-variant">
                {isBn
                  ? "বর্তমানে সারিতে কোনো অপেক্ষমাণ পরামর্শ টিকিট নেই।"
                  : "No pending tele-consultation tickets in the queue."}
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                {queue.map((ticket) => {
                  const isUrgent = ticket.urgency === "urgent";
                  const isSelected = activeTicket?.id === ticket.id;

                  return (
                    <div
                      key={ticket.id}
                      className="bg-surface-container-lowest p-3.5 rounded-xl border border-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs font-bold text-primary tabular-nums">
                            {ticket.id}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              isUrgent
                                ? "bg-error-container text-on-error-container"
                                : "bg-surface-container text-on-surface-variant"
                            }`}
                          >
                            {isUrgent
                              ? isBn
                                ? "জরুরি"
                                : "Urgent"
                              : isBn
                              ? "সাধারণ"
                              : "Routine"}
                          </span>
                          <span className="text-xs text-on-surface-variant tabular-nums">
                            • {ticket.location} • {ticket.waitingMinutes}m
                          </span>
                        </div>
                        <p className="text-sm font-bold text-on-surface mt-1 truncate">
                          {ticket.farmerName} — {ticket.subject}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          suppressHydrationWarning
                          onClick={() =>
                            setSelectedTicketId(isSelected ? null : ticket.id)
                          }
                          className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold cursor-pointer"
                        >
                          {isSelected
                            ? isBn
                              ? "রুম লুকান"
                              : "Hide Room"
                            : isBn
                            ? "রুম কোড"
                            : "Room"}
                        </button>
                        <button
                          type="button"
                          suppressHydrationWarning
                          onClick={() => onResolveTicket(ticket.id)}
                          className="px-3 py-1.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-xs font-bold cursor-pointer"
                        >
                          {isBn ? "সম্পন্ন" : "Complete"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTicket && (
              <div className="bg-surface-container-lowest p-3.5 rounded-lg border border-primary/30 flex items-center justify-between gap-3 text-xs">
                <div>
                  <span className="font-bold text-primary">
                    {isBn ? "জিটসি কনসাল্ট রুম কোড:" : "Jitsi Room Code:"}{" "}
                  </span>
                  <span className="font-mono font-bold text-on-surface tabular-nums">
                    {activeTicket.roomCode}
                  </span>
                </div>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setSelectedTicketId(null)}
                  className="text-on-surface-variant hover:text-on-surface font-semibold cursor-pointer"
                >
                  {isBn ? "বন্ধ করুন" : "Close"}
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-surface-container-low p-6 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-on-surface-variant">
            {isBn
              ? "আপনি বর্তমানে লগআউট অবস্থায় আছেন। সক্রিয় সেশন ও টেলি-কনসাল্ট সারি দেখতে লগইন বা নিবন্ধন করুন।"
              : "You are currently signed out. Sign in or create an account to view active session telemetry."}
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => onNavigate("login")}
              className="px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-bold cursor-pointer"
            >
              {isBn ? "লগইন করুন" : "Sign In"}
            </button>
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => onNavigate("register")}
              className="px-4 py-2 rounded-lg bg-surface-container text-on-surface text-sm font-semibold cursor-pointer"
            >
              {isBn ? "নিবন্ধন" : "Register"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}