"use client";
import { api, logout } from '../../lib/api';
import { useEffect, useRef, useState } from 'react';
import { DISTRICTS, UPAZILA_MAP } from "../../data/register/bangladeshLocations.js";
import { TRANSLATIONS } from "../../data/register/translations.js";

export function RegistrationFlow({ language, onNavigate, onRegisterComplete }) {
  const t = TRANSLATIONS[language];

  const [step, setStep] = useState('form');
  const [role, setRole] = useState('farmer');
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [bvcNumber, setBvcNumber] = useState('');
  const [consultationFee, setConsultationFee] = useState('300');
  const [teleSlot, setTeleSlot] = useState('10:00 - 13:00');
  const [certificateName, setCertificateName] = useState('');
  const [certificateSize, setCertificateSize] = useState('');
  const [daeGovId, setDaeGovId] = useState('');
  const [assignedBlock, setAssignedBlock] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [formError, setFormError] = useState(null);

  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState(null);
  const [resendSeconds, setResendSeconds] = useState(30);

  const fileInputRef = useRef(null);

  useEffect(() => {
    if (step !== 'otp' || resendSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setResendSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [step, resendSeconds]);

  const upazilaList = district ? UPAZILA_MAP[district] ?? ['Sadar', 'Sub-district Center'] : [];

  const handleDistrictChange = (newDistrict) => {
    setDistrict(newDistrict);
    setUpazila('');
  };

  const [certificateFile, setCertificateFile] = useState(null);
  const handleFileChange = (e) => {
    setCertificateFile(e.target.files?.[0] || null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setFormError(
        language === 'bn'
          ? 'সনদপত্রের আকার ৫ মেগাবাইটের কম হতে হবে।'
          : 'Certificate file must be under 5MB.'
      );
      return;
    }
    setFormError(null);
    setCertificateName(file.name);
    setCertificateSize(`${(file.size / 1024).toFixed(0)} KB`);
  };

  const requestOtp = () =>
    api('/auth/otp/send', {
      method: 'POST',
      body: { mobileNumber: mobileNumber.replace(/\D/g, ''), purpose: 'register' },
    });

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);

    const cleanedPhone = mobileNumber.replace(/\D/g, '');
    if (cleanedPhone.length !== 10) {
      setFormError(
        language === 'bn'
          ? 'সঠিক ১০-অঙ্কের মোবাইল নম্বর দিন (যেমন: 17XXXXXXXX)।'
          : 'Please enter a valid 10-digit mobile number after +880 (e.g. 17XXXXXXXX).'
      );
      return;
    }

    if (password.length < 8) {
      setFormError(
        language === 'bn'
          ? 'পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।'
          : 'Password must be at least 8 characters long.'
      );
      return;
    }

    if (password !== confirmPassword) {
      setFormError(
        language === 'bn'
          ? 'পাসওয়ার্ড মেলেনি। পুনরায় পাসওয়ার্ড যাচাই করুন।'
          : 'Passwords do not match. Please verify both password fields.'
      );
      return;
    }

    if (role === 'veterinarian' && !bvcNumber.trim()) {
      setFormError(
        language === 'bn'
          ? 'পশু চিকিৎসকের জন্য বিভিসি/ডিএলএস নিবন্ধন নম্বর আবশ্যক।'
          : 'BVC / DLS Registration Number is required for Veterinary Doctors.'
      );
      return;
    }

    if (role === 'extension_officer' && !daeGovId.trim()) {
      setFormError(
        language === 'bn'
          ? 'সম্প্রসারণ কর্মকর্তার জন্য ডিএই এসএএও পরিচয় কোড আবশ্যক।'
          : 'DAE Government SAAO Identity Code is required for Extension Officers.'
      );
      return;
    }

    if (!termsAgreed) {
      setFormError(
        language === 'bn'
          ? 'অনুগ্রহ করে বায়োসিকিউরিটি প্রোটোকলে সম্মতি দিন।'
          : 'Please agree to the DLS Biosecurity Protocols before continuing.'
      );
      return;
    }

    try {
      const { otpRequired } = await requestOtp();
      if (otpRequired === false) {
        await handleVerifyOtp(null, setFormError);
        return;
      }
    } catch (err) {
      setFormError(err.message);
      return;
    }
    setOtpInput('');
    setOtpError(null);
    setResendSeconds(30);
    setStep('otp');
  };

  const handleResendOtp = async () => {
    setOtpError(null);
    try {
      await requestOtp();
      setResendSeconds(30);
    } catch (err) {
      setOtpError(err.message);
    }
  };

  // Without OTP this is called directly from the form, so errors are shown there
  const handleVerifyOtp = async (e, showError = setOtpError) => {
    e?.preventDefault();
    setOtpError(null);
    const newUser = {
      id: `usr-${Date.now()}`,
      fullName: fullName.trim(),
      mobileNumber: mobileNumber.replace(/\D/g, ''),
      role,
      district,
      upazila,
      password,
      bvcNumber: role === 'veterinarian' ? bvcNumber.trim() : undefined,
      consultationFee: role === 'veterinarian' ? Number(consultationFee) || 300 : undefined,
      teleSlot: role === 'veterinarian' ? teleSlot : undefined,
      certificateName:
        role === 'veterinarian' ? certificateName || undefined : undefined,
      daeGovId: role === 'extension_officer' ? daeGovId.trim() : undefined,
      assignedBlock: role === 'extension_officer' ? assignedBlock.trim() : undefined,
    };

    try {
      const { id, ...body } = newUser;
      await api('/auth/register', { method: 'POST', body: { ...body, ...(otpInput.trim() && { otp: otpInput.trim() }) } });
    } catch (err) {
      showError(err.message);
      return;
    }
    // Upload needs a login: sign in briefly, send the certificate, sign out
    if (role === 'veterinarian' && certificateFile) {
      try {
        await api('/auth/login', { method: 'POST', body: { mobileNumber: newUser.mobileNumber, password, remember: false } });
        const form = new FormData();
        form.append('certificate', certificateFile);
        await api('/doctors/me/certificate', { method: 'POST', body: form });
      } catch (err) {
        window.alert(`Account created, but the certificate was not uploaded: ${err.message}`);
      } finally {
        await logout();
      }
    }
    onRegisterComplete();
    setStep('form');
    setFullName('');
    setMobileNumber('');
    setDistrict('');
    setUpazila('');
    setBvcNumber('');
    setDaeGovId('');
    setAssignedBlock('');
    setCertificateName('');
    setCertificateSize('');
    setPassword('');
    setConfirmPassword('');
    setTermsAgreed(false);
  };

  return (
    <div className="lg:col-span-8 flex flex-col gap-8">
      <div className="bg-surface-container-lowest p-6 sm:p-12 rounded-xl shadow-sm flex flex-col gap-8">
        {/* Header of Form */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col">
            <h1 className="font-display text-3xl sm:text-4xl leading-tight text-on-surface font-bold tracking-tight">
              {t.createAccountTitle}
            </h1>
            <p className="text-base text-on-surface-variant mt-1">{t.createAccountSubtitle}</p>
          </div>
          <div className="flex items-center gap-1.5 bg-surface-container px-4 py-1.5 rounded-full self-start sm:self-auto shrink-0">
            <span className="text-xs text-primary font-semibold whitespace-nowrap">
              {step === 'form' ? t.step1Badge : t.step2Badge}
            </span>
          </div>
        </div>

        {step === 'form' ? (
          <>
            {/* Role-Based Selection Cards (Grid 3) */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-on-surface">
                {t.selectRoleLabel} <span className="text-secondary">*</span>
              </label>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Card A: Farmer */}
                <button
                  type="button"
                  onClick={() => setRole('farmer')}
                  className={`text-left p-4 rounded-xl transition-all duration-200 flex flex-col justify-between gap-4 relative overflow-hidden cursor-pointer ${
                    role === 'farmer'
                      ? 'bg-surface-container-high shadow-md ring-1 ring-primary/25'
                      : 'bg-surface-container-low hover:bg-surface-container'
                  }`}
                >
                  <div className="w-full flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-primary-fixed/60 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[24px]">agriculture</span>
                    </div>
                    <div className="w-5 h-5 rounded-full bg-surface-container-highest flex items-center justify-center">
                      {role === 'farmer' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-on-surface">{t.roleFarmerTitle}</span>
                    <span className="text-sm text-primary font-semibold">{t.roleFarmerSub}</span>
                    <span className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                      {t.roleFarmerDesc}
                    </span>
                  </div>
                  <div className="mt-auto pt-1">
                    <span className="inline-block px-2 py-0.5 bg-surface-container-highest text-on-surface-variant rounded text-[11px] font-semibold">
                      {t.roleFarmerTag}
                    </span>
                  </div>
                </button>

                {/* Card B: Veterinary Doctor */}
                <button
                  type="button"
                  onClick={() => setRole('veterinarian')}
                  className={`text-left p-4 rounded-xl transition-all duration-200 flex flex-col justify-between gap-4 relative overflow-hidden cursor-pointer ${
                    role === 'veterinarian'
                      ? 'bg-surface-container-high shadow-md ring-1 ring-primary/25'
                      : 'bg-surface-container-low hover:bg-surface-container'
                  }`}
                >
                  <div className="w-full flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary">
                      <span className="material-symbols-outlined text-[24px]">stethoscope</span>
                    </div>
                    <div className="w-5 h-5 rounded-full bg-surface-container-highest flex items-center justify-center">
                      {role === 'veterinarian' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-on-surface">{t.roleVetTitle}</span>
                    <span className="text-sm text-secondary font-semibold">{t.roleVetSub}</span>
                    <span className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                      {t.roleVetDesc}
                    </span>
                  </div>
                  <div className="mt-auto pt-1">
                    <span className="inline-block px-2 py-0.5 bg-error-container text-on-error-container rounded text-[11px] font-semibold">
                      {t.roleVetTag}
                    </span>
                  </div>
                </button>

                {/* Card C: Extension Officer */}
                <button
                  type="button"
                  onClick={() => setRole('extension_officer')}
                  className={`text-left p-4 rounded-xl transition-all duration-200 flex flex-col justify-between gap-4 relative overflow-hidden cursor-pointer ${
                    role === 'extension_officer'
                      ? 'bg-surface-container-high shadow-md ring-1 ring-primary/25'
                      : 'bg-surface-container-low hover:bg-surface-container'
                  }`}
                >
                  <div className="w-full flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[24px]">nature_people</span>
                    </div>
                    <div className="w-5 h-5 rounded-full bg-surface-container-highest flex items-center justify-center">
                      {role === 'extension_officer' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-on-surface">{t.roleOfficerTitle}</span>
                    <span className="text-sm text-primary font-semibold">{t.roleOfficerSub}</span>
                    <span className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                      {t.roleOfficerDesc}
                    </span>
                  </div>
                  <div className="mt-auto pt-1">
                    <span className="inline-block px-2 py-0.5 bg-surface-container-highest text-on-surface-variant rounded text-[11px] font-semibold">
                      {t.roleOfficerTag}
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Dynamic Form Body */}
            <form className="flex flex-col gap-6" onSubmit={handleFormSubmit}>
              {formError && (
                <div
                  role="alert"
                  className="bg-error-container text-on-error-container px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px] shrink-0">error</span>
                  <span>{formError}</span>
                </div>
              )}

              {/* Basic Profile Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-on-surface" htmlFor="fullName">
                    {t.fullNameLabel} <span className="text-secondary">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[20px]">
                      person
                    </span>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.fullNamePlaceholder}
                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-surface-container-lowest text-on-surface text-base focus:bg-surface-container-low transition-colors outline-none shadow-sm border border-outline-variant/40 focus:border-primary"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-on-surface" htmlFor="mobileNumber">
                    {t.mobileLabel} <span className="text-secondary">*</span>
                  </label>
                  <div className="flex items-center rounded-lg bg-surface-container-lowest shadow-sm overflow-hidden border border-outline-variant/40 focus-within:border-primary">
                    <span className="bg-surface-container-high px-3 py-3 text-on-surface text-sm font-bold select-none tabular-nums">
                      +880
                    </span>
                    <input
                      id="mobileNumber"
                      type="tel"
                      required
                      maxLength={10}
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="17XXXXXXXX"
                      className="w-full px-3 py-3 text-on-surface text-sm font-medium tabular-nums focus:bg-surface-container-low transition-colors outline-none"
                    />
                  </div>
                  <span className="text-xs text-on-surface-variant">{t.otpChallengeHint}</span>
                </div>
              </div>

              {/* Regional Dropdowns: District & Upazila */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-on-surface" htmlFor="districtSelect">
                    {t.districtLabel} <span className="text-secondary">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[20px]">
                      map
                    </span>
                    <select
                      id="districtSelect"
                      required
                      value={district}
                      onChange={(e) => handleDistrictChange(e.target.value)}
                      className="w-full pl-10 pr-10 py-3 rounded-lg bg-surface-container-lowest text-on-surface text-base focus:bg-surface-container-low transition-colors outline-none shadow-sm appearance-none border border-outline-variant/40 focus:border-primary"
                    >
                      <option value="" disabled>
                        {t.districtPlaceholder}
                      </option>
                      {DISTRICTS.map((d) => (
                        <option key={d.value} value={d.value}>
                          {d.labelEn} ({d.labelBn})
                        </option>
                      ))}
                    </select>
                    <span className="material-symbols-outlined absolute right-3 text-on-surface-variant pointer-events-none text-[20px]">
                      expand_more
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-on-surface" htmlFor="upazilaSelect">
                    {t.upazilaLabel} <span className="text-secondary">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[20px]">
                      location_on
                    </span>
                    <select
                      id="upazilaSelect"
                      required
                      disabled={!district}
                      value={upazila}
                      onChange={(e) => setUpazila(e.target.value)}
                      className="w-full pl-10 pr-10 py-3 rounded-lg bg-surface-container-lowest text-on-surface text-base focus:bg-surface-container-low transition-colors outline-none shadow-sm appearance-none border border-outline-variant/40 focus:border-primary disabled:opacity-60"
                    >
                      <option value="" disabled>
                        {district ? t.upazilaPlaceholder : t.upazilaSelectDistrictFirst}
                      </option>
                      {upazilaList.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                    <span className="material-symbols-outlined absolute right-3 text-on-surface-variant pointer-events-none text-[20px]">
                      expand_more
                    </span>
                  </div>
                </div>
              </div>

              {/* CONDITIONAL SECTION: Veterinary Doctor Details */}
              {role === 'veterinarian' && (
                <div className="flex flex-col gap-4 p-4 rounded-xl bg-surface-container-low transition-all">
                  <div className="flex items-center gap-1.5 text-secondary">
                    <span className="material-symbols-outlined text-[20px]">verified</span>
                    <span className="text-xs font-bold tracking-wider uppercase">
                      {t.vetSectionTitle}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-bold text-on-surface" htmlFor="bvcNumber">
                        {t.bvcLabel} <span className="text-secondary">*</span>
                      </label>
                      <input
                        id="bvcNumber"
                        type="text"
                        required
                        value={bvcNumber}
                        onChange={(e) => setBvcNumber(e.target.value)}
                        placeholder="e.g. BVC-VET-2021-9982"
                        className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest text-on-surface text-base outline-none shadow-sm border border-outline-variant/40 focus:border-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        className="text-sm font-bold text-on-surface"
                        htmlFor="consultationFee"
                      >
                        {t.feeLabel}
                      </label>
                      <div className="relative flex items-center">
                        <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[20px]">
                          payments
                        </span>
                        <input
                          id="consultationFee"
                          type="number"
                          min={0}
                          value={consultationFee}
                          onChange={(e) => setConsultationFee(e.target.value)}
                          placeholder="e.g. 300"
                          className="w-full pl-10 pr-4 py-3 rounded-lg bg-surface-container-lowest text-on-surface text-sm font-medium tabular-nums outline-none shadow-sm border border-outline-variant/40 focus:border-primary"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-sm font-bold text-on-surface">
                        {t.certUploadLabel} <span className="text-secondary">*</span>
                      </span>
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => fileInputRef.current?.click()}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            fileInputRef.current?.click();
                          }
                        }}
                        className="p-4 bg-surface-container-lowest rounded-lg shadow-sm flex flex-col items-center justify-center text-center gap-1 cursor-pointer hover:bg-surface-container transition-colors border border-dashed border-outline-variant"
                      >
                        <span className="material-symbols-outlined text-primary text-[28px]">
                          {certificateName ? 'description' : 'cloud_upload'}
                        </span>
                        {certificateName ? (
                          <>
                            <span className="text-xs font-semibold text-primary truncate max-w-full">
                              {certificateName}
                            </span>
                            <span className="text-[11px] text-on-surface-variant tabular-nums">
                              {certificateSize} · Click to replace
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="text-sm text-on-surface font-semibold">
                              {t.certUploadHint}
                            </span>
                            <span className="text-xs text-on-surface-variant">{t.certFormats}</span>
                          </>
                        )}
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".jpg,.jpeg,.png,.pdf"
                          className="hidden"
                          onChange={handleFileChange}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="text-sm font-bold text-on-surface">{t.teleSlotLabel}</span>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="p-2.5 bg-surface-container-lowest rounded-lg flex items-center gap-2 cursor-pointer border border-outline-variant/40">
                          <input
                            type="radio"
                            name="teleSlot"
                            checked={teleSlot === '10:00 - 13:00'}
                            onChange={() => setTeleSlot('10:00 - 13:00')}
                            className="accent-primary"
                          />
                          <span className="text-sm text-on-surface tabular-nums">
                            10:00 - 13:00
                          </span>
                        </label>
                        <label className="p-2.5 bg-surface-container-lowest rounded-lg flex items-center gap-2 cursor-pointer border border-outline-variant/40">
                          <input
                            type="radio"
                            name="teleSlot"
                            checked={teleSlot === '18:00 - 21:00'}
                            onChange={() => setTeleSlot('18:00 - 21:00')}
                            className="accent-primary"
                          />
                          <span className="text-sm text-on-surface tabular-nums">
                            18:00 - 21:00
                          </span>
                        </label>
                      </div>
                      <span className="text-xs text-on-surface-variant leading-relaxed">
                        {t.teleSlotNote}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* CONDITIONAL SECTION: Extension Officer DAE Details */}
              {role === 'extension_officer' && (
                <div className="flex flex-col gap-4 p-4 rounded-xl bg-surface-container-low transition-all">
                  <div className="flex items-center gap-1.5 text-primary">
                    <span className="material-symbols-outlined text-[20px]">badge</span>
                    <span className="text-xs font-bold tracking-wider uppercase">
                      {t.daeSectionTitle}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-bold text-on-surface" htmlFor="daeGovId">
                        {t.daeIdLabel} <span className="text-secondary">*</span>
                      </label>
                      <input
                        id="daeGovId"
                        type="text"
                        required
                        value={daeGovId}
                        onChange={(e) => setDaeGovId(e.target.value)}
                        placeholder="e.g. DAE-BD-7489"
                        className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest text-on-surface text-base outline-none shadow-sm border border-outline-variant/40 focus:border-primary"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-bold text-on-surface" htmlFor="assignedBlock">
                        {t.assignedBlockLabel}
                      </label>
                      <input
                        id="assignedBlock"
                        type="text"
                        value={assignedBlock}
                        onChange={(e) => setAssignedBlock(e.target.value)}
                        placeholder="e.g. Block-04, Char Ishwardi"
                        className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest text-on-surface text-base outline-none shadow-sm border border-outline-variant/40 focus:border-primary"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Password Pair */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-on-surface" htmlFor="password">
                    {t.passwordLabel} <span className="text-secondary">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[20px]">
                      lock
                    </span>
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t.passwordPlaceholder}
                      className="w-full pl-10 pr-10 py-3 rounded-lg bg-surface-container-lowest text-on-surface text-base focus:bg-surface-container-low transition-colors outline-none shadow-sm border border-outline-variant/40 focus:border-primary"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 text-on-surface-variant hover:text-on-surface cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-on-surface" htmlFor="confirmPassword">
                    {t.confirmPasswordLabel} <span className="text-secondary">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[20px]">
                      lock_reset
                    </span>
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder={t.confirmPasswordPlaceholder}
                      className="w-full pl-10 pr-10 py-3 rounded-lg bg-surface-container-lowest text-on-surface text-base focus:bg-surface-container-low transition-colors outline-none shadow-sm border border-outline-variant/40 focus:border-primary"
                    />
                    <button
                      type="button"
                      aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                      onClick={() => setShowConfirmPassword((v) => !v)}
                      className="absolute right-3 text-on-surface-variant hover:text-on-surface cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {showConfirmPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Biosecurity & Terms Checkbox */}
              <div className="bg-surface-container-low p-4 rounded-lg flex items-start gap-3">
                <input
                  id="termsAgree"
                  type="checkbox"
                  checked={termsAgreed}
                  onChange={(e) => setTermsAgreed(e.target.checked)}
                  className="w-4 h-4 mt-1 rounded accent-primary cursor-pointer shrink-0"
                />
                <label
                  htmlFor="termsAgree"
                  className="text-sm text-on-surface leading-relaxed cursor-pointer select-none"
                >
                  {t.termsTextBefore}
                  <span className="font-semibold text-primary">{t.termsTextHighlight}</span>
                  {t.termsTextAfter}
                </label>
              </div>

              {/* Submit CTA */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>{t.completeRegCta}</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </button>

                <div className="flex items-center gap-1.5 text-on-surface-variant text-sm">
                  <span>{t.alreadyRegistered}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('login')}
                    className="text-primary font-bold hover:underline cursor-pointer whitespace-nowrap"
                  >
                    {t.signInLink}
                  </button>
                </div>
              </div>
            </form>
          </>
        ) : (
          /* Step 2: OTP Verification */
          <form className="flex flex-col gap-6" onSubmit={handleVerifyOtp}>
            <div className="bg-surface-container-low p-5 rounded-xl flex flex-col gap-2">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-sm font-bold text-primary">
                  {language === 'bn'
                    ? 'মোবাইল ওটিপি যাচাইকরণ'
                    : 'Mobile SMS OTP Verification'}
                </span>
                <span className="text-xs font-mono tabular-nums text-on-surface-variant">
                  +880 {mobileNumber}
                </span>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {language === 'bn'
                  ? `আপনার +880 ${mobileNumber} নম্বরে একটি ৬-অঙ্কের ওটিপি পাঠানো হয়েছে। নিচে কোডটি লিখুন।`
                  : `Enter the 6-digit verification code dispatched to +880 ${mobileNumber} to activate your ${role.replace('_', ' ')} profile.`}
              </p>
            </div>

            {otpError && (
              <div
                role="alert"
                className="bg-error-container text-on-error-container px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">error</span>
                <span>{otpError}</span>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-on-surface" htmlFor="otpCode">
                {language === 'bn' ? '৬-অঙ্কের ওটিপি কোড' : '6-Digit Verification Code'}
              </label>
              <input
                id="otpCode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="• • • • • •"
                className="w-full sm:max-w-xs px-4 py-3 rounded-lg bg-surface-container-lowest text-on-surface font-mono text-xl tracking-[0.35em] text-center tabular-nums outline-none shadow-sm border border-outline-variant/50 focus:border-primary"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="px-4 py-2.5 rounded-lg bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
                >
                  {language === 'bn' ? 'তথ্য সংশোধন' : 'Edit Details'}
                </button>
                <button
                  type="button"
                  disabled={resendSeconds > 0}
                  onClick={handleResendOtp}
                  className="text-sm font-semibold text-primary hover:underline disabled:text-on-surface-variant disabled:no-underline cursor-pointer disabled:cursor-default tabular-nums"
                >
                  {resendSeconds > 0
                    ? language === 'bn'
                      ? `পুনরায় পাঠান (${resendSeconds}s)`
                      : `Resend OTP (${resendSeconds}s)`
                    : language === 'bn'
                      ? 'নতুন ওটিপি পাঠান'
                      : 'Resend OTP'}
                </button>
              </div>

              <button
                type="submit"
                className="px-7 py-3 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-sm font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">verified</span>
                <span>
                  {language === 'bn' ? 'যাচাই ও সক্রিয় করুন' : 'Verify & Activate Account'}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
