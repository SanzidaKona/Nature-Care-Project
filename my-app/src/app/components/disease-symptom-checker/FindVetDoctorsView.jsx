"use client";
import { useMemo, useState } from 'react';
import { VET_DOCTORS } from '../../data/disease/agroVetData.js';

export const FindVetDoctorsView = ({ initialSpecialtyFilter = 'All' }) => {
  const [specialtyFilter, setSpecialtyFilter] = useState(initialSpecialtyFilter);
  const [divisionFilter, setDivisionFilter] = useState('All');
  const [bookingDoctor, setBookingDoctor] = useState(null);
  const [bookedIds, setBookedIds] = useState([]);
  const [consultNote, setConsultNote] = useState('');

  const specialties = [
    'All',
    'Livestock & Dairy',
    'Plant Pathology',
    'Poultry & Avian',
    'Companion Pets',
  ];
  const divisions = ['All', 'Dhaka', 'Mymensingh', 'Rangpur', 'Khulna'];

  const filteredDoctors = useMemo(() => {
    return VET_DOCTORS.filter((doc) => {
      const matchSpec = specialtyFilter === 'All' || doc.specialty === specialtyFilter;
      const matchDiv = divisionFilter === 'All' || doc.division === divisionFilter;
      return matchSpec && matchDiv;
    });
  }, [specialtyFilter, divisionFilter]);

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!bookingDoctor) return;
    setBookedIds((prev) => (prev.includes(bookingDoctor.id) ? prev : [...prev, bookingDoctor.id]));
    setBookingDoctor(null);
    setConsultNote('');
  };

  return (
    <section className="w-full px-4 md:px-8 py-10">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-primary font-bold">
              Verified Practitioner Roster
            </span>
            <h1 className="font-display text-3xl font-bold text-on-surface mt-1">
              Find Veterinary Surgeons &amp; Plant Pathologists
            </h1>
            <p className="text-sm text-on-surface-variant max-w-2xl mt-1">
              Connect via video or audio triage with registered DLS Veterinary Surgeons and BARI/DAE
              Plant Doctors across Bangladesh.
            </p>
          </div>
          <a
            href="tel:16123"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-secondary text-on-secondary text-sm font-semibold shadow-sm hover:bg-on-secondary-container transition-colors whitespace-nowrap self-start"
          >
            <span className="material-symbols-outlined text-[18px]">phone_in_talk</span>
            <span>Emergency 16123 Helpline</span>
          </a>
        </div>

        {/* Filters */}
        <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {specialties.map((spec) => (
              <button
                key={spec}
                type="button"
                onClick={() => setSpecialtyFilter(spec)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  specialtyFilter === spec
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-on-surface-variant whitespace-nowrap">
              Division:
            </label>
            <select
              value={divisionFilter}
              onChange={(e) => setDivisionFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-surface-container text-sm font-medium text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
            >
              {divisions.map((div) => (
                <option key={div} value={div}>
                  {div}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Doctor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc) => {
            const isBooked = bookedIds.includes(doc.id);
            return (
              <article
                key={doc.id}
                className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        doc.availableNow
                          ? 'bg-primary-fixed text-on-primary-fixed-variant'
                          : 'bg-secondary-fixed text-on-secondary-fixed'
                      }`}
                    >
                      {doc.availableNow ? 'Online Now' : doc.nextSlot}
                    </span>
                    <span className="font-mono text-xs text-on-surface-variant">
                      {doc.registration}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-on-surface">{doc.name}</h2>
                    <p className="text-sm text-primary font-semibold">{doc.nameBn}</p>
                    <p className="text-xs text-on-surface-variant mt-0.5">{doc.role}</p>
                  </div>

                  <p className="text-sm text-on-surface-variant leading-relaxed">{doc.bio}</p>

                  <div className="text-xs text-on-surface-variant flex flex-wrap items-center gap-2 pt-1">
                    <span>{doc.district}</span>
                    <span>•</span>
                    <span className="tabular-nums">{doc.experienceYears} yrs exp</span>
                    <span>•</span>
                    <span>{doc.languages.join(' / ')}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-surface-container flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs text-on-surface-variant block">Telehealth Fee</span>
                    <span className="text-sm font-bold text-on-surface font-mono tabular-nums">
                      {doc.feeBdt === 0 ? 'Free (Govt / DLS)' : `৳${doc.feeBdt} BDT`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBookingDoctor(doc)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                      isBooked
                        ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                        : 'bg-primary-container text-on-primary hover:bg-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      {isBooked ? 'event_available' : 'video_call'}
                    </span>
                    <span>{isBooked ? 'Slot Requested' : 'Book Telehealth'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Booking Modal */}
        {bookingDoctor && (
          <div
            className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setBookingDoctor(null)}
          >
            <div
              className="bg-surface-container-lowest rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold text-on-surface">
                    Request Telehealth Consultation
                  </h3>
                  <p className="text-xs text-primary font-semibold">{bookingDoctor.name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingDoctor(null)}
                  className="p-1.5 rounded-full hover:bg-surface-container cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>
              <form onSubmit={handleConfirmBooking} className="space-y-3">
                <div className="bg-surface-container-low p-3 rounded-lg text-xs space-y-1">
                  <p>
                    <strong>Specialty:</strong> {bookingDoctor.specialty}
                  </p>
                  <p>
                    <strong>Next Available:</strong> {bookingDoctor.nextSlot}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface mb-1">
                    Brief Case Note (Crop / Herd Size / Symptoms)
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={consultNote}
                    onChange={(e) => setConsultNote(e.target.value)}
                    placeholder="e.g. 2 dairy cows showing fever 104°F and salivation since morning..."
                    className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setBookingDoctor(null)}
                    className="px-4 py-2 rounded-lg bg-surface-container text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary cursor-pointer"
                  >
                    Confirm Call Slot
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
