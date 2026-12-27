"use client";

import { api } from '../lib/api';
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CalendarClock,
  Check,
  IdCard,
  MessageCircle,
  Phone,
  PhoneCall,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Star,
  Video,
} from 'lucide-react';

import BookingModal from '../components/find-vet-doctors/BookingModal.jsx';
import CredentialsModal from '../components/find-vet-doctors/CredentialsModal.jsx';
import TelehealthRoom from '../components/find-vet-doctors/TelehealthRoom.jsx';
import {
  CADRES,
  DIVISIONS,
  DOCTORS as SAMPLE_DOCTORS,
  SPECIALIZATIONS,
} from '../data/find/doctors.js';

const DEFAULT_SPECIALIZATIONS = SPECIALIZATIONS.map((s) => s.key);
const DEFAULT_CADRES = CADRES.map((c) => c.key);

export default function FindVetDoctorsPage() {
  const [lang, setLang] = useState('en');

  const [searchQuery, setSearchQuery] = useState('');
  const [division, setDivision] = useState('all');
  const [selectedSpecs, setSelectedSpecs] = useState(DEFAULT_SPECIALIZATIONS);
  const [selectedCadres, setSelectedCadres] = useState(DEFAULT_CADRES);
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [selectedDialect, setSelectedDialect] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [currentPage, setCurrentPage] = useState(1);

  const [DOCTORS, setDoctors] = useState([]);
  const [bookingDoctor, setBookingDoctor] = useState(null);
  const [credentialsDoctor, setCredentialsDoctor] = useState(null);
  const [activeRoomDoctor, setActiveRoomDoctor] = useState(SAMPLE_DOCTORS[0]);
  const [activeSessionId, setActiveSessionId] = useState('NC-BD-9281-CONF');
  const [bookings, setBookings] = useState([]);

  // Doctor list comes from the database
  useEffect(() => {
    const text = ['name', 'bnName', 'degree', 'hospital', 'division', 'districtLabel', 'cadre', 'avatarUrl', 'nextSlotLabel', 'feeNote', 'phone', 'whatsapp', 'dlsRegNo', 'modalSubtitle'];
    api('/doctors?limit=50')
      .then(({ doctors }) => {
        // newly registered vets may not have filled every field yet
        const list = doctors.map((d) => ({ ...Object.fromEntries(text.map((k) => [k, ''])), ...d }));
        setDoctors(list);
        if (list[0]) setActiveRoomDoctor(list[0]);
      })
      .catch((err) => window.alert(`Could not load doctors: ${err.message}`));
  }, []);

  const toggleSpecialization = (key) => {
    setCurrentPage(1);
    setSelectedSpecs((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const toggleCadre = (key) => {
    setCurrentPage(1);
    setSelectedCadres((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setDivision('all');
    setSelectedSpecs(DEFAULT_SPECIALIZATIONS);
    setSelectedCadres(DEFAULT_CADRES);
    setAvailabilityFilter('all');
    setSelectedDialect('all');
    setSortBy('rating');
    setCurrentPage(1);
  };

  const filteredDoctors = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = DOCTORS.filter((doc) => {
      if (division !== 'all' && doc.division !== division) return false;
      if (
        selectedSpecs.length > 0 &&
        !doc.specializations.some((spec) => selectedSpecs.includes(spec))
      ) {
        return false;
      }
      if (selectedSpecs.length === 0) return false;
      if (selectedCadres.length === 0 || !selectedCadres.includes(doc.cadre)) return false;
      if (
        availabilityFilter !== 'all' &&
        !doc.availability.includes(availabilityFilter)
      ) {
        return false;
      }
      if (selectedDialect !== 'all' && !doc.dialects.includes(selectedDialect)) {
        return false;
      }
      if (query) {
        const haystack = [
          doc.name,
          doc.bnName,
          doc.degree,
          doc.hospital,
          doc.districtLabel,
          ...doc.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'fee') return a.fee - b.fee;
      if (sortBy === 'experience') return b.experienceYears - a.experienceYears;
      return b.rating - a.rating;
    });
  }, [DOCTORS, 
    searchQuery,
    division,
    selectedSpecs,
    selectedCadres,
    availabilityFilter,
    selectedDialect,
    sortBy,
  ]);

  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(filteredDoctors.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedDoctors = filteredDoctors.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const onlineDoctorsCount = DOCTORS.filter((d) => d.onlineNow).length;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <main className="w-full pt-20 flex-1">
        <section className="w-full bg-secondary-container text-on-secondary-container px-4 sm:px-8 py-2.5 shadow-xs">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-secondary text-on-secondary shrink-0">
                <ShieldAlert className="w-3.5 h-3.5" />
              </span>
              <span className="tracking-wide">
                {lang === 'bn'
                  ? '২৪/৭ জাতীয় প্রাণিসম্পদ জরুরি সেবা – সরাসরি হটলাইন'
                  : '24/7 National Livestock Emergency Support – Direct Hotline'}
              </span>
              <span className="hidden md:inline-block text-xs font-bold text-on-secondary-fixed">
                · Govt DLS Bangladesh
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))}
                className="px-2.5 py-1 rounded-full bg-white/80 text-on-surface text-xs font-bold cursor-pointer"
              >
                {lang === 'en' ? 'বাংলা' : 'English'}
              </button>
              <a
                href="tel:16123"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-on-secondary hover:bg-on-secondary-container transition-colors shadow-xs font-bold text-xs"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>16123 (Toll Free)</span>
              </a>
            </div>
          </div>
        </section>

        <section className="w-full bg-surface-container-low py-10 sm:py-12 px-4 sm:px-8 relative overflow-hidden">
          <div className="absolute -right-20 -top-24 w-96 h-96 rounded-full bg-primary-fixed/25 blur-3xl pointer-events-none" />
          <div className="absolute left-1/3 bottom-0 w-80 h-80 rounded-full bg-secondary-fixed/30 blur-2xl pointer-events-none" />

          <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2 max-w-3xl">
                <p className="text-xs font-bold text-primary uppercase tracking-wider">
                  {lang === 'bn'
                    ? 'যাচাইকৃত ভেটেরিনারি টেলিমেডিসিন নেটওয়ার্ক · ৬৪ জেলা'
                    : 'Verified Veterinary Telemedicine Network · 64 Districts'}
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold text-on-surface tracking-tight text-balance">
                  {lang === 'bn' ? (
                    <>
                      যাচাইকৃত ভেটেরিনারি ডাক্তার ও{' '}
                      <span className="text-primary">তাৎক্ষণিক অনলাইন সেবা</span>
                    </>
                  ) : (
                    <>
                      Verified Veterinary Doctors &{' '}
                      <span className="text-primary">Instant Online Care</span>
                    </>
                  )}
                </h1>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  Connect directly with verified BCS livestock officers, BAU/CVASU clinical professors, and registered field veterinary surgeons. Choose encrypted low-bandwidth video, direct phone, or WhatsApp clinical triage.
                </p>
              </div>

              <div className="flex items-center gap-4 bg-surface-container-lowest px-5 py-4 rounded-xl shadow-sm shrink-0">
                <div className="text-center px-2">
                  <p className="text-2xl font-bold text-primary tabular-nums">142+</p>
                  <p className="text-xs font-medium text-on-surface-variant">Active Doctors</p>
                </div>
                <div className="w-px h-10 bg-outline-variant/40" />
                <div className="text-center px-2">
                  <p className="text-2xl font-bold text-secondary tabular-nums">&lt; 8 min</p>
                  <p className="text-xs font-medium text-on-surface-variant">Avg Wait Time</p>
                </div>
                <div className="w-px h-10 bg-outline-variant/40" />
                <div className="text-center px-2">
                  <p className="text-2xl font-bold text-tertiary-container tabular-nums">4.92 ★</p>
                  <p className="text-xs font-medium text-on-surface-variant">Clinical Rating</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <a
                href="tel:16123"
                className="p-6 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow group block"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed mb-4 group-hover:scale-105 transition-transform">
                  <PhoneCall className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-secondary uppercase tracking-wider">
                  Channel 01 · Instant Audio
                </span>
                <h3 className="text-lg font-bold text-on-surface mt-1">Direct Phone Call</h3>
                <p className="text-sm text-on-surface-variant mt-2">
                  No 4G data required. Connect through our GSM patchboard directly to on-duty field veterinarians in your Upazila.
                </p>
                <div className="mt-4 pt-3 border-t border-outline-variant/20 flex items-center justify-between text-xs font-semibold text-secondary">
                  <span>Standard call rates apply</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </a>

              <a
                href="https://wa.me/8801700000001"
                target="_blank"
                rel="noreferrer"
                className="p-6 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow group block"
              >
                <div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed mb-4 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-tertiary uppercase tracking-wider">
                  Channel 02 · Rapid Triage
                </span>
                <h3 className="text-lg font-bold text-on-surface mt-1">Direct WhatsApp Chat</h3>
                <p className="text-sm text-on-surface-variant mt-2">
                  Send instant photos of crop blights, cattle lesions, or surgical stitches. Receive prompt audio prescriptions.
                </p>
                <div className="mt-4 pt-3 border-t border-outline-variant/20 flex items-center justify-between text-xs font-semibold text-tertiary-container">
                  <span>Average response: 6 mins</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('telehealth-room')}
                className="p-6 rounded-xl bg-primary text-on-primary shadow-md hover:shadow-lg transition-all relative overflow-hidden group text-left cursor-pointer"
              >
                <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 w-28 h-28 rounded-full bg-primary-container/50 pointer-events-none" />
                <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform relative z-10">
                  <Video className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-primary-fixed uppercase tracking-wider relative z-10">
                  Channel 03 · Certified Telehealth
                </span>
                <h3 className="text-lg font-bold text-on-primary mt-1 relative z-10">
                  Jitsi Meet HD Video Call
                </h3>
                <p className="text-sm text-on-primary/90 mt-2 relative z-10">
                  High definition browser video consultation with live symptom zooming, screen examination, and digital e-prescription.
                </p>
                <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-semibold text-primary-fixed relative z-10">
                  <span>End-to-End Encrypted · Preview Live Room</span>
                  <BadgeCheck className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>
        </section>

        <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-10">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <aside className="w-full lg:w-80 shrink-0 bg-surface-container-lowest p-6 rounded-2xl shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-2 border-b border-outline-variant/25">
                <div className="flex items-center gap-2 text-on-surface">
                  <SlidersHorizontal className="w-4 h-4 text-primary" />
                  <h2 className="text-base font-bold">Filter Specialists</h2>
                </div>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  Reset
                </button>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="doctorSearchInput" className="text-xs font-semibold text-on-surface block">
                  Doctor Name or Condition
                </label>
                <div className="relative">
                  <input
                    id="doctorSearchInput"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="e.g. Mastitis, Dr. Anjali, CVASU"
                    className="w-full pl-9 pr-3 py-2 bg-surface-container-low rounded-lg text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/25"
                  />
                  <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-2.5" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="divisionSelect"
                  className="text-xs font-semibold text-on-surface flex items-center justify-between"
                >
                  <span>Division / District</span>
                  <span className="text-on-surface-variant font-normal">64 Districts</span>
                </label>
                <select
                  id="divisionSelect"
                  value={division}
                  onChange={(e) => {
                    setDivision(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full py-2 px-3 bg-surface-container-low rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/25"
                >
                  {DIVISIONS.map((div) => (
                    <option key={div.value} value={div.value}>
                      {lang === 'bn' ? div.bnLabel : div.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-on-surface">Animal Specialization</p>
                <div className="space-y-2">
                  {SPECIALIZATIONS.map((spec) => (
                    <label
                      key={spec.key}
                      className="flex items-center gap-2 text-sm text-on-surface cursor-pointer hover:text-primary"
                    >
                      <input
                        type="checkbox"
                        checked={selectedSpecs.includes(spec.key)}
                        onChange={() => toggleSpecialization(spec.key)}
                        className="w-4 h-4 rounded accent-primary"
                      />
                      <span>{spec.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-on-surface">
                  Doctor Cadre & Institutional Affiliation
                </p>
                <div className="space-y-2">
                  {CADRES.map((cadre) => (
                    <label
                      key={cadre.key}
                      className="flex items-center gap-2 text-sm text-on-surface cursor-pointer hover:text-primary"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCadres.includes(cadre.key)}
                        onChange={() => toggleCadre(cadre.key)}
                        className="w-4 h-4 rounded accent-primary"
                      />
                      <span>{cadre.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-on-surface">Availability</p>
                <div className="grid grid-cols-1 gap-1.5">
                  {[
                    { key: 'all', label: 'All Available Slots' },
                    { key: 'now', label: 'Available Now (Video/Call)' },
                    { key: 'evening', label: 'Evening Slot (6PM - 10PM)' },
                    { key: 'weekend', label: 'Friday & Weekend Clinic' },
                  ].map((slot) => {
                    const active = availabilityFilter === slot.key;
                    return (
                      <button
                        key={slot.key}
                        type="button"
                        onClick={() => {
                          setAvailabilityFilter(slot.key);
                          setCurrentPage(1);
                        }}
                        className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-primary-fixed/40 text-primary'
                            : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                        }`}
                      >
                        <span>{slot.label}</span>
                        {active && <Check className="w-3.5 h-3.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-on-surface">Regional Dialect / Language</p>
                <div className="flex flex-wrap gap-1.5">
                  {['all', 'Bangla', 'Sylheti', 'Chittagonian', 'English'].map((dialect) => {
                    const active = selectedDialect === dialect;
                    return (
                      <button
                        key={dialect}
                        type="button"
                        onClick={() => {
                          setSelectedDialect(dialect);
                          setCurrentPage(1);
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-primary-container text-on-primary'
                            : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                        }`}
                      >
                        {dialect === 'all' ? 'All' : dialect}
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            <div className="flex-1 w-full space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-surface-container-lowest p-4 rounded-xl shadow-sm">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-on-surface">
                    Active Verified Doctors:
                  </span>
                  <span className="text-xs font-bold text-primary tabular-nums">
                    {filteredDoctors.length} Matching ({onlineDoctorsCount} Online Now)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="sortDoctors" className="text-xs text-on-surface-variant">
                    Sort by:
                  </label>
                  <select
                    id="sortDoctors"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="py-1.5 px-3 bg-surface-container-low rounded-lg text-xs font-semibold text-on-surface focus:outline-none"
                  >
                    <option value="rating">Highest Rated First</option>
                    <option value="fee">Lowest Consultation Fee</option>
                    <option value="experience">Years of Experience</option>
                  </select>
                </div>
              </div>

              {bookings.length > 0 && (
                <div className="p-4 rounded-xl bg-primary-fixed/35 border border-primary/20 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs sm:text-sm">
                    <span className="font-bold text-primary">
                      Latest Confirmed Booking ({bookings[0].id}):{' '}
                    </span>
                    <span className="text-on-surface">
                      {bookings[0].doctorName} · {bookings[0].animalName} · {bookings[0].slot}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToSection('telehealth-room')}
                    className="px-3 py-1.5 rounded-lg bg-primary text-on-primary text-xs font-bold hover:bg-primary-container cursor-pointer"
                  >
                    Enter Video Room
                  </button>
                </div>
              )}

              {paginatedDoctors.length === 0 ? (
                <div className="bg-surface-container-lowest p-10 rounded-2xl shadow-sm text-center space-y-3">
                  <p className="text-lg font-bold text-on-surface">No matching veterinarians found</p>
                  <p className="text-sm text-on-surface-variant max-w-md mx-auto">
                    Try clearing one of your specialization, division, or dialect filters to view available DLS and university practitioners.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold hover:bg-primary-container cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {paginatedDoctors.map((doc) => (
                    <article
                      key={doc.id}
                      className="bg-surface-container-lowest p-5 sm:p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <div className="relative shrink-0">
                              <img
                                src={doc.avatarUrl}
                                alt={doc.name}
                                referrerPolicy="no-referrer"
                                className="w-16 h-16 rounded-xl object-cover shadow-xs bg-surface-container"
                              />
                              <span
                                title={doc.onlineNow ? 'Available Now' : doc.nextSlotLabel}
                                className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-surface-container-lowest ${
                                  doc.onlineNow ? 'bg-primary' : 'bg-outline'
                                }`}
                              />
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <h3 className="text-base sm:text-lg font-bold text-on-surface leading-snug">
                                  {lang === 'bn' ? doc.bnName : doc.name}
                                </h3>
                                <BadgeCheck
                                  className="w-4 h-4 text-primary shrink-0"
                                  aria-label="DLS Verified Practitioner"
                                />
                              </div>
                              <p className="text-xs text-on-surface-variant font-medium mt-0.5">
                                {doc.degree}
                              </p>
                              <p className="text-xs text-secondary font-semibold mt-0.5">
                                {doc.hospital}
                              </p>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="text-xl font-bold text-primary tabular-nums">
                              ৳{doc.fee}
                            </span>
                            <p className="text-[11px] text-on-surface-variant">{doc.feeNote}</p>
                          </div>
                        </div>

                        <div className="flex items-center flex-wrap gap-3 bg-surface-container-low px-3 py-2 rounded-xl text-xs tabular-nums">
                          <div className="flex items-center gap-1 text-on-surface">
                            <Star className="w-3.5 h-3.5 text-secondary fill-secondary" />
                            <span className="font-bold">{doc.rating}</span>
                            <span className="text-on-surface-variant">({doc.reviews} reviews)</span>
                          </div>
                          <span className="text-outline-variant">·</span>
                          <div className="flex items-center gap-1 text-on-surface">
                            <Briefcase className="w-3.5 h-3.5 text-primary" />
                            <span>{doc.experienceYears} Yrs Exp</span>
                          </div>
                          <span className="text-outline-variant">·</span>
                          <div
                            className={`font-semibold ${
                              doc.onlineNow ? 'text-primary' : 'text-on-surface-variant'
                            }`}
                          >
                            {doc.nextSlotLabel}
                          </div>
                        </div>

                        <div className="text-xs text-on-surface-variant">
                          <span className="font-semibold text-primary">{doc.tags[0]}</span>
                          {doc.tags.slice(1).map((tag) => (
                            <span key={tag}> · {tag}</span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 mt-4 border-t border-outline-variant/20 space-y-2">
                        <button
                          type="button"
                          onClick={() => setBookingDoctor(doc)}
                          className="w-full py-2.5 px-4 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                        >
                          {doc.onlineNow ? (
                            <Video className="w-4 h-4" />
                          ) : (
                            <CalendarClock className="w-4 h-4" />
                          )}
                          <span>
                            {doc.onlineNow ? 'Book Jitsi Video Call' : 'Schedule Video Consult'}
                          </span>
                        </button>

                        <div className="grid grid-cols-3 gap-2">
                          <a
                            href={`https://wa.me/${doc.whatsapp}`}
                            target="_blank"
                            rel="noreferrer"
                            className="py-1.5 px-2 rounded-lg bg-surface-container-low text-tertiary-container hover:bg-tertiary-fixed text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>
                          <a
                            href={`tel:${doc.phone}`}
                            className="py-1.5 px-2 rounded-lg bg-surface-container-low text-secondary hover:bg-secondary-fixed text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>Phone</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setCredentialsDoctor(doc)}
                            className="py-1.5 px-2 rounded-lg bg-surface-container text-on-surface-variant hover:bg-surface-container-high text-xs font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                          >
                            <IdCard className="w-3.5 h-3.5" />
                            <span>Bio</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between bg-surface-container-lowest p-4 rounded-xl shadow-sm text-xs font-medium text-on-surface-variant">
                <span className="tabular-nums">
                  Showing {paginatedDoctors.length === 0 ? 0 : (safePage - 1) * pageSize + 1}–
                  {(safePage - 1) * pageSize + paginatedDoctors.length} of{' '}
                  {filteredDoctors.length} Certified Practitioners
                </span>
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={`w-8 h-8 rounded-lg font-bold transition-colors cursor-pointer tabular-nums ${
                        safePage === page
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container-low hover:bg-surface-container text-on-surface'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <TelehealthRoom activeDoctor={activeRoomDoctor} sessionCode={activeSessionId} />
      </main>

      <BookingModal
        doctor={bookingDoctor}
        onClose={() => setBookingDoctor(null)}
        onConfirmBooking={(booking) => {
          setBookings((prev) => [booking, ...prev]);
        }}
        onJoinVideoRoom={(doctor, sessionId) => {
          setActiveRoomDoctor(doctor);
          setActiveSessionId(sessionId);
          window.setTimeout(() => scrollToSection('telehealth-room'), 100);
        }}
      />

      <CredentialsModal
        doctor={credentialsDoctor}
        onClose={() => setCredentialsDoctor(null)}
        onBook={(doctor) => setBookingDoctor(doctor)}
      />
    </div>
  );
}