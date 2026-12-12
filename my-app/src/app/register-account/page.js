"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BiosecuritySidebar } from "../components/register-account/BiosecuritySidebar.jsx";
import { EmergencyHotlineModal } from "../components/register-account/EmergencyHotlineModal.jsx";
import { LogoutConfirmModal } from "../components/register-account/LogoutConfirmModal.jsx";
import { RegistrationFlow } from "../components/register-account/RegistrationFlow.jsx";
import { SignInView } from "../components/register-account/SignInView.jsx";
import {
  DEFAULT_DEMO_USERS,
  INITIAL_TELE_QUEUE,
} from "../data/register/bangladeshLocations.js";
import { TRANSLATIONS } from "../data/register/translations.js";

const STORAGE_USERS_KEY = "naturecare_registered_users_v1";
const STORAGE_SESSION_KEY = "naturecare_active_user_v1";

export default function RegisterAccountPage() {
  const router = useRouter();
  const [language, setLanguage] = useState("en");
  const [view, setView] = useState("register"); // 'register' | 'login'
  const [registeredUsers, setRegisteredUsers] = useState(DEFAULT_DEMO_USERS);
  const [activeUser, setActiveUser] = useState(null);
  const [hydrated, setHydrated] = useState(false);
  const [teleQueue, setTeleQueue] = useState(INITIAL_TELE_QUEUE);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const t = TRANSLATIONS?.[language] || TRANSLATIONS?.en || {};
  const isBn = language === "bn";

  useEffect(() => {
    try {
      const rawUsers = window.localStorage.getItem(STORAGE_USERS_KEY);
      if (rawUsers) {
        const parsedUsers = JSON.parse(rawUsers);
        if (Array.isArray(parsedUsers) && parsedUsers.length > 0) {
          setRegisteredUsers(parsedUsers);
        }
      }

      const rawSession = window.localStorage.getItem(STORAGE_SESSION_KEY);
      if (rawSession && rawSession !== "null") {
        setActiveUser(JSON.parse(rawSession));
      }
    } catch {
      // ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_USERS_KEY,
        JSON.stringify(registeredUsers)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [registeredUsers, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_SESSION_KEY,
        JSON.stringify(activeUser)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [activeUser, hydrated]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (title, message, variant = "success") => {
    setToast({ id: String(Date.now()), title, message, variant });
  };

  // ১. প্রথমে Register সম্পন্ন হলে Sign In পেজে নিয়ে যাবে
  const handleRegisterComplete = (newUser) => {
    setRegisteredUsers((prev) => [
      newUser,
      ...prev.filter((u) => u.mobileNumber !== newUser.mobileNumber),
    ]);
    setView("login");
    showToast(
      isBn ? "নিবন্ধন সফল হয়েছে" : "Registration Complete",
      isBn
        ? "এখন আপনার মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে লগইন করুন।"
        : "Your account is registered. Please sign in to access the home page.",
      "success"
    );
  };

  // ২. Sign In সফল হলে Home Page ('/')-এ নিয়ে যাবে
  const handleSignInSuccess = (user) => {
    setActiveUser(user);
    try {
      window.localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(user));
    } catch {
      // ignore storage write errors
    }
    router.push("/");
  };

  const handleConfirmLogout = () => {
    setLogoutModalOpen(false);
    setActiveUser(null);
    try {
      window.localStorage.removeItem(STORAGE_SESSION_KEY);
    } catch {
      // ignore storage remove errors
    }
    setView("login");
    showToast(
      isBn ? "লগআউট সম্পন্ন" : "Signed Out",
      isBn
        ? "সেশন বন্ধ করা হয়েছে। পুনরায় প্রবেশ করতে লগইন করুন।"
        : "Session ended. Please sign in to continue.",
      "info"
    );
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-4 sm:p-6 bg-surface text-on-surface">
      
      <main className="w-full flex items-center justify-center py-6">
        <div className="flex flex-col w-full max-w-7xl mx-auto px-0 sm:px-6 py-2 gap-8">
          {/* স্পষ্ট Register ও Sign In সুইচ বার */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-surface-container-low p-4 rounded-xl border border-outline-variant/30">
            <div className="flex flex-col">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                {view === "register"
                  ? isBn
                    ? "ধাপ ১: নতুন অ্যাকাউন্ট নিবন্ধন"
                    : "Step 1: Create New Account"
                  : isBn
                  ? "ধাপ ২: অ্যাকাউন্টে লগইন"
                  : "Step 2: Member Sign In"}
              </span>
              <span className="text-sm text-on-surface-variant">
                {isBn
                  ? "আগে রেজিস্টার করুন, তারপর সাইন ইন করলে হোম পেজে যেতে পারবেন।"
                  : "Register first, then sign in to enter the home page."}
              </span>
            </div>

            <div className="flex items-center gap-2 bg-surface-container-lowest p-1.5 rounded-xl shadow-sm">
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setView("register")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                  view === "register"
                    ? "bg-primary text-on-primary"
                    : "text-on-surface hover:bg-surface-container"
                }`}
              >
                {isBn ? "রেজিস্টার (Register)" : "Register"}
              </button>

              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setView("login")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                  view === "login"
                    ? "bg-primary text-on-primary"
                    : "text-on-surface hover:bg-surface-container"
                }`}
              >
                {isBn ? "সাইন ইন (Sign In)" : "Sign In"}
              </button>
            </div>
          </div>

          {/* Primary Auth Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <BiosecuritySidebar
              language={language}
              onOpenEmergencyModal={() => setEmergencyModalOpen(true)}
            />

            {view === "register" ? (
              <RegistrationFlow
                language={language}
                onNavigate={setView}
                onRegisterComplete={handleRegisterComplete}
              />
            ) : (
              <SignInView
                language={language}
                registeredUsers={registeredUsers}
                onSignInSuccess={handleSignInSuccess}
                onNavigate={setView}
              />
            )}
          </div>
        </div>
      </main>
      
      <LogoutConfirmModal
        open={logoutModalOpen}
        language={language}
        onCancel={() => setLogoutModalOpen(false)}
        onConfirm={handleConfirmLogout}
      />

      <EmergencyHotlineModal
        open={emergencyModalOpen}
        language={language}
        onClose={() => setEmergencyModalOpen(false)}
      />

      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-xl max-w-sm flex items-start gap-3 ${
            toast.variant === "error"
              ? "bg-error text-on-error"
              : "bg-primary-container text-on-primary-container"
          }`}
        >
          <span className="material-symbols-outlined text-[24px] shrink-0">
            {toast.variant === "error" ? "error" : "task_alt"}
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-on-primary">
              {toast.title}
            </span>
            <span className="text-xs text-on-primary/90 leading-relaxed">
              {toast.message}
            </span>
          </div>
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-on-primary/80 hover:text-on-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      )}
    </div>
  );
}