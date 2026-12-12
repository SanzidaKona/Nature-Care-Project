"use client";
import { useMemo, useState } from 'react';
import { VET_DOCTORS } from '../../data/plant/natureCareData.js';

export const FindVetsScreen = () => {
  const [division, setDivision] = useState('All');
  const [specialty, setSpecialty] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [farmerName, setFarmerName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [bookedConfirmation, setBookedConfirmation] = useState(null);

  const divisions = ['All', 'Dhaka', 'Rajshahi', 'Bogura', 'Sylhet', 'Chattogram'];
  const specialties = [
    'All',
    'Livestock Vet',
    'Poultry Specialist',
    'Agronomist (DAE)',
    'Pet Surgeon',
  ];

  const filteredDoctors = useMemo(() => {
    const q = search.trim().toLowerCase();
    return VET_DOCTORS.filter((doc) => {
      const matchDiv = division === 'All' || doc.division === division;
      const matchSpec = specialty === 'All' || doc.specialty === specialty;
      const hay = `${doc.name} ${doc.district} ${doc.role} ${doc.regNumber}`.toLowerCase();
      return matchDiv && matchSpec && (!q || hay.includes(q));
    });
  }, [division, specialty, search]);

  const handleBookSubmit = (e) => {
    e.preventDefault();
    if (!selectedDoctor) return;
    if (!farmerName.trim() || !phone.trim()) {
      setBookingError('Please provide your name and a valid Bangladesh mobile number.');
      return;
    }
    setBookedConfirmation(
      `Telehealth slot reserved with ${selectedDoctor.name} (${selectedDoctor.nextSlot}). Call confirmation sent to ${phone.trim()}.`
    );
    setFarmerName('');
    setPhone('');
    setNotes('');
    setBookingError('');
    setSelectedDoctor(null);
  };

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-gradient-to-b from-surface-container-low/70 via-surface to-surface px-4 md:px-8 pt-8 pb-6 border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
            <span className="material-symbols-outlined text-[17px]">verified_user</span>
            <span>Bangladesh Veterinary Council (BVC) &amp; DAE Verified Roster</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
            Find Vet Doctors &amp; Agronomists
          </h1>
          <p className="text-sm md:text-base text-on-surface-variant max-w-2xl">
            Connect via video or voice telehealth with registered livestock veterinarians, poultry
            specialists, and DAE crop advisors across Bangladesh.
          </p>
        </div>
      </section>

      <section className="w-full px-4 md:px-8 py-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {bookedConfirmation && (
            <div className="p-4 rounded-xl bg-primary-fixed/50 border border-primary/30 text-on-primary-fixed flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-sm font-semibold">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                <span>{bookedConfirmation}</span>
              </div>
              <button
                type="button"
                onClick={() => setBookedConfirmation(null)}
                className="text-xs font-semibold text-primary hover:underline shrink-0 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Filter Bar */}
          <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-on-surface-variant mb-1">
                Division
              </label>
              <select
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {divisions.map((d) => (
                  <option key={d} value={d}>
                    {d === 'All' ? 'All Divisions' : d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-on-surface-variant mb-1">
                Specialty
              </label>
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {specialties.map((s) => (
                  <option key={s} value={s}>
                    {s === 'All' ? 'All Specialties' : s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-on-surface-variant mb-1">
                Search Name or District
              </label>
              <div className="flex items-center bg-surface-container-low px-3 py-2 rounded-lg border border-outline-variant/50">
                <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-2">
                  search
                </span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="e.g. Rajshahi, BVC-4821..."
                  className="w-full bg-transparent text-sm text-on-surface focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Roster Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doc) => (
              <article
                key={doc.id}
                className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-sm p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-primary">{doc.specialty}</span>
                    <span className="font-mono text-on-surface-variant">{doc.regNumber}</span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-on-surface">{doc.name}</h2>
                  <p className="text-sm text-on-surface-variant">{doc.role}</p>

                  <div className="pt-2 space-y-1.5 text-xs text-on-surface-variant">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px] text-primary">
                        location_on
                      </span>
                      <span>
                        {doc.district} · {doc.division}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px] text-primary">
                        schedule
                      </span>
                      <span>Next slot: {doc.nextSlot}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px] text-primary">
                        translate
                      </span>
                      <span>
                        {doc.languages} · {doc.experience}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-surface-container flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-secondary">{doc.fee}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDoctor(doc);
                      setBookingError('');
                    }}
                    className="px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-colors cursor-pointer"
                  >
                    Book Telehealth
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Telehealth Booking Modal */}
      {selectedDoctor && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedDoctor(null);
          }}
        >
          <div className="bg-surface-container-lowest rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-outline-variant/50">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-primary">{selectedDoctor.regNumber}</div>
                <h3 className="font-display text-xl font-bold text-on-surface">
                  Book with {selectedDoctor.name}
                </h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Slot: {selectedDoctor.nextSlot} · {selectedDoctor.fee}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoctor(null)}
                className="p-1.5 rounded-full hover:bg-surface-container cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleBookSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={farmerName}
                  onChange={(e) => setFarmerName(e.target.value)}
                  placeholder="e.g. Md. Rafiqul Islam"
                  className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XX-XXXXXX"
                  className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1">
                  Brief Case Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Species or crop affected, fever/leaf symptoms..."
                  className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface"
                />
              </div>

              {bookingError && (
                <div className="p-2.5 rounded-lg bg-error-container text-on-error-container text-xs font-medium">
                  {bookingError}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedDoctor(null)}
                  className="px-4 py-2 rounded-lg bg-surface-container text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container cursor-pointer"
                >
                  Confirm Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
