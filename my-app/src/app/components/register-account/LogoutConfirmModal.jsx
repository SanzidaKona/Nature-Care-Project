"use client";
import { TRANSLATIONS } from "../../data/register/translations.js";
export function LogoutConfirmModal({ open, language, onCancel, onConfirm }) {
  if (!open) return null;
  const t = TRANSLATIONS[language];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logoutModalTitle"
    >
      <div className="bg-surface-container-lowest max-w-md w-full rounded-xl p-8 shadow-xl flex flex-col gap-6">
        <div className="w-12 h-12 rounded-full bg-error-container text-error flex items-center justify-center">
          <span className="material-symbols-outlined text-[28px]">warning</span>
        </div>

        <div className="flex flex-col gap-1.5">
          <h4 id="logoutModalTitle" className="font-display text-xl font-bold text-on-surface">
            {t.confirmLogoutTitle}
          </h4>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {t.confirmLogoutBody}
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            {t.cancelBtn}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-error text-on-error text-sm font-bold shadow-md hover:bg-red-800 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">exit_to_app</span>
            <span>{t.confirmLogoutBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
