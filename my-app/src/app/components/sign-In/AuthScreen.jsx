"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ContactRound,
  Eye,
  EyeOff,
  FileBadge2,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  MessageSquareText,
  MonitorSmartphone,
  ShieldCheck,
  ShieldUser,
  Users,
  Video,
} from "lucide-react";
import { DEFAULT_ROLE_PROFILES } from "../../data/signin/mockClinicalData.js";

function formatBstTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function AuthScreen({
  language,
  copy,
  selectedRole,
  onChangeRole,
  onOpenSessionModal,
  onSignOutEverywhere,
  onAuthenticate,
  onPreviewPortal,
  onShowToast,
}) {
  const [authView, setAuthView] = useState("signin");
  const [credential, setCredential] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [formError, setFormError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [otpPhone, setOtpPhone] = useState("01712 480 920");
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("482910");
  const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
  const otpInputRefs = useRef([]);

  const [recoveryIdentity, setRecoveryIdentity] = useState("");
  const [recoverySent, setRecoverySent] = useState(false);
  const [recoveryCode, setRecoveryCode] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [regName, setRegName] = useState("");
  const [regDistrict, setRegDistrict] = useState("Sherpur, Bogra");
  const [regCode, setRegCode] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");

  const [bstClock, setBstClock] = useState("--:--");

  useEffect(() => {
    setBstClock(formatBstTime());
    const timer = window.setInterval(() => {
      setBstClock(formatBstTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const roleOrder = useMemo(() => ["farmer", "vet", "admin"], []);

  const handleQuickSwitch = () => {
    const nextIdx = (roleOrder.indexOf(selectedRole) + 1) % roleOrder.length;
    onChangeRole(roleOrder[nextIdx]);
    setFormError(null);
  };

  const handleFillDemo = () => {
    const demo = DEFAULT_ROLE_PROFILES[selectedRole];
    setCredential(demo.credential);
    setPassword("NatureCare#2026");
    setFormError(null);
    onShowToast(
      language === "bn" ? "ডেমো তথ্য পূরণ হয়েছে" : "Demo Credentials Filled",
      language === "bn"
        ? `${copy.roles[selectedRole].primary} ভূমিকার জন্য প্রস্তুত।`
        : `Ready to sign in as ${copy.roles[selectedRole].secondary}.`
    );
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setFormError(null);
    const trimmed = credential.trim();
    const cleanedDigits = trimmed.replace(/\s|-/g, "");
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const isBdPhone = /^(\+?880)?0?1[3-9]\d{8}$/.test(cleanedDigits);
    const isRegId = /^(DLS|DAE)-[A-Z]+-\d{3,6}$/i.test(trimmed);

    if (!isEmail && !isBdPhone && !isRegId) {
      setFormError(
        language === "bn"
          ? "সঠিক ১১ ডিজিটের বাংলাদেশ মোবাইল নম্বর (যেমন 01712480920), ইমেইল, অথবা DLS/DAE কোড দিন।"
          : "Enter a valid 11-digit Bangladesh mobile number (e.g. 01712 480 920), institutional email, or DLS/DAE ID."
      );
      return;
    }

    if (password.trim().length < 4) {
      setFormError(
        language === "bn"
          ? "পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে।"
          : "Password must be at least 4 characters."
      );
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const baseProfile = DEFAULT_ROLE_PROFILES[selectedRole];
      onAuthenticate({
        ...baseProfile,
        credential: trimmed,
        authMethod: "password",
        rememberDevice,
      });
      setIsSubmitting(false);
    }, 350);
  };

  const handleSendOtp = () => {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(code);
    setOtpSent(true);
    setFormError(null);
    onShowToast(
      language === "bn" ? "ওটিপি পাঠানো হয়েছে" : "OTP Dispatched",
      language === "bn"
        ? `এসএমএস পিন: ${code}`
        : `A 6-digit confirmation pin (${code}) was sent.`
    );
  };

  const handleOtpDigitChange = (index, value) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);
    if (digit && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const entered = otpDigits.join("");
    if (entered.length < 6) {
      setFormError(
        language === "bn"
          ? "৬ সংখ্যার সম্পূর্ণ ওটিপি কোডটি লিখুন।"
          : "Please enter all 6 digits of your SMS verification code."
      );
      return;
    }
    if (entered !== generatedOtp) {
      setFormError(
        language === "bn"
          ? `ওটিপি মিলছে না। ডেমো পিন ${generatedOtp} ব্যবহার করুন।`
          : `Incorrect PIN. Use demo SMS code ${generatedOtp}.`
      );
      return;
    }
    const baseProfile = DEFAULT_ROLE_PROFILES[selectedRole];
    onAuthenticate({
      ...baseProfile,
      credential: otpPhone,
      authMethod: "otp",
      rememberDevice,
    });
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setFormError(null);
    if (!recoverySent) {
      if (!recoveryIdentity.trim()) {
        setFormError(
          language === "bn"
            ? "আপনার মোবাইল নম্বর অথবা ইমেইল লিখুন।"
            : "Enter your registered mobile number or email."
        );
        return;
      }
      setRecoverySent(true);
      onShowToast(
        language === "bn" ? "রিসেট কোড পাঠানো হয়েছে" : "Recovery Code Sent",
        language === "bn" ? "যাচাইকরণ কোড: 749201" : "Verification code 749201 dispatched."
      );
      return;
    }

    if (recoveryCode.trim().length < 4 || newPassword.trim().length < 8) {
      setFormError(
        language === "bn"
          ? "রিসেট কোড এবং কমপক্ষে ৮ অক্ষরের নতুন পাসওয়ার্ড দিন।"
          : "Provide the recovery code and a new password of at least 8 characters."
      );
      return;
    }

    const baseProfile = DEFAULT_ROLE_PROFILES[selectedRole];
    onAuthenticate({
      ...baseProfile,
      credential: recoveryIdentity.trim(),
      authMethod: "password",
      rememberDevice: true,
    });
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setFormError(null);
    if (!regName.trim() || !regPhone.trim() || regPassword.trim().length < 6) {
      setFormError(
        language === "bn"
          ? "পূর্ণ নাম, মোবাইল নম্বর এবং কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন।"
          : "Please complete your full name, mobile/email, and a password (6+ chars)."
      );
      return;
    }
    const baseProfile = DEFAULT_ROLE_PROFILES[selectedRole];
    onAuthenticate({
      ...baseProfile,
      id: `usr-${Date.now()}`,
      name: regName.trim(),
      nameBn: regName.trim(),
      credential: regPhone.trim(),
      registrationCode: regCode.trim() || baseProfile.registrationCode,
      district: regDistrict.trim() || baseProfile.district,
      districtBn: regDistrict.trim() || baseProfile.districtBn,
      authMethod: "password",
      rememberDevice: true,
    });
  };

  const handleSocialAuth = (provider) => {
    const baseProfile = DEFAULT_ROLE_PROFILES[selectedRole];
    onAuthenticate({
      ...baseProfile,
      authMethod: provider,
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center p-4 sm:p-6 bg-surface text-on-surface">
      <main className="w-full flex items-center justify-center py-4">
        <div className="flex flex-col w-full max-w-7xl mx-auto px-0 sm:px-2">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 text-on-surface-variant text-xs font-semibold">
            <button
              type="button"
              suppressHydrationWarning
              onClick={onPreviewPortal}
              className="inline-flex items-center gap-1.5 text-primary hover:text-primary-container transition-colors"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>{copy.backToPortal}</span>
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-primary bg-primary-fixed/40 px-2.5 py-1 rounded-full text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span>{copy.protocolActive}</span>
              </span>
              <span className="hidden md:inline text-outline-variant">·</span>
              <span className="hidden md:inline font-mono tabular-nums text-xs text-on-surface-variant">
                {copy.serverSyncPrefix} {bstClock}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-xl bg-surface-container-lowest shadow-xl overflow-hidden min-h-[600px]">
            <section className="lg:col-span-5 relative flex flex-col justify-between p-6 lg:p-10 bg-gradient-to-br from-primary to-primary-container text-on-primary overflow-hidden">
              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-2 bg-surface-container-lowest/15 px-3 py-1 rounded-full text-on-primary">
                  <ShieldCheck size={15} className="text-primary-fixed" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-wider">
                    {copy.govPortalBadge}
                  </span>
                </div>

                <div>
                  <h1 className="font-display text-3xl lg:text-4xl font-bold leading-tight text-white mb-1.5">
                    {copy.heroTitle}
                  </h1>
                  <p className="text-lg text-primary-fixed font-semibold">{copy.heroSubtitle}</p>
                  <p className="text-sm text-surface-variant/90 mt-2.5 leading-relaxed">
                    {copy.heroDescription}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-lg bg-surface-container-lowest/10">
                    <div className="flex items-center gap-2 text-primary-fixed mb-1">
                      <Users size={19} aria-hidden="true" />
                      <span className="font-display text-xl font-bold tabular-nums">14,280+</span>
                    </div>
                    <p className="text-xs font-medium text-surface-container-lowest/85">
                      {copy.statFarmers}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-surface-container-lowest/10">
                    <div className="flex items-center gap-2 text-secondary-fixed mb-1">
                      <Video size={19} aria-hidden="true" />
                      <span className="font-display text-xl font-bold tabular-nums">4.9/5.0</span>
                    </div>
                    <p className="text-xs font-medium text-surface-container-lowest/85">
                      {copy.statTriage}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-primary-fixed/20 flex items-center justify-center shrink-0 mt-0.5">
                      <BrainCircuit size={15} className="text-primary-fixed" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{copy.featureScanTitle}</p>
                      <p className="text-xs text-surface-container-lowest/75 leading-relaxed">
                        {copy.featureScanDesc}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-primary-fixed/20 flex items-center justify-center shrink-0 mt-0.5">
                      <FileBadge2 size={15} className="text-primary-fixed" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{copy.featureRxTitle}</p>
                      <p className="text-xs text-surface-container-lowest/75 leading-relaxed">
                        {copy.featureRxDesc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-8">
                <p className="text-[11px] font-semibold text-surface-container-lowest/75 uppercase tracking-wider mb-2">
                  {copy.accreditedNodes}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2.5 bg-surface-container-lowest/15 px-3 py-2 rounded-lg">
                    <div className="w-7 h-7 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary font-bold text-[11px] shrink-0">
                      DLS
                    </div>
                    <div className="leading-tight">
                      <p className="text-xs font-bold text-white">{copy.dlsTitle}</p>
                      <p className="text-[10px] text-primary-fixed">{copy.dlsSub}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 bg-surface-container-lowest/15 px-3 py-2 rounded-lg">
                    <div className="w-7 h-7 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary font-bold text-[11px] shrink-0">
                      DAE
                    </div>
                    <div className="leading-tight">
                      <p className="text-xs font-bold text-white">{copy.daeTitle}</p>
                      <p className="text-[10px] text-primary-fixed">{copy.daeSub}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between bg-surface-container-lowest">
              <div>
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-on-surface font-semibold">
                      {copy.selectRole}
                    </span>
                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={handleQuickSwitch}
                      className="text-xs text-secondary hover:text-secondary-container font-semibold transition-colors"
                    >
                      {copy.quickSwitch}
                    </button>
                  </div>

                  <div
                    className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1 bg-surface-container rounded-lg"
                    role="tablist"
                    aria-label={copy.selectRole}
                  >
                    {roleOrder.map((roleKey) => {
                      const active = selectedRole === roleKey;
                      const roleInfo = copy.roles[roleKey];
                      return (
                        <button
                          key={roleKey}
                          type="button"
                          suppressHydrationWarning
                          role="tab"
                          aria-selected={active}
                          onClick={() => {
                            onChangeRole(roleKey);
                            setFormError(null);
                          }}
                          className={`flex flex-col items-center justify-center py-2 px-3 rounded-lg text-xs transition-all text-center ${
                            active
                              ? "bg-primary text-on-primary shadow-sm"
                              : "text-on-surface-variant hover:text-on-surface"
                          }`}
                        >
                          <span className="font-semibold">{roleInfo.primary}</span>
                          <span className={`text-[11px] ${active ? "opacity-90" : "opacity-75"}`}>
                            {roleInfo.secondary}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {authView === "signin" && (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                      <h2 className="font-display text-xl font-bold text-on-surface">
                        {copy.secureSignIn}
                      </h2>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          suppressHydrationWarning
                          onClick={handleFillDemo}
                          className="text-xs font-semibold text-secondary hover:underline"
                        >
                          {language === "bn" ? "ডেমো তথ্য পূরণ" : "Fill Demo Credentials"}
                        </button>
                        <span className="text-xs font-semibold text-primary inline-flex items-center gap-1">
                          <Lock size={14} aria-hidden="true" />
                          <span>{copy.tlsEncrypted}</span>
                        </span>
                      </div>
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="mb-4 p-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium flex items-start gap-2"
                      >
                        <ShieldUser size={16} className="shrink-0 mt-0.5" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <form className="space-y-4" onSubmit={handlePasswordSubmit}>
                      <div>
                        <label
                          htmlFor="credential-field"
                          className="block text-sm text-on-surface font-semibold mb-1"
                        >
                          {copy.identityLabel} <span className="text-error">*</span>
                        </label>
                        <div className="relative flex items-center rounded-lg bg-surface-container-low focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary/25 transition-all">
                          <div className="flex items-center pl-3 pr-2 py-2.5 text-on-surface-variant select-none shrink-0">
                            <span className="font-mono tabular-nums text-sm font-medium text-on-surface">
                              +880
                            </span>
                            <span className="text-outline-variant mx-2">|</span>
                          </div>
                          <input
                            id="credential-field"
                            suppressHydrationWarning
                            type="text"
                            value={credential}
                            onChange={(e) => setCredential(e.target.value)}
                            placeholder={copy.roles[selectedRole].placeholder}
                            required
                            className="w-full bg-transparent py-2.5 pr-3 text-sm sm:text-base text-on-surface focus:outline-none placeholder:text-outline"
                          />
                          <div className="pr-3 text-outline shrink-0">
                            <ContactRound size={18} aria-hidden="true" />
                          </div>
                        </div>
                        <p className="text-xs text-on-surface-variant mt-1">
                          {copy.identityHelper}
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label
                            htmlFor="password-field"
                            className="text-sm text-on-surface font-semibold"
                          >
                            {copy.passwordLabel} <span className="text-error">*</span>
                          </label>
                          <button
                            type="button"
                            suppressHydrationWarning
                            onClick={() => {
                              setAuthView("forgot");
                              setFormError(null);
                            }}
                            className="text-xs text-secondary hover:text-secondary-container transition-colors font-semibold"
                          >
                            {copy.forgotPassword}
                          </button>
                        </div>

                        <div className="relative flex items-center rounded-lg bg-surface-container-low focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary/25 transition-all">
                          <input
                            id="password-field"
                            suppressHydrationWarning
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••••••"
                            required
                            className="w-full bg-transparent px-3 py-2.5 text-sm sm:text-base text-on-surface focus:outline-none placeholder:text-outline"
                          />
                          <button
                            type="button"
                            suppressHydrationWarning
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            className="p-2.5 text-on-surface-variant hover:text-primary transition-colors"
                          >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            suppressHydrationWarning
                            checked={rememberDevice}
                            onChange={(e) => setRememberDevice(e.target.checked)}
                            className="w-4 h-4 rounded text-primary focus:ring-primary accent-primary"
                          />
                          <span className="text-xs sm:text-sm text-on-surface">
                            {copy.rememberDevice}
                          </span>
                        </label>
                        <button
                          type="button"
                          suppressHydrationWarning
                          onClick={onOpenSessionModal}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors"
                        >
                          <MonitorSmartphone size={15} aria-hidden="true" />
                          <span>{copy.sessionRules}</span>
                        </button>
                      </div>

                      <div className="pt-1 space-y-2.5">
                        <button
                          type="submit"
                          suppressHydrationWarning
                          disabled={isSubmitting}
                          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-bold bg-primary text-on-primary hover:bg-primary-container shadow-md transition-all disabled:opacity-70"
                        >
                          <span>{copy.signInCta}</span>
                          <LogIn size={17} aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          suppressHydrationWarning
                          onClick={() => {
                            setAuthView("otp");
                            setFormError(null);
                          }}
                          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold bg-surface-container text-primary hover:bg-surface-container-high transition-colors"
                        >
                          <MessageSquareText size={17} aria-hidden="true" />
                          <span>{copy.otpLoginCta}</span>
                        </button>
                      </div>
                    </form>

                    <div className="relative flex py-4 items-center">
                      <div className="flex-grow bg-surface-container-high h-[1px]" />
                      <span className="flex-shrink mx-3 text-xs font-medium text-outline">
                        {copy.orAuthenticateWith}
                      </span>
                      <div className="flex-grow bg-surface-container-high h-[1px]" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        suppressHydrationWarning
                        onClick={() => handleSocialAuth("google")}
                        className="py-2 px-3 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface text-xs font-semibold transition-colors"
                      >
                        {copy.googleAccount}
                      </button>

                      <button
                        type="button"
                        suppressHydrationWarning
                        onClick={() => handleSocialAuth("apple")}
                        className="py-2 px-3 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface text-xs font-semibold transition-colors"
                      >
                        {copy.appleId}
                      </button>
                    </div>
                  </>
                )}

                {authView === "otp" && (
                  <form className="space-y-4" onSubmit={handleVerifyOtp}>
                    <div>
                      <h2 className="font-display text-xl font-bold text-on-surface">
                        {copy.otpView.title}
                      </h2>
                      <p className="text-xs text-on-surface-variant mt-0.5">
                        {copy.otpView.subtitle}
                      </p>
                    </div>

                    {formError && (
                      <div className="p-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium">
                        {formError}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="otp-phone-input"
                        className="block text-sm font-semibold text-on-surface mb-1"
                      >
                        {copy.otpView.mobileLabel}
                      </label>
                      <div className="flex gap-2">
                        <div className="flex-1 flex items-center rounded-lg bg-surface-container-low px-3">
                          <span className="font-mono text-sm font-semibold text-primary mr-2">
                            +880
                          </span>
                          <input
                            id="otp-phone-input"
                            suppressHydrationWarning
                            type="text"
                            value={otpPhone}
                            onChange={(e) => setOtpPhone(e.target.value)}
                            className="w-full bg-transparent py-2.5 text-sm text-on-surface focus:outline-none"
                          />
                        </div>
                        <button
                          type="button"
                          suppressHydrationWarning
                          onClick={handleSendOtp}
                          className="px-4 py-2.5 rounded-lg text-xs font-bold bg-surface-container text-primary hover:bg-surface-container-high transition-colors whitespace-nowrap"
                        >
                          {otpSent ? copy.otpView.resendCode : copy.otpView.sendCode}
                        </button>
                      </div>
                    </div>

                    {otpSent && (
                      <div className="p-4 rounded-lg bg-surface-container-low space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-on-surface">
                            {copy.otpView.enterPin}
                          </span>
                          <button
                            type="button"
                            suppressHydrationWarning
                            onClick={() => setOtpDigits(generatedOtp.split(""))}
                            className="text-xs font-mono font-semibold text-secondary hover:underline"
                          >
                            {copy.otpView.demoHint} {generatedOtp}
                          </button>
                        </div>

                        <div className="grid grid-cols-6 gap-2">
                          {otpDigits.map((digit, idx) => (
                            <input
                              key={idx}
                              suppressHydrationWarning
                              ref={(el) => {
                                otpInputRefs.current[idx] = el;
                              }}
                              type="text"
                              inputMode="numeric"
                              maxLength={1}
                              value={digit}
                              onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                              className="h-12 text-center font-mono text-lg font-bold rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary focus:outline-none"
                            />
                          ))}
                        </div>

                        <button
                          type="submit"
                          suppressHydrationWarning
                          className="w-full py-2.5 px-4 rounded-lg text-sm font-bold bg-primary text-on-primary hover:bg-primary-container transition-colors"
                        >
                          {copy.otpView.verifyLogin}
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={() => {
                        setAuthView("signin");
                        setFormError(null);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline pt-2"
                    >
                      <ArrowLeft size={14} />
                      <span>{copy.otpView.backToPassword}</span>
                    </button>
                  </form>
                )}

                {authView === "forgot" && (
                  <form className="space-y-4" onSubmit={handleForgotSubmit}>
                    <div className="flex items-baseline justify-between mb-2">
                      <div>
                        <h2 className="font-display text-xl font-bold text-on-surface">
                          {copy.forgotView.title}
                        </h2>
                        <p className="text-xs text-on-surface-variant mt-0.5">
                          {copy.forgotView.subtitle}
                        </p>
                      </div>
                      <KeyRound size={18} className="text-secondary" />
                    </div>

                    {formError && (
                      <div className="p-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium">
                        {formError}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="recovery-id-input"
                        className="block text-sm font-semibold text-on-surface mb-1"
                      >
                        {copy.forgotView.credentialLabel}
                      </label>
                      <input
                        id="recovery-id-input"
                        suppressHydrationWarning
                        type="text"
                        value={recoveryIdentity}
                        onChange={(e) => setRecoveryIdentity(e.target.value)}
                        placeholder={copy.roles[selectedRole].placeholder}
                        className="w-full rounded-lg bg-surface-container-low px-3 py-2.5 text-sm text-on-surface focus:bg-surface-container-lowest focus:outline-2 focus:outline-primary"
                      />
                    </div>

                    {recoverySent && (
                      <div className="space-y-3 p-4 rounded-lg bg-surface-container-low">
                        <div>
                          <label
                            htmlFor="recovery-code-input"
                            className="block text-xs font-semibold text-on-surface mb-1"
                          >
                            {copy.forgotView.codeLabel} (Demo: 749201)
                          </label>
                          <input
                            id="recovery-code-input"
                            suppressHydrationWarning
                            type="text"
                            value={recoveryCode}
                            onChange={(e) => setRecoveryCode(e.target.value)}
                            placeholder="749201"
                            className="w-full rounded-lg bg-surface-container-lowest px-3 py-2 text-sm font-mono text-on-surface focus:outline-2 focus:outline-primary"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="new-pass-input"
                            className="block text-xs font-semibold text-on-surface mb-1"
                          >
                            {copy.forgotView.newPasswordLabel}
                          </label>
                          <input
                            id="new-pass-input"
                            suppressHydrationWarning
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full rounded-lg bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:outline-2 focus:outline-primary"
                          />
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      suppressHydrationWarning
                      className="w-full py-2.5 px-4 rounded-lg text-sm font-bold bg-primary text-on-primary hover:bg-primary-container transition-colors"
                    >
                      {recoverySent ? copy.forgotView.confirmReset : copy.forgotView.sendReset}
                    </button>

                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={() => {
                        setAuthView("signin");
                        setFormError(null);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      <ArrowLeft size={14} />
                      <span>{copy.forgotView.backToSignIn}</span>
                    </button>
                  </form>
                )}

                {authView === "register" && (
                  <form className="space-y-3.5" onSubmit={handleRegisterSubmit}>
                    <div className="flex items-baseline justify-between mb-1">
                      <div>
                        <h2 className="font-display text-xl font-bold text-on-surface">
                          {copy.registerView.title}
                        </h2>
                        <p className="text-xs text-on-surface-variant mt-0.5">
                          {copy.registerView.subtitle}
                        </p>
                      </div>
                      <CheckCircle2 size={18} className="text-primary" />
                    </div>

                    {formError && (
                      <div className="p-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium">
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="reg-name"
                          className="block text-xs font-semibold text-on-surface mb-1"
                        >
                          {copy.registerView.fullNameLabel}
                        </label>
                        <input
                          id="reg-name"
                          suppressHydrationWarning
                          type="text"
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          placeholder={language === "bn" ? "মো. কামাল হোসেন" : "Md. Kamal Hossain"}
                          className="w-full rounded-lg bg-surface-container-low px-3 py-2 text-sm text-on-surface focus:bg-surface-container-lowest focus:outline-2 focus:outline-primary"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="reg-district"
                          className="block text-xs font-semibold text-on-surface mb-1"
                        >
                          {copy.registerView.districtLabel}
                        </label>
                        <input
                          id="reg-district"
                          suppressHydrationWarning
                          type="text"
                          value={regDistrict}
                          onChange={(e) => setRegDistrict(e.target.value)}
                          className="w-full rounded-lg bg-surface-container-low px-3 py-2 text-sm text-on-surface focus:bg-surface-container-lowest focus:outline-2 focus:outline-primary"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="reg-phone"
                          className="block text-xs font-semibold text-on-surface mb-1"
                        >
                          {copy.identityLabel}
                        </label>
                        <input
                          id="reg-phone"
                          suppressHydrationWarning
                          type="text"
                          value={regPhone}
                          onChange={(e) => setRegPhone(e.target.value)}
                          placeholder="01700 000 000"
                          className="w-full rounded-lg bg-surface-container-low px-3 py-2 text-sm text-on-surface focus:bg-surface-container-lowest focus:outline-2 focus:outline-primary"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="reg-code"
                          className="block text-xs font-semibold text-on-surface mb-1"
                        >
                          {copy.registerView.regIdLabel}
                        </label>
                        <input
                          id="reg-code"
                          suppressHydrationWarning
                          type="text"
                          value={regCode}
                          onChange={(e) => setRegCode(e.target.value)}
                          placeholder={selectedRole === "vet" ? "DLS-REG-5104" : "NID-1990552103"}
                          className="w-full rounded-lg bg-surface-container-low px-3 py-2 text-sm text-on-surface focus:bg-surface-container-lowest focus:outline-2 focus:outline-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="reg-pass"
                        className="block text-xs font-semibold text-on-surface mb-1"
                      >
                        {copy.passwordLabel}
                      </label>
                      <input
                        id="reg-pass"
                        suppressHydrationWarning
                        type="password"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-lg bg-surface-container-low px-3 py-2 text-sm text-on-surface focus:bg-surface-container-lowest focus:outline-2 focus:outline-primary"
                      />
                    </div>

                    <button
                      type="submit"
                      suppressHydrationWarning
                      className="w-full py-2.5 px-4 rounded-lg text-sm font-bold bg-primary text-on-primary hover:bg-primary-container transition-colors"
                    >
                      {copy.registerView.createAccountCta}
                    </button>
                  </form>
                )}
              </div>

              <div className="pt-5 text-center">
                {authView === "register" ? (
                  <p className="text-xs sm:text-sm text-on-surface-variant">
                    {copy.registerView.alreadyHaveAccount}
                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={() => {
                        setAuthView("signin");
                        setFormError(null);
                      }}
                      className="font-semibold text-primary hover:text-primary-container inline-flex items-center gap-1 ml-1.5"
                    >
                      <span>{copy.secureSignIn}</span>
                      <ArrowRight size={15} />
                    </button>
                  </p>
                ) : (
                  <p className="text-xs sm:text-sm text-on-surface-variant">
                    {copy.noAccountYet}
                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={() => {
                        setAuthView("register");
                        setFormError(null);
                      }}
                      className="font-semibold text-primary hover:text-primary-container inline-flex items-center gap-1 ml-1.5"
                    >
                      <span>{copy.registerHere}</span>
                      <ArrowRight size={15} />
                    </button>
                  </p>
                )}
              </div>
            </section>
          </div>

          <div className="mt-4 p-4 sm:p-5 rounded-xl bg-surface-container-low flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                <ShieldUser size={22} aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-on-surface">{copy.biosecurityTitle}</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary-fixed text-on-primary-fixed">
                    {copy.biosecurityBadge}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed max-w-3xl">
                  {copy.biosecurityDesc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 w-full md:w-auto">
              <button
                type="button"
                suppressHydrationWarning
                onClick={onOpenSessionModal}
                className="w-full sm:w-auto px-4 py-2 rounded-lg text-xs font-semibold bg-surface-container-lowest text-on-surface hover:bg-surface-container transition-colors whitespace-nowrap"
              >
                {copy.deviceManagement}
              </button>
              <button
                type="button"
                suppressHydrationWarning
                onClick={onSignOutEverywhere}
                className="w-full sm:w-auto px-4 py-2 rounded-lg text-xs font-semibold bg-error-container text-error hover:bg-error hover:text-on-error transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <LogOut size={15} aria-hidden="true" />
                <span>{copy.signOutEverywhere}</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}