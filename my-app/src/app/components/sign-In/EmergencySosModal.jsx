"use client";
import {useState} from 'react';
import {AlertTriangle, CheckCircle2, PhoneCall, ShieldAlert, X} from 'lucide-react';

export function EmergencySosModal({
  open,
  language,
  onClose,
  onDispatchRequest,
}) {
  const [phone, setPhone] = useState('01712 480 920');
  const [district, setDistrict] = useState('Bogra / Rajshahi Division');
  const [issueType, setIssueType] = useState('Acute Livestock Symptom / Fever');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const isBn = language === 'bn';

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    onDispatchRequest(district, issueType);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sos-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-secondary text-on-secondary flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
              <ShieldAlert size={20} aria-hidden="true" />
            </div>
            <div>
              <h4 id="sos-modal-title" className="font-display text-lg font-bold">
                {isBn
                  ? 'জাতীয় ২৪/৭ এগ্রো-ভেট জরুরি হেল্পলাইন (১৬১২৩)'
                  : 'National 24/7 Agro-Vet Emergency (16123)'}
              </h4>
              <p className="text-xs text-secondary-fixed">
                {isBn
                  ? 'তাৎক্ষণিক ভেটেরিনারি ট্রায়াজ ও রোগ নিয়ন্ত্রণ সহায়তা'
                  : 'Rapid veterinary triage & outbreak containment dispatch'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-lg hover:bg-white/15 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {submitted ? (
            <div className="p-4 rounded-lg bg-primary-fixed/40 text-on-primary-fixed space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm">
                <CheckCircle2 size={18} className="text-primary" />
                <span>
                  {isBn
                    ? 'জরুরি কলব্যাক টিকিট নিবন্ধিত হয়েছে'
                    : 'Emergency Callback Ticket Logged'}
                </span>
              </div>
              <p className="text-xs leading-relaxed">
                {isBn
                  ? `ডিএলএস / ডিএই দ্রুত সাড়াদান দল (${district}) আগামী ১০ মিনিটের মধ্যে ${phone} নম্বরে যোগাযোগ করবে।`
                  : `DLS / DAE rapid response unit (${district}) will contact ${phone} within 10 minutes.`}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="p-3 rounded-lg bg-secondary-fixed/25 text-on-secondary-fixed-variant flex items-start gap-2 text-xs">
                <AlertTriangle size={16} className="text-secondary shrink-0 mt-0.5" />
                <span>
                  {isBn
                    ? 'গবাদিপশুর তীব্র জ্বর, শ্বাসকষ্ট বা ফসলে দ্রুত ছড়ানো রোগের জন্য সরাসরি ১৬১২৩ নম্বরে কল করুন অথবা নিচে দ্রুত কলব্যাক অনুরোধ পাঠান।'
                    : 'For acute livestock distress or rapid crop blight spread, dial 16123 directly or request an immediate vet callback below.'}
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1">
                  {isBn ? 'কলব্যাক মোবাইল নম্বর (+880)' : 'Callback Mobile Number (+880)'}
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full rounded-lg bg-surface-container-low px-3 py-2 text-sm text-on-surface focus:bg-surface-container-lowest focus:outline-2 focus:outline-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-on-surface mb-1">
                    {isBn ? 'জেলা / অঞ্চল' : 'District / Division'}
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full rounded-lg bg-surface-container-low px-3 py-2 text-sm text-on-surface focus:bg-surface-container-lowest focus:outline-2 focus:outline-primary"
                  >
                    <option value="Bogra / Rajshahi Division">Bogra / Rajshahi</option>
                    <option value="Savar / Dhaka Division">Savar / Dhaka</option>
                    <option value="Gazipur / Mymensingh">Gazipur / Mymensingh</option>
                    <option value="Sirajganj / Pabna Belt">Sirajganj / Pabna</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface mb-1">
                    {isBn ? 'জরুরি ধরন' : 'Incident Category'}
                  </label>
                  <select
                    value={issueType}
                    onChange={(e) => setIssueType(e.target.value)}
                    className="w-full rounded-lg bg-surface-container-low px-3 py-2 text-sm text-on-surface focus:bg-surface-container-lowest focus:outline-2 focus:outline-primary"
                  >
                    <option value="Acute Livestock Symptom / Fever">Livestock Acute Distress</option>
                    <option value="Poultry Flock Mortality Alert">Poultry Mortality Alert</option>
                    <option value="Rapid Crop Blight / Pest Outbreak">Crop Blight Outbreak</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href="tel:16123"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary hover:underline"
                >
                  <PhoneCall size={15} />
                  <span>{isBn ? 'সরাসরি ১৬১২৩ ডায়াল করুন' : 'Dial 16123 Directly'}</span>
                </a>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-surface-container hover:bg-surface-container-high text-on-surface"
                  >
                    {isBn ? 'বাতিল' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg text-xs font-bold bg-secondary text-on-secondary hover:opacity-95 shadow-sm"
                  >
                    {isBn ? 'কলব্যাক অনুরোধ পাঠান' : 'Request Vet Callback'}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
