"use client";
import { useState } from 'react';

export function SignInView({ language, registeredUsers, onSignInSuccess, onNavigate }) {
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    const cleaned = mobileNumber.replace(/\D/g, '');
    const found = registeredUsers.find(
      (u) => u.mobileNumber === cleaned && (!u.password || u.password === password)
    );
    if (!found) {
      setError(
        language === 'bn'
          ? 'মোবাইল নম্বর বা পাসওয়ার্ড সঠিক নয়। নিচের ডেমো অ্যাকাউন্ট অথবা নিবন্ধিত তথ্য ব্যবহার করুন।'
          : 'Invalid +880 mobile number or password. Use a registered account or select a quick demo profile below.'
      );
      return;
    }
    onSignInSuccess(found);
  };

  return (
    <div className="lg:col-span-8 flex flex-col gap-6">
      <div className="bg-surface-container-lowest p-6 sm:p-12 rounded-xl shadow-sm flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl text-on-surface font-bold tracking-tight">
              {language === 'bn' ? 'NatureCare পোর্টালে লগইন করুন' : 'Sign In to NatureCare'}
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              {language === 'bn'
                ? 'আপনার নিবন্ধিত +৮৮০ মোবাইল নম্বর এবং পাসওয়ার্ড দিয়ে প্রবেশ করুন'
                : 'Authenticate with your registered +880 mobile number and password.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('register')}
            className="text-sm font-bold text-primary hover:underline self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            {language === 'bn' ? 'নতুন অ্যাকাউন্ট খুলুন' : 'Create New Account →'}
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="bg-error-container text-on-error-container px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">error</span>
            <span>{error}</span>
          </div>
        )}

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-bold text-on-surface" htmlFor="loginMobile">
              {language === 'bn' ? 'মোবাইল নম্বর' : 'Mobile Number'}
            </label>
            <div className="flex items-center rounded-lg bg-surface-container-lowest shadow-sm overflow-hidden border border-outline-variant/40 focus-within:border-primary">
              <span className="bg-surface-container-high px-3 py-3 text-on-surface text-sm font-bold tabular-nums">
                +880
              </span>
              <input
                id="loginMobile"
                type="tel"
                required
                maxLength={10}
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="1711223344"
                className="w-full px-3 py-3 text-on-surface text-sm font-medium tabular-nums outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-bold text-on-surface" htmlFor="loginPassword">
              {language === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[20px]">
                lock
              </span>
              <input
                id="loginPassword"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-lg bg-surface-container-lowest text-on-surface text-base outline-none shadow-sm border border-outline-variant/40 focus:border-primary"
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

          <button
            type="submit"
            className="w-full sm:w-auto self-start px-8 py-3 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-sm font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>{language === 'bn' ? 'নিরাপদ প্রবেশ (লগইন)' : 'Authenticate & Continue'}</span>
            <span className="material-symbols-outlined text-[18px]">login</span>
          </button>
        </form>

        {/* Quick Demo Sign-In Directory */}
        <div className="pt-4 border-t border-outline-variant/40 flex flex-col gap-3">
          <span className="text-xs font-bold text-on-surface-variant tracking-wider uppercase">
            {language === 'bn'
              ? 'দ্রুত পরীক্ষার জন্য নিবন্ধিত অ্যাকাউন্ট (এক ক্লিকে লগইন)'
              : 'Registered Registry Profiles (One-Click Demo Sign In)'}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {registeredUsers.slice(0, 3).map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => onSignInSuccess(u)}
                className="text-left p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors flex flex-col gap-1 cursor-pointer"
              >
                <span className="text-sm font-bold text-on-surface truncate">{u.fullName}</span>
                <span className="text-xs text-primary font-semibold capitalize">
                  {u.role.replace('_', ' ')}
                </span>
                <span className="text-[11px] font-mono text-on-surface-variant tabular-nums">
                  +880 {u.mobileNumber}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
