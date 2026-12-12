"use client";

import { useCallback, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { AuthScreen } from "../components/sign-In/AuthScreen.jsx";
import { EmergencySosModal } from "../components/sign-In/EmergencySosModal.jsx";
import { PortalWorkspace } from "../components/sign-In/PortalWorkspace.jsx";
import { SessionModal } from "../components/sign-In/SessionModal.jsx";
import {
  DEFAULT_ROLE_PROFILES,
  INITIAL_PRESCRIPTIONS,
  INITIAL_SESSION_DEVICES,
} from "../data/signin/mockClinicalData.js";
import { TRANSLATIONS } from "../data/signin/translations.js";

export default function SignInPage() {
  const [language, setLanguage] = useState("en");
  const [selectedRole, setSelectedRole] = useState("farmer");
  const [appMode, setAppMode] = useState("auth");
  const [currentUser, setCurrentUser] = useState(DEFAULT_ROLE_PROFILES.farmer);
  const [devices, setDevices] = useState(INITIAL_SESSION_DEVICES);
  const [prescriptions, setPrescriptions] = useState(INITIAL_PRESCRIPTIONS);

  const [sessionModalOpen, setSessionModalOpen] = useState(false);
  const [sosModalOpen, setSosModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const copy = TRANSLATIONS[language] || TRANSLATIONS.en;

  const showToast = useCallback((title, description, variant = "success") => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({
      id: Date.now(),
      title,
      description,
      variant,
    });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3800);
  }, []);

  const handleAuthenticate = (profile) => {
    setCurrentUser(profile);
    setSelectedRole(profile.role);
    setAppMode("portal");
    showToast(
      language === "bn" ? "সফলভাবে প্রবেশ সম্পন্ন" : "Biosecurity Session Authorized",
      language === "bn"
        ? `${profile.nameBn} — NatureCare পোর্টালে স্বাগতম।`
        : `Welcome back, ${profile.name} (${profile.registrationCode}).`
    );
  };

  const handlePreviewPortal = () => {
    const guestBase = DEFAULT_ROLE_PROFILES[selectedRole];
    setCurrentUser({
      ...guestBase,
      authMethod: "guest",
    });
    setAppMode("portal");
    showToast(
      language === "bn" ? "এগ্রো-পোর্টাল হোম" : "Agro-Portal Home",
      language === "bn"
        ? "পাবলিক প্রিভিউ মোডে পোর্টাল প্রদর্শিত হচ্ছে।"
        : "Viewing NatureCare Agro-Portal workspace."
    );
  };

  const handleRevokeDevice = (id) => {
    setDevices((prev) => prev.filter((d) => d.id !== id));
    showToast(
      copy.sessionModal.revokedToastTitle,
      copy.sessionModal.revokedToastDesc,
      "warning"
    );
  };

  const handleSignOutEverywhere = () => {
    setDevices((prev) => prev.filter((d) => d.isCurrent));
    setSessionModalOpen(false);
    setAppMode("auth");
    showToast(
      language === "bn" ? "সকল সেশন বিচ্ছিন্ন হয়েছে" : "All Sessions Terminated",
      language === "bn"
        ? "নিবন্ধিত সকল ট্যাবলেট, ক্লিনিক এবং ওয়েব সেশন থেকে লগআউট সম্পন্ন হয়েছে।"
        : "All registered tablets, clinics, and web sessions have been disconnected.",
      "warning"
    );
  };

  const handleSignOut = () => {
    setAppMode("auth");
    showToast(
      language === "bn" ? "সাইন আউট সম্পন্ন" : "Signed Out",
      language === "bn"
        ? "নিরাপদভাবে লগআউট সম্পন্ন হয়েছে।"
        : "Your NatureCare biosecurity session was closed."
    );
  };

  return (
    <>
      {appMode === "auth" ? (
        <AuthScreen
          language={language}
          copy={copy}
          selectedRole={selectedRole}
          onChangeLanguage={setLanguage}
          onChangeRole={setSelectedRole}
          onOpenSessionModal={() => setSessionModalOpen(true)}
          onOpenSosModal={() => setSosModalOpen(true)}
          onSignOutEverywhere={handleSignOutEverywhere}
          onAuthenticate={handleAuthenticate}
          onPreviewPortal={handlePreviewPortal}
          onShowToast={showToast}
        />
      ) : (
        <PortalWorkspace
          language={language}
          user={currentUser}
          prescriptions={prescriptions}
          onAddPrescription={(rx) => setPrescriptions((prev) => [rx, ...prev])}
          onOpenSessionModal={() => setSessionModalOpen(true)}
          onSignOut={handleSignOut}
          onShowToast={showToast}
        />
      )}

      <SessionModal
        open={sessionModalOpen}
        language={language}
        copy={copy}
        devices={devices}
        onClose={() => setSessionModalOpen(false)}
        onRevokeDevice={handleRevokeDevice}
        onSignOutEverywhere={handleSignOutEverywhere}
      />

      <EmergencySosModal
        open={sosModalOpen}
        language={language}
        onClose={() => setSosModalOpen(false)}
        onDispatchRequest={(district, issueType) => {
          showToast(
            language === "bn" ? "১৬১২৩ জরুরি টিকিট নিবন্ধিত" : "SOS 16123 Dispatched",
            `${district} · ${issueType}`,
            "warning"
          );
        }}
      />

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-4 right-4 z-50 max-w-sm p-3.5 rounded-lg bg-inverse-surface text-inverse-on-surface shadow-xl flex items-center gap-3 transition-all duration-200 ${
          toast
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-12 opacity-0 pointer-events-none"
        }`}
      >
        {toast?.variant === "warning" ? (
          <AlertTriangle size={20} className="text-secondary-fixed shrink-0" aria-hidden="true" />
        ) : (
          <CheckCircle2 size={20} className="text-primary-fixed shrink-0" aria-hidden="true" />
        )}
        <div className="text-left">
          <p className="text-sm font-semibold">{toast?.title}</p>
          <p className="text-xs text-inverse-on-surface/80">{toast?.description}</p>
        </div>
      </div>
    </>
  );
}