"use client";
import { useMemo, useState } from 'react';
import { VET_DOCTORS } from '../../data/nature/natureCareData';

export function FindVetDoctorsView({
  lang,
  appointments,
  onBookAppointment,
  onCancelAppointment,
}) {
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [districtFilter, setDistrictFilter] = useState('all');
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [bookingVet, setBookingVet] = useState(null);

  const [farmerName, setFarmerName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('Sirajganj');
  const [animalOrCrop, setAnimalOrCrop] = useState('');
  const [mode, setMode] = useState('Video');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState('');

  const districts = useMemo(
    () => Array.from(new Set(VET_DOCTORS.map((v) => v.district))),
    []
  );

  const filteredVets = useMemo(() => {
    return VET_DOCTORS.filter((vet) => {
      const matchSpec = specialtyFilter === 'all' || vet.specialtyKey === specialtyFilter;
      const matchDist = districtFilter === 'all' || vet.district === districtFilter;
      const matchOnline = !onlineOnly || vet.availableNow;
      return matchSpec && matchDist && matchOnline;
    });
  }, [specialtyFilter, districtFilter, onlineOnly]);

  const handleOpenBooking = (vet) => {
    setBookingVet(vet);
    setDistrict(vet.district);
    setFormError('');
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    if (!bookingVet) return;
    if (!farmerName.trim() || !phone.trim() || !animalOrCrop.trim()) {
      setFormError(
        lang === 'bn'
          ? 'অনুগ্রহ করে নাম, মোবাইল নম্বর এবং প্রাণী বা ফসলের তথ্য দিন।'
          : 'Please enter your name, phone number, and animal/crop details.'
      );
      return;
    }

    onBookAppointment({
      vetId: bookingVet.id,
      vetName: lang === 'bn' ? bookingVet.nameBn : bookingVet.name,
      specialty: lang === 'bn' ? bookingVet.specialtyBn : bookingVet.specialty,
      farmerName: farmerName.trim(),
      phone: phone.trim(),
      district,
      animalOrCrop: animalOrCrop.trim(),
      slot: bookingVet.nextSlot,
      mode,
      notes: notes.trim(),
    });

    setBookingSuccessMsg(
      lang === 'bn'
        ? `${bookingVet.nameBn} এর সাথে ${bookingVet.nextSlot} এ পরামর্শ নিশ্চিত হয়েছে।`
        : `Appointment confirmed with ${bookingVet.name} for ${bookingVet.nextSlot}.`
    );
    setBookingVet(null);
    setFarmerName('');
    setPhone('');
    setAnimalOrCrop('');
    setNotes('');
  };

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-gradient-to-b from-surface-container-low/70 via-surface to-surface px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
              <span>
                {lang === 'bn'
                  ? 'বাংলাদেশ ভেটেরিনারি কাউন্সিল (BVC) ও DAE নিবন্ধিত'
                  : 'Verified BVC Registered Veterinarians & DAE Agronomists'}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-on-surface text-balance">
              {lang === 'bn'
                ? 'ভেট ডাক্তার ও কৃষি বিশেষজ্ঞ খুঁজুন'
                : 'Find Verified Vet Doctors & Agronomists'}
            </h1>
            <p className="text-base text-on-surface-variant max-w-2xl leading-relaxed">
              {lang === 'bn'
                ? 'জেলা বা বিশেষত্ব অনুযায়ী ডাক্তার খুঁজে লো-ব্যান্ডউইথ ভিডিও বা ফোনে সরাসরি পরামর্শ বুক করুন।'
                : 'Filter verified livestock, poultry, fisheries, pet, and crop specialists by district and schedule a video or phone consultation.'}
            </p>
          </div>
          <a
            href="tel:16123"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-error-container text-on-error-container text-sm font-semibold hover:brightness-95 transition-all whitespace-nowrap self-start"
          >
            <span className="material-symbols-outlined text-[18px]">call</span>
            <span>{lang === 'bn' ? 'জরুরি হটলাইন: ১৬১২৩' : '24/7 Helpline: 16123'}</span>
          </a>
        </div>
      </section>

      {bookingSuccessMsg && (
        <section className="w-full px-4 sm:px-6 lg:px-8 pb-4">
          <div className="max-w-7xl mx-auto p-4 rounded-xl bg-primary-fixed/60 border border-primary/30 text-on-primary-fixed flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm font-semibold">
              <span className="material-symbols-outlined text-primary text-[20px]">
                check_circle
              </span>
              <span>{bookingSuccessMsg}</span>
            </div>
            <button
              type="button"
              onClick={() => setBookingSuccessMsg('')}
              className="text-xs font-semibold underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </section>
      )}

      {/* Filter Bar */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/40 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={specialtyFilter}
              onChange={(e) => setSpecialtyFilter(e.target.value)}
              aria-label="Filter by specialty"
              className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Specialties</option>
              <option value="cattle">Cattle &amp; Goats</option>
              <option value="poultry">Poultry &amp; Ducks</option>
              <option value="fish">Aquaculture &amp; Fish</option>
              <option value="pet">Companion Pets</option>
              <option value="crop">Crop Agronomist</option>
            </select>

            <select
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              aria-label="Filter by district"
              className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Districts (64)</option>
              {districts.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>

            <label className="inline-flex items-center gap-2 text-sm text-on-surface cursor-pointer select-none px-2">
              <input
                type="checkbox"
                checked={onlineOnly}
                onChange={(e) => setOnlineOnly(e.target.checked)}
                className="h-4 w-4 accent-primary cursor-pointer"
              />
              <span>Available Today</span>
            </label>
          </div>

          <span className="text-sm text-on-surface-variant tabular-nums">
            Showing {filteredVets.length} of {VET_DOCTORS.length} practitioners
          </span>
        </div>
      </section>

      {/* Roster Grid */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVets.map((vet) => (
            <article
              key={vet.id}
              className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-6 flex flex-col justify-between gap-5 hover:shadow-md transition-shadow"
            >
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary font-display font-bold text-base flex items-center justify-center shrink-0">
                    {vet.initials}
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-lg font-bold text-on-surface truncate">
                      {lang === 'bn' ? vet.nameBn : vet.name}
                    </h2>
                    <p className="text-xs text-on-surface-variant">{vet.credentials}</p>
                    <p className="text-xs font-mono text-primary mt-0.5">
                      Reg: {vet.registrationNo} · {vet.district}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 text-sm">
                  <p className="font-semibold text-on-surface">
                    {lang === 'bn' ? vet.specialtyBn : vet.specialty}
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    {vet.experienceYears} yrs experience · {vet.languages}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-surface-container space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-on-surface">{vet.feeText}</span>
                  <span
                    className={`font-semibold ${
                      vet.availableNow ? 'text-primary' : 'text-on-surface-variant'
                    }`}
                  >
                    {vet.nextSlot}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenBooking(vet)}
                  className="w-full py-2.5 px-4 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">videocam</span>
                  <span>
                    {lang === 'bn' ? 'পরামর্শ বুক করুন' : 'Book Consultation'}
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Scheduled Consultations */}
      {appointments.length > 0 && (
        <section className="w-full px-4 sm:px-6 lg:px-8 py-8 bg-surface-container-low/60 border-t border-outline-variant/30">
          <div className="max-w-7xl mx-auto space-y-4">
            <h2 className="font-display text-xl font-bold text-on-surface">
              {lang === 'bn'
                ? 'আপনার নির্ধারিত টেলিহেলথ পরামর্শসমূহ'
                : 'Your Scheduled Telehealth Consultations'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {appointments.map((appt) => (
                <div
                  key={appt.id}
                  className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-primary">
                      {appt.mode} Consultation · {appt.slot}
                    </div>
                    <div className="font-display text-base font-bold text-on-surface">
                      {appt.vetName}
                    </div>
                    <p className="text-xs text-on-surface-variant">
                      {appt.farmerName} ({appt.phone}) · {appt.district}
                    </p>
                    <p className="text-sm text-on-surface pt-1">
                      Case: {appt.animalOrCrop}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCancelAppointment(appt.id)}
                    className="text-xs font-semibold text-error hover:underline cursor-pointer shrink-0"
                  >
                    Cancel
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Booking Modal */}
      {bookingVet && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setBookingVet(null);
          }}
        >
          <div className="bg-surface-container-lowest rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-xl border border-outline-variant/50 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-primary">
                  Telehealth Booking · {bookingVet.nextSlot}
                </p>
                <h3 className="font-display text-xl font-bold text-on-surface mt-0.5">
                  {lang === 'bn' ? bookingVet.nameBn : bookingVet.name}
                </h3>
                <p className="text-xs text-on-surface-variant">
                  {bookingVet.specialty} · {bookingVet.feeText}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBookingVet(null)}
                aria-label="Close booking dialog"
                className="p-2 rounded-lg hover:bg-surface-container text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded-lg bg-error-container text-on-error-container text-xs font-semibold">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmitBooking} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-on-surface-variant">
                    Your Name
                  </span>
                  <input
                    type="text"
                    value={farmerName}
                    onChange={(e) => setFarmerName(e.target.value)}
                    placeholder="e.g. Md. Rafiq Islam"
                    className="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-on-surface-variant">
                    Mobile Number
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-on-surface-variant">
                    District
                  </span>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-on-surface-variant">
                    Consultation Mode
                  </span>
                  <select
                    value={mode}
                    onChange={(e) => setMode(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="Video">Low-Bandwidth Video Call</option>
                    <option value="Phone">Direct Voice Call</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-on-surface-variant">
                  Animal / Crop &amp; Main Symptom
                </span>
                <input
                  type="text"
                  value={animalOrCrop}
                  onChange={(e) => setAnimalOrCrop(e.target.value)}
                  placeholder="e.g. 2-year dairy cow, fever 104°F & off-feed"
                  className="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-on-surface-variant">
                  Additional Notes (Optional)
                </span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Vaccination history, age, or duration of symptoms..."
                  className="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </label>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setBookingVet(null)}
                  className="px-4 py-2.5 rounded-lg bg-surface-container text-on-surface text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
                >
                  Confirm Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
