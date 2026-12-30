"use client";

import { useState } from "react";
import { InfoDialogModal } from "./Modals";
import React from "react";
import Link from "next/link";

export const Footer = ({
  language = "en",
  onOpenAskModal = () => window.location.assign('/community'),
  onOpenInfoModal,
}) => {
  const [topic, setTopic] = useState(null);
  const openInfo = onOpenInfoModal || setTopic;
  const isBn = language === "bn";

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
              {isBn
                ? "বাংলাদেশের ৬৪টি জেলার কৃষক, খামারি, পোষা প্রাণীর অভিভাবক ও ছাদবাগানিদের জন্য রিমোট টেলিহেলথ, ভেরিফায়েড ভেট নেটওয়ার্ক এবং ফসলের রোগ নির্ণয় সেবা।"
                : "Empowering farmers, homesteaders, pet parents, and commercial horticulturists across all 64 districts in Bangladesh. Combining remote telehealth, verified vet networks, and AI-assisted botanical diagnostic workflows."}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest text-on-surface text-xs font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
                <span className="w-2 h-2 rounded-full bg-tertiary-container" aria-hidden="true" />
                <span>64-District AgroVet Network</span>
              </span>
              <a
                suppressHydrationWarning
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
                <Link
                  href="/plant-guides"
                  suppressHydrationWarning
                  className="hover:text-primary transition-colors"
                >
                  Plant &amp; Crop Care
                </Link>
              </li>
              <li>
                <Link
                  href="/animal-and-livestock"
                  suppressHydrationWarning
                  className="hover:text-primary transition-colors"
                >
                  Livestock &amp; Dairy Welfare
                </Link>
              </li>
              <li>
                <Link
                  href="/disease-symptom-checker"
                  suppressHydrationWarning
                  className="hover:text-primary transition-colors"
                >
                  Symptom Checker Library
                </Link>
              </li>
              <li>
                <Link
                  href="/find-vet-doctors"
                  suppressHydrationWarning
                  className="hover:text-primary transition-colors"
                >
                  Telehealth Video Appts
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-display text-base text-on-surface font-semibold">
              Community &amp; Portal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/community"
                  suppressHydrationWarning
                  className="hover:text-primary transition-colors"
                >
                  Farmer-Expert Forum
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={onOpenAskModal}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Ask Digital Question
                </button>
              </li>
              <li>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => openInfo("guidelines")}
                  className="hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Community Guidelines
                </button>
              </li>
              <li>
                <Link
                  href="/find-vet-doctors"
                  suppressHydrationWarning
                  className="hover:text-primary transition-colors"
                >
                  Verified Practitioner Roster
                </Link>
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
                suppressHydrationWarning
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
          <p>Copyright © 2026 NatureCare Digital. All rights reserved. Across 64 Districts, Bangladesh.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => openInfo("privacy")}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => openInfo("terms")}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Terms of Veterinary Service
            </button>
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => openInfo("security")}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Security &amp; Data Protection
            </button>
          </div>
        </div>
      </div>
      <InfoDialogModal topic={topic} onClose={() => setTopic(null)} />
    </footer>
  );
};