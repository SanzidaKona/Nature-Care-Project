"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  FileBadge2,
  Laptop2,
  LogOut,
  Mic,
  MicOff,
  PhoneOff,
  Plus,
  QrCode,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  Video,
  VideoOff,
} from "lucide-react";
import {
  DIAGNOSTIC_SAMPLES,
  VET_SPECIALISTS,
} from "../../data/signin/mockClinicalData.js";
import { BrandMark } from "./BrandMark.jsx";
import { QrCodeSvg } from "./QrCodeSvg.jsx";

function formatNowStamp() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const hh = String(now.getHours()).padStart(2, "0");
  const min = String(now.getMinutes()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

export function PortalWorkspace({
  language,
  user,
  prescriptions,
  onAddPrescription,
  onOpenSessionModal,
  onSignOut,
  onShowToast,
}) {
  const isBn = language === "bn";
  const [activeTab, setActiveTab] = useState("overview");

  const [selectedSample, setSelectedSample] = useState(DIAGNOSTIC_SAMPLES[0]);
  const [customImageUrl, setCustomImageUrl] = useState(null);
  const [customSymptoms, setCustomSymptoms] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(true);

  const [specialtyFilter, setSpecialtyFilter] = useState("All");
  const [activeCallVet, setActiveCallVet] = useState(null);
  const [micMuted, setMicMuted] = useState(false);
  const [camOff, setCamOff] = useState(false);
  const [triageNotes, setTriageNotes] = useState("");

  const [rxSearch, setRxSearch] = useState("");
  const [rxCategoryFilter, setRxCategoryFilter] = useState("All");
  const [selectedRx, setSelectedRx] = useState(prescriptions?.[0] || null);
  const [showNewRxForm, setShowNewRxForm] = useState(false);
  const [newRxPlot, setNewRxPlot] = useState("");
  const [newRxDiagnosis, setNewRxDiagnosis] = useState("");
  const [newRxMed, setNewRxMed] = useState("");
  const [newRxDosage, setNewRxDosage] = useState("");

  useEffect(() => {
    if (!selectedRx && prescriptions?.length > 0) {
      setSelectedRx(prescriptions[0]);
    }
  }, [prescriptions, selectedRx]);

  const roleBadgeLabel = useMemo(() => {
    if (user.role === "farmer") return isBn ? "কৃষক / খামারি" : "Farmer / Grower";
    if (user.role === "vet") return isBn ? "ভেটেরিনারি সার্জন" : "Vet Specialist";
    return isBn ? "কৃষি কর্মকর্তা (DAE)" : "Agro-Officer (DAE)";
  }, [user.role, isBn]);

  const filteredVets = useMemo(() => {
    if (specialtyFilter === "All") return VET_SPECIALISTS;
    return VET_SPECIALISTS.filter((v) => v.specialty === specialtyFilter);
  }, [specialtyFilter]);

  const filteredPrescriptions = useMemo(() => {
    return (prescriptions || []).filter((rx) => {
      const matchesCat = rxCategoryFilter === "All" || rx.category === rxCategoryFilter;
      const q = rxSearch.trim().toLowerCase();
      if (!q) return matchesCat;
      return (
        matchesCat &&
        (rx.id.toLowerCase().includes(q) ||
          rx.patientOrPlot.toLowerCase().includes(q) ||
          rx.diagnosis.toLowerCase().includes(q) ||
          rx.medication.toLowerCase().includes(q))
      );
    });
  }, [prescriptions, rxCategoryFilter, rxSearch]);

  const openTriageWithVet = (vet) => {
    setActiveCallVet(vet);
    setActiveTab("triage");
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCustomImageUrl(reader.result);
        setScanComplete(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRunScan = () => {
    setIsScanning(true);
    setScanComplete(false);
    window.setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
      onShowToast(
        isBn ? "রোগ শনাক্তকরণ সম্পন্ন" : "Clinical Scan Completed",
        isBn
          ? `${selectedSample.diagnosisBn} (${selectedSample.confidence}% নিশ্চয়তা)`
          : `${selectedSample.diagnosis} (${selectedSample.confidence}% confidence)`
      );
    }, 500);
  };

  const handleIssueRxFromScan = () => {
    const idNum = Math.floor(8850 + Math.random() * 140);
    const created = {
      id: `NC-RX-${idNum}`,
      qrHash: `BTRC-DLS-${idNum}-5F2A`,
      issuedAt: formatNowStamp(),
      patientOrPlot: selectedSample.location,
      patientOrPlotBn: selectedSample.locationBn,
      category: selectedSample.category === "crop" ? "Crop" : "Livestock",
      diagnosis: selectedSample.diagnosis,
      diagnosisBn: selectedSample.diagnosisBn,
      medication: selectedSample.recommendedRx.medication,
      dosage: selectedSample.recommendedRx.dosage,
      issuedBy: user.role === "vet" ? user.name : "Dr. Farhana Yasmin",
      regCode: user.role === "vet" ? user.registrationCode : "DLS-REG-4920",
      status: "Verified",
    };
    onAddPrescription(created);
    setSelectedRx(created);
    setActiveTab("prescriptions");
    onShowToast(
      isBn ? "সনদপ্রাপ্ত প্রেসক্রিপশন তৈরি হয়েছে" : "Certified Prescription Issued",
      isBn ? `কিউআর কোড ${created.id} নিবন্ধিত হয়েছে।` : `Prescription ${created.id} added.`
    );
  };

  const handleCreateCustomRx = (e) => {
    e.preventDefault();
    if (!newRxPlot.trim() || !newRxDiagnosis.trim() || !newRxMed.trim()) return;
    const idNum = Math.floor(8900 + Math.random() * 99);
    const created = {
      id: `NC-RX-${idNum}`,
      qrHash: `BTRC-DLS-${idNum}-8C4E`,
      issuedAt: formatNowStamp(),
      patientOrPlot: newRxPlot.trim(),
      patientOrPlotBn: newRxPlot.trim(),
      category: rxCategoryFilter === "Crop" ? "Crop" : "Livestock",
      diagnosis: newRxDiagnosis.trim(),
      diagnosisBn: newRxDiagnosis.trim(),
      medication: newRxMed.trim(),
      dosage: newRxDosage.trim() || (isBn ? "নির্ধারিত মাত্রা অনুযায়ী" : "As directed"),
      issuedBy: user.name,
      regCode: user.registrationCode,
      status: "Verified",
    };
    onAddPrescription(created);
    setSelectedRx(created);
    setShowNewRxForm(false);
    setNewRxPlot("");
    setNewRxDiagnosis("");
    setNewRxMed("");
    setNewRxDosage("");
    onShowToast(
      isBn ? "নতুন প্রেসক্রিপশন সংরক্ষিত" : "Prescription Signed & Saved",
      `${created.id} · ${created.qrHash}`
    );
  };

  const navItems = [
    { id: "overview", label: "Clinical Overview", labelBn: "ক্লিনিক্যাল ওভারভিউ", icon: Activity },
    { id: "scanner", label: "Disease Scan", labelBn: "রোগ স্ক্যান", icon: BrainCircuit },
    { id: "triage", label: "Live Vet Triage", labelBn: "লাইভ ভেট ট্রায়াজ", icon: Video },
    {
      id: "prescriptions",
      label: "Digital Prescriptions",
      labelBn: "ডিজিটাল প্রেসক্রিপশন",
      icon: FileBadge2,
    },
  ];

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col lg:flex-row">
      <aside className="lg:w-64 bg-surface-container-lowest border-b lg:border-b-0 lg:border-r border-outline-variant/40 flex flex-col justify-between shrink-0">
        <div>
          <div className="h-16 px-5 flex items-center justify-between border-b border-outline-variant/30">
            <BrandMark size="sm" />
            <span className="text-[11px] font-mono font-semibold text-primary bg-primary-fixed/50 px-2 py-0.5 rounded">
              DLS·DAE
            </span>
          </div>

          <div className="p-3">
            <div className="p-3 rounded-lg bg-surface-container-low mb-3">
              <p className="text-xs font-bold text-on-surface truncate">
                {isBn ? user.nameBn : user.name}
              </p>
              <p className="text-[11px] text-on-surface-variant mt-0.5 truncate">
                {roleBadgeLabel} · <span className="font-mono">{user.registrationCode}</span>
              </p>
              <p className="text-[11px] text-primary font-medium mt-1 truncate">
                {isBn ? user.districtBn : user.district}
              </p>
            </div>

            <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? "bg-primary text-on-primary shadow-xs"
                        : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                    }`}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{isBn ? item.labelBn : item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="p-3 border-t border-outline-variant/30 flex lg:flex-col gap-2">
          <button
            type="button"
            onClick={onOpenSessionModal}
            className="flex-1 lg:w-full flex items-center justify-center lg:justify-start gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-surface-container-low hover:bg-surface-container text-on-surface transition-colors"
          >
            <Laptop2 size={15} className="text-primary" />
            <span>{isBn ? "সেশন ও ডিভাইস" : "Session Guard"}</span>
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="flex-1 lg:w-full flex items-center justify-center lg:justify-start gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-error-container/70 text-error hover:bg-error hover:text-on-error transition-colors"
          >
            <LogOut size={15} />
            <span>{isBn ? "সাইন আউট" : "Sign Out"}</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto space-y-6">
        {activeTab === "overview" && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-bold text-on-surface">
                  {isBn
                    ? `স্বাগতম, ${user.nameBn}`
                    : `Welcome to NatureCare Clinical Portal, ${user.name}`}
                </h1>
                <p className="text-sm text-on-surface-variant mt-1">
                  {isBn
                    ? "উদ্ভিদ রোগ নির্ণয়, লাইভ ভেটেরিনারি ট্রায়াজ এবং ডিজিটাল প্রেসক্রিপশন যাচাইকরণ।"
                    : "Crop pathogen screening, live veterinary triage, and QR-verified dosage plans."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("scanner")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary text-xs font-bold hover:bg-primary-container shadow-sm transition-colors whitespace-nowrap shrink-0"
              >
                <BrainCircuit size={16} />
                <span>{isBn ? "নতুন রোগ স্ক্যান শুরু করুন" : "Start New Disease Scan"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/40">
                <p className="text-xs font-medium text-on-surface-variant">
                  {isBn ? "সক্রিয় পর্যবেক্ষণ প্লট" : "Monitored Plots & Herds"}
                </p>
                <p className="font-display text-2xl font-bold text-on-surface tabular-nums mt-1">
                  18
                </p>
                <p className="text-xs text-primary font-medium mt-1">
                  {isBn ? "বগুড়া ও সিরাজগঞ্জ" : "Bogra & Sirajganj"}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/40">
                <p className="text-xs font-medium text-on-surface-variant">
                  {isBn ? "সনদপ্রাপ্ত প্রেসক্রিপশন" : "Certified Prescriptions"}
                </p>
                <p className="font-display text-2xl font-bold text-on-surface tabular-nums mt-1">
                  {prescriptions.length}
                </p>
                <p className="text-xs text-on-surface-variant mt-1">
                  {isBn ? "কিউআর স্বাক্ষরিত" : "QR Signed"}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/40">
                <p className="text-xs font-medium text-on-surface-variant">
                  {isBn ? "অনলাইন ভেট বিশেষজ্ঞ" : "On-Duty Vet Specialists"}
                </p>
                <p className="font-display text-2xl font-bold text-on-surface tabular-nums mt-1">
                  {VET_SPECIALISTS.filter((v) => v.availableNow).length} / {VET_SPECIALISTS.length}
                </p>
                <p className="text-xs text-primary font-medium mt-1">
                  {isBn ? "গড় অপেক্ষা ৪ মিনিট" : "Avg queue wait 4 min"}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/40">
                <p className="text-xs font-medium text-on-surface-variant">
                  {isBn ? "সেশন স্ট্যাটাস" : "Session Token Status"}
                </p>
                <p className="font-display text-2xl font-bold text-primary tabular-nums mt-1">
                  24h JWT
                </p>
                <p className="text-xs text-on-surface-variant mt-1">
                  {isBn ? "এনক্রিপ্টেড" : "256-bit Encrypted"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant/40 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-bold text-on-surface">
                    {isBn ? "সাম্প্রতিক মাঠ পর্যায়ের স্ক্যান" : "Recent Field Diagnostic Cases"}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("scanner")}
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    {isBn ? "স্ক্যানার খুলুন" : "Open Scanner"}
                  </button>
                </div>

                <div className="divide-y divide-outline-variant/30">
                  {DIAGNOSTIC_SAMPLES.map((sample) => (
                    <div
                      key={sample.id}
                      className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={sample.imageUrl}
                          alt={isBn ? sample.titleBn : sample.title}
                          className="w-16 h-12 rounded-lg object-cover bg-surface-container shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-on-surface truncate">
                            {isBn ? sample.titleBn : sample.title}
                          </p>
                          <p className="text-xs text-on-surface-variant truncate">
                            {isBn ? sample.locationBn : sample.location} ·{" "}
                            <span className="font-mono tabular-nums">{sample.confidence}%</span>
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSample(sample);
                          setCustomImageUrl(null);
                          setActiveTab("scanner");
                        }}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-surface-container text-primary hover:bg-surface-container-high transition-colors whitespace-nowrap shrink-0"
                      >
                        {isBn ? "বিশ্লেষণ দেখুন" : "Inspect Case"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant/40 rounded-xl p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="font-display text-base font-bold text-on-surface">
                      {isBn ? "লাইভ ভেট ট্রায়াজ কিউ" : "Live Vet Triage Queue"}
                    </h2>
                    <span className="text-xs font-semibold text-primary">4.9 / 5.0 ★</span>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-container-low">
                    {VET_SPECIALISTS[0].avatarUrl && (
                      <img
                        src={VET_SPECIALISTS[0].avatarUrl}
                        alt={isBn ? VET_SPECIALISTS[0].nameBn : VET_SPECIALISTS[0].name}
                        className="w-12 h-12 rounded-full object-cover bg-surface-container shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-on-surface truncate">
                        {isBn ? VET_SPECIALISTS[0].nameBn : VET_SPECIALISTS[0].name}
                      </p>
                      <p className="text-xs text-on-surface-variant truncate">
                        {isBn ? VET_SPECIALISTS[0].titleBn : VET_SPECIALISTS[0].title}
                      </p>
                      <p className="text-xs font-mono text-primary mt-0.5">
                        {VET_SPECIALISTS[0].regId} ·{" "}
                        {isBn ? VET_SPECIALISTS[0].nextSlotBn : VET_SPECIALISTS[0].nextSlot}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openTriageWithVet(VET_SPECIALISTS[0])}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <Video size={15} />
                    <span>{isBn ? "লাইভ কল শুরু করুন" : "Join Live Triage"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("prescriptions")}
                    className="py-2.5 px-4 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high transition-colors"
                  >
                    {isBn ? "প্রেসক্রিপশন" : "Verify Rx"}
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === "scanner" && (
          <div className="space-y-5">
            <div>
              <h1 className="font-display text-2xl font-bold text-on-surface">
                {isBn
                  ? "এআই তাৎক্ষণিক ফসল ও প্রাণী রোগ স্ক্যান"
                  : "AI Instant Crop & Animal Disease Scan"}
              </h1>
              <p className="text-sm text-on-surface-variant mt-0.5">
                {isBn
                  ? "মাঠের ছবি আপলোড করুন অথবা নমুনা নির্বাচন করে রোগ শনাক্ত করুন।"
                  : "Upload field imagery or select a clinical sample to generate a dosage protocol."}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant/40 rounded-xl p-5 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  {isBn ? "১. নমুনা বা ছবি নির্বাচন" : "1. Select Field Sample or Upload Photo"}
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  {DIAGNOSTIC_SAMPLES.map((sample) => {
                    const active = selectedSample.id === sample.id && !customImageUrl;
                    return (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => {
                          setSelectedSample(sample);
                          setCustomImageUrl(null);
                          setScanComplete(true);
                        }}
                        className={`p-2 rounded-lg text-left border transition-colors ${
                          active
                            ? "border-primary bg-primary-fixed/25"
                            : "border-outline-variant/40 bg-surface-container-low hover:bg-surface-container"
                        }`}
                      >
                        <img
                          src={sample.imageUrl}
                          alt={isBn ? sample.titleBn : sample.title}
                          className="w-full h-24 object-cover rounded-md mb-2"
                        />
                        <p className="text-xs font-bold text-on-surface line-clamp-1">
                          {isBn ? sample.titleBn : sample.title}
                        </p>
                        <p className="text-[11px] text-on-surface-variant line-clamp-1">
                          {isBn ? sample.speciesBn : sample.species}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <label className="flex items-center justify-center gap-2 p-3 rounded-lg border border-dashed border-outline hover:border-primary bg-surface-container-low cursor-pointer text-xs font-semibold text-primary transition-colors">
                  <Upload size={16} />
                  <span>{isBn ? "নতুন ছবি আপলোড করুন" : "Upload Field Photo"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="sr-only"
                  />
                </label>

                <div>
                  <label htmlFor="symptoms-input" className="block text-xs font-semibold text-on-surface mb-1">
                    {isBn ? "অতিরিক্ত উপসর্গের বিবরণ" : "Observed Symptoms"}
                  </label>
                  <textarea
                    id="symptoms-input"
                    rows={3}
                    value={customSymptoms}
                    onChange={(e) => setCustomSymptoms(e.target.value)}
                    placeholder={
                      isBn
                        ? "পাতার দাগ, গবাদিপশুর তাপমাত্রা ইত্যাদি লিখুন..."
                        : "Describe leaf lesions, fever onset, or herd behavior..."
                    }
                    className="w-full rounded-lg bg-surface-container-low p-3 text-xs text-on-surface focus:bg-surface-container-lowest focus:outline-2 focus:outline-primary"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleRunScan}
                  disabled={isScanning}
                  className="w-full py-2.5 px-4 rounded-lg bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles size={15} />
                  <span>
                    {isScanning
                      ? isBn
                        ? "স্ক্যান বিশ্লেষণ চলছে..."
                        : "Analyzing Specimen..."
                      : isBn
                      ? "ক্লিনিক্যাল স্ক্যান চালান"
                      : "Run Clinical Disease Scan"}
                  </span>
                </button>
              </div>

              <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant/40 rounded-xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                    {isBn ? "২. ক্লিনিক্যাল মূল্যায়ন রিপোর্ট" : "2. Clinical Assessment Output"}
                  </p>
                  <span className="text-xs font-mono tabular-nums font-semibold text-primary">
                    {isBn ? "নিশ্চয়তা:" : "Confidence:"} {selectedSample.confidence}%
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-3 rounded-lg bg-surface-container-low">
                  <img
                    src={customImageUrl ?? selectedSample.imageUrl}
                    alt={isBn ? selectedSample.titleBn : selectedSample.title}
                    className="sm:col-span-5 w-full h-40 object-cover rounded-lg bg-surface-container"
                  />
                  <div className="sm:col-span-7 space-y-1.5">
                    <p className="text-xs font-semibold text-secondary">
                      {selectedSample.category === "crop"
                        ? isBn
                          ? "উদ্ভিদ রোগতত্ত্ব স্ক্যান"
                          : "Botanical Pathology Screen"
                        : isBn
                        ? "প্রাণিসম্পদ ক্লিনিক্যাল স্ক্যান"
                        : "Livestock Clinical Screen"}
                    </p>
                    <h3 className="font-display text-lg font-bold text-on-surface">
                      {isBn ? selectedSample.diagnosisBn : selectedSample.diagnosis}
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {customSymptoms.trim()
                        ? customSymptoms
                        : isBn
                        ? selectedSample.symptomsBn
                        : selectedSample.symptoms}
                    </p>
                    <p className="text-xs font-mono text-on-surface-variant pt-1">
                      {isBn ? selectedSample.locationBn : selectedSample.location}
                    </p>
                  </div>
                </div>

                {scanComplete && !isScanning && (
                  <>
                    <div>
                      <h4 className="text-xs font-bold text-on-surface mb-2">
                        {isBn ? "প্রস্তাবিত পদক্ষেপ" : "Recommended Protocol"}
                      </h4>
                      <ul className="space-y-2">
                        {(isBn ? selectedSample.protocolBn : selectedSample.protocol).map(
                          (step, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs text-on-surface-variant leading-relaxed"
                            >
                              <CheckCircle2 size={15} className="text-primary shrink-0 mt-0.5" />
                              <span>{step}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    <div className="p-3.5 rounded-lg bg-primary-fixed/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold text-on-primary-fixed">
                          {selectedSample.recommendedRx.medication}
                        </p>
                        <p className="text-xs text-on-primary-fixed-variant">
                          {selectedSample.recommendedRx.dosage} ·{" "}
                          {selectedSample.recommendedRx.duration}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={handleIssueRxFromScan}
                          className="px-3.5 py-2 rounded-lg bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors whitespace-nowrap"
                        >
                          {isBn ? "ডিজিটাল প্রেসক্রিপশন নিন" : "Issue Certified Rx"}
                        </button>
                        <button
                          type="button"
                          onClick={() => openTriageWithVet(VET_SPECIALISTS[0])}
                          className="px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface text-xs font-semibold hover:bg-surface-container transition-colors whitespace-nowrap"
                        >
                          {isBn ? "ডাক্তার কল" : "Escalate to Vet"}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "triage" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="font-display text-2xl font-bold text-on-surface">
                  {isBn ? "লাইভ ভেটেরিনারি ট্রায়াজ নেটওয়ার্ক" : "Live Veterinary Triage Network"}
                </h1>
                <p className="text-sm text-on-surface-variant mt-0.5">
                  {isBn
                    ? "নিবন্ধিত বিশেষজ্ঞদের সাথে সরাসরি ভিডিও পরামর্শ।"
                    : "Direct clinical consultations with accredited specialists."}
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-surface-container rounded-lg self-start">
                {["All", "Livestock", "Crop & Botany", "Poultry & Dairy"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSpecialtyFilter(cat)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                      specialtyFilter === cat
                        ? "bg-surface-container-lowest text-primary shadow-xs"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {activeCallVet && (
              <div className="rounded-xl bg-inverse-surface text-inverse-on-surface overflow-hidden shadow-lg">
                <div className="p-4 sm:p-5 flex flex-col lg:flex-row gap-5">
                  <div className="flex-1 bg-black/30 rounded-xl p-5 flex flex-col justify-between min-h-[240px]">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <ShieldCheck size={17} className="text-primary-fixed" />
                        <span className="text-xs font-semibold">
                          {isBn ? "ট্রায়াজ চ্যানেল সক্রিয়" : "Triage Room Active"}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-primary-fixed">
                        {activeCallVet.regId}
                      </span>
                    </div>

                    <div className="flex flex-col items-center justify-center py-5 text-center">
                      {activeCallVet.avatarUrl && (
                        <img
                          src={activeCallVet.avatarUrl}
                          alt={isBn ? activeCallVet.nameBn : activeCallVet.name}
                          className="w-20 h-20 rounded-full object-cover border-2 border-primary-fixed mb-3"
                        />
                      )}
                      <p className="font-display text-lg font-bold text-white">
                        {isBn ? activeCallVet.nameBn : activeCallVet.name}
                      </p>
                      <p className="text-xs text-inverse-on-surface/75">
                        {isBn ? activeCallVet.titleBn : activeCallVet.title}
                      </p>
                    </div>

                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setMicMuted((m) => !m)}
                        className={`p-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${
                          micMuted ? "bg-error text-white" : "bg-white/15 text-white"
                        }`}
                      >
                        {micMuted ? <MicOff size={16} /> : <Mic size={16} />}
                        <span>{micMuted ? "Unmute" : "Mic On"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCamOff((c) => !c)}
                        className={`p-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${
                          camOff ? "bg-error text-white" : "bg-white/15 text-white"
                        }`}
                      >
                        {camOff ? <VideoOff size={16} /> : <Video size={16} />}
                        <span>{camOff ? "Camera Off" : "Camera On"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCallVet(null);
                          onShowToast(
                            isBn ? "ট্রায়াজ কল সমাপ্ত" : "Triage Session Ended",
                            isBn ? "ক্লিনিক্যাল লগ সংরক্ষিত হয়েছে।" : "Clinical session log saved."
                          );
                        }}
                        className="px-4 py-2.5 rounded-lg bg-error text-on-error text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <PhoneOff size={15} />
                        <span>{isBn ? "কল শেষ করুন" : "End Triage"}</span>
                      </button>
                    </div>
                  </div>

                  <div className="lg:w-80 bg-white/10 rounded-xl p-4 flex flex-col justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-primary-fixed mb-1">
                        {isBn ? "লাইভ ক্লিনিক্যাল নোট" : "Live Clinical Triage Notes"}
                      </p>
                      <textarea
                        rows={5}
                        value={triageNotes}
                        onChange={(e) => setTriageNotes(e.target.value)}
                        placeholder={
                          isBn
                            ? "তাপমাত্রা, লক্ষণ বা ফসলের অবস্থান লিখুন..."
                            : "Log temperature, lesion spread, or dosage notes..."
                        }
                        className="w-full rounded-lg bg-black/25 p-3 text-xs text-white placeholder:text-white/50 focus:outline-2 focus:outline-primary-fixed"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowNewRxForm(true);
                        setActiveTab("prescriptions");
                      }}
                      className="w-full py-2 px-3 rounded-lg bg-primary-fixed text-on-primary-fixed text-xs font-bold hover:opacity-95"
                    >
                      {isBn ? "প্রেসক্রিপশন তৈরি করুন" : "Draft Certified Prescription"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {filteredVets.map((vet) => (
                <div
                  key={vet.id}
                  className="p-5 rounded-xl bg-surface-container-lowest border border-outline-variant/40 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      {vet.avatarUrl && (
                        <img
                          src={vet.avatarUrl}
                          alt={isBn ? vet.nameBn : vet.name}
                          className="w-12 h-12 rounded-full object-cover shrink-0"
                        />
                      )}
                      <div>
                        <h3 className="text-sm font-bold text-on-surface">
                          {isBn ? vet.nameBn : vet.name}
                        </h3>
                        <p className="text-xs text-on-surface-variant">
                          {isBn ? vet.titleBn : vet.title}
                        </p>
                      </div>
                    </div>

                    <div className="text-xs text-on-surface-variant space-y-1">
                      <p>
                        <span className="font-mono font-semibold text-primary">{vet.regId}</span> ·{" "}
                        {isBn ? vet.divisionBn : vet.division}
                      </p>
                      <p>
                        {isBn ? vet.specialtyBn : vet.specialty} ·{" "}
                        <span className="font-mono tabular-nums">{vet.rating} ★</span>
                      </p>
                      <p className="font-medium text-on-surface inline-flex items-center gap-1.5">
                        <CalendarClock size={14} className="text-secondary" />
                        <span>{isBn ? vet.nextSlotBn : vet.nextSlot}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveCallVet(vet)}
                    className={`w-full py-2 px-3 rounded-lg text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5 ${
                      vet.availableNow
                        ? "bg-primary text-on-primary hover:bg-primary-container"
                        : "bg-surface-container text-primary hover:bg-surface-container-high"
                    }`}
                  >
                    <Video size={15} />
                    <span>
                      {vet.availableNow
                        ? isBn
                          ? "লাইভ ট্রায়াজে যুক্ত হন"
                          : "Join Live Triage"
                        : isBn
                        ? "স্লট বুক করুন"
                        : "Book Consultation"}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "prescriptions" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="font-display text-2xl font-bold text-on-surface">
                  {isBn
                    ? "ডিজিটাল সনদপ্রাপ্ত প্রেসক্রিপশন"
                    : "Digital Certified Prescriptions"}
                </h1>
                <p className="text-sm text-on-surface-variant mt-0.5">
                  {isBn
                    ? "কিউআর-কোড যাচাইযোগ্য ডোজ পরিকল্পনা।"
                    : "QR-signed dosage plans."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowNewRxForm((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors self-start"
              >
                <Plus size={15} />
                <span>{isBn ? "নতুন প্রেসক্রিপশন" : "Issue New Prescription"}</span>
              </button>
            </div>

            {showNewRxForm && (
              <form
                onSubmit={handleCreateCustomRx}
                className="p-5 rounded-xl bg-surface-container-lowest border border-primary/30 space-y-3"
              >
                <h2 className="text-sm font-bold text-on-surface">
                  {isBn ? "নতুন প্রেসক্রিপশন তৈরি করুন" : "Sign New Prescription"}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <input
                    type="text"
                    value={newRxPlot}
                    onChange={(e) => setNewRxPlot(e.target.value)}
                    placeholder={isBn ? "প্লট / খামার / ট্যাগ" : "Plot # / Animal Tag"}
                    required
                    className="rounded-lg bg-surface-container-low px-3 py-2 text-xs text-on-surface focus:outline-2 focus:outline-primary"
                  />
                  <input
                    type="text"
                    value={newRxDiagnosis}
                    onChange={(e) => setNewRxDiagnosis(e.target.value)}
                    placeholder={isBn ? "রোগ নির্ণয়" : "Diagnosis"}
                    required
                    className="rounded-lg bg-surface-container-low px-3 py-2 text-xs text-on-surface focus:outline-2 focus:outline-primary"
                  />
                  <input
                    type="text"
                    value={newRxMed}
                    onChange={(e) => setNewRxMed(e.target.value)}
                    placeholder={isBn ? "ওষুধ / স্প্রে" : "Medication"}
                    required
                    className="rounded-lg bg-surface-container-low px-3 py-2 text-xs text-on-surface focus:outline-2 focus:outline-primary"
                  />
                  <input
                    type="text"
                    value={newRxDosage}
                    onChange={(e) => setNewRxDosage(e.target.value)}
                    placeholder={isBn ? "মাত্রা ও সময়কাল" : "Dosage & duration"}
                    className="rounded-lg bg-surface-container-low px-3 py-2 text-xs text-on-surface focus:outline-2 focus:outline-primary"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowNewRxForm(false)}
                    className="px-3.5 py-1.5 rounded-lg bg-surface-container text-xs font-semibold"
                  >
                    {isBn ? "বাতিল" : "Cancel"}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-lg bg-primary text-on-primary text-xs font-bold"
                  >
                    {isBn ? "স্বাক্ষর ও সংরক্ষণ" : "Sign & Save Rx"}
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant/40 rounded-xl overflow-hidden">
                <div className="p-4 border-b border-outline-variant/30 flex flex-wrap items-center justify-between gap-3">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search
                      size={15}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-outline"
                    />
                    <input
                      type="text"
                      value={rxSearch}
                      onChange={(e) => setRxSearch(e.target.value)}
                      placeholder={
                        isBn ? "প্রেসক্রিপশন আইডি বা ওষুধ খুঁজুন..." : "Search Rx ID, plot, or medication..."
                      }
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-surface-container-low text-xs text-on-surface focus:outline-2 focus:outline-primary"
                    />
                  </div>

                  <div className="flex items-center gap-1 p-1 bg-surface-container rounded-lg">
                    {["All", "Crop", "Livestock"].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setRxCategoryFilter(cat)}
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                          rxCategoryFilter === cat
                            ? "bg-surface-container-lowest text-primary shadow-xs"
                            : "text-on-surface-variant"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-container-low text-[11px] font-semibold text-on-surface-variant">
                        <th className="py-2.5 px-4">Rx ID</th>
                        <th className="py-2.5 px-4">{isBn ? "খামার / প্লট" : "Patient / Plot"}</th>
                        <th className="py-2.5 px-4">{isBn ? "চিকিৎসা" : "Medication"}</th>
                        <th className="py-2.5 px-4 text-right">{isBn ? "অবস্থা" : "Status"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/30 text-xs">
                      {filteredPrescriptions.map((rx) => {
                        const isSelected = selectedRx?.id === rx.id;
                        return (
                          <tr
                            key={rx.id}
                            onClick={() => setSelectedRx(rx)}
                            className={`cursor-pointer transition-colors ${
                              isSelected ? "bg-primary-fixed/20" : "hover:bg-surface-container-low"
                            }`}
                          >
                            <td className="py-3 px-4 font-mono tabular-nums font-semibold text-primary whitespace-nowrap">
                              {rx.id}
                            </td>
                            <td className="py-3 px-4">
                              <p className="font-semibold text-on-surface">
                                {isBn ? rx.patientOrPlotBn : rx.patientOrPlot}
                              </p>
                              <p className="text-[11px] text-on-surface-variant">
                                {isBn ? rx.diagnosisBn : rx.diagnosis}
                              </p>
                            </td>
                            <td className="py-3 px-4 text-on-surface-variant">{rx.medication}</td>
                            <td className="py-3 px-4 text-right font-semibold text-primary whitespace-nowrap">
                              {rx.status}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {selectedRx && (
                <div className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant/40 rounded-xl p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                        <QrCode size={15} />
                        <span>{isBn ? "যাচাইযোগ্য কিউআর সনদ" : "QR Certificate"}</span>
                      </span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        {selectedRx.regCode}
                      </span>
                    </div>

                    <div className="flex flex-col items-center p-4 rounded-xl bg-surface-container-low">
                      <QrCodeSvg seed={`${selectedRx.id}-${selectedRx.qrHash}`} size={136} />
                      <p className="font-mono tabular-nums text-[11px] font-semibold text-primary mt-2.5">
                        {selectedRx.qrHash}
                      </p>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div>
                        <p className="text-on-surface-variant">
                          {isBn ? "রোগী / মাঠ প্লট" : "Subject / Plot"}
                        </p>
                        <p className="font-bold text-on-surface">
                          {isBn ? selectedRx.patientOrPlotBn : selectedRx.patientOrPlot}
                        </p>
                      </div>
                      <div>
                        <p className="text-on-surface-variant">
                          {isBn ? "ওষুধ ও মাত্রা" : "Medication & Dosage"}
                        </p>
                        <p className="font-semibold text-on-surface">{selectedRx.medication}</p>
                        <p className="text-on-surface-variant">{selectedRx.dosage}</p>
                      </div>
                      <div className="pt-1 border-t border-outline-variant/30 flex items-center justify-between text-[11px] text-on-surface-variant">
                        <span>{selectedRx.issuedBy}</span>
                        <span className="font-mono tabular-nums">{selectedRx.issuedAt}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onShowToast(
                        isBn ? "কিউআর স্বাক্ষর যাচাইকৃত" : "Signature Valid",
                        `${selectedRx.id} (${selectedRx.qrHash})`
                      )
                    }
                    className="w-full py-2.5 px-4 rounded-lg bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <ClipboardCheck size={15} />
                    <span>{isBn ? "কিউআর যাচাই করুন" : "Verify Signature"}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}