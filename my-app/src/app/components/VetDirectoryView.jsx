import React, { useMemo, useState } from 'react';
import { SafeImage } from './SafeImage';

export const VetDirectoryView = ({
  language,
  doctors,
  initialIntent,
  onBookVideoConsult,
}) => {
  const [division, setDivision] = useState(initialIntent?.district || 'All Bangladesh');
  const [species, setSpecies] = useState(initialIntent?.animalType || '');
  const [format, setFormat] = useState(initialIntent?.telehealthFormat || '');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return doctors.filter((doc) => {
      const matchDiv =
        !division || division === 'All Bangladesh' || doc.division === division;
      const matchSpecies = !species || doc.speciesTags.includes(species);
      const matchFormat = !format || doc.telehealthFormats.includes(format);
      const q = query.toLowerCase();
      const matchQ =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.specialty.toLowerCase().includes(q) ||
        doc.district.toLowerCase().includes(q);
      return matchDiv && matchSpecies && matchFormat && matchQ;
    });
  }, [doctors, division, species, format, query]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Module 04 • BAU, SAU, CVASU &amp; HSTU Verified Roster
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-on-surface pt-1">
          {language === 'bn'
            ? 'নিবন্ধিত ভেটেরিনারি ডাক্তার খুঁজুন'
            : 'Find Verified Veterinary Doctors'}
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant pt-1 max-w-2xl">
          Instant low-bandwidth Jitsi video consultations, WhatsApp triage, or toll-free 16123
          coordination across Bangladesh.
        </p>
      </div>

      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
        <div className="md:col-span-3">
          <label className="block text-xs font-semibold text-on-surface-variant pb-1">
            Doctor or District
          </label>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name or specialty..."
            className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm text-on-surface focus:outline-none"
          />
        </div>
        <div className="md:col-span-3">
          <label className="block text-xs font-semibold text-on-surface-variant pb-1">
            Division
          </label>
          <select
            value={division}
            onChange={(e) => setDivision(e.target.value)}
            className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm text-on-surface focus:outline-none"
          >
            <option value="All Bangladesh">All Bangladesh</option>
            <option value="Dhaka Division">Dhaka Division</option>
            <option value="Mymensingh Division">Mymensingh Division</option>
            <option value="Chittagong Division">Chittagong Division</option>
            <option value="Rajshahi Division">Rajshahi Division</option>
            <option value="Sylhet Division">Sylhet Division</option>
          </select>
        </div>
        <div className="md:col-span-3">
          <label className="block text-xs font-semibold text-on-surface-variant pb-1">
            Animal Profile
          </label>
          <select
            value={species}
            onChange={(e) => setSpecies(e.target.value)}
            className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm text-on-surface focus:outline-none"
          >
            <option value="">All Animals</option>
            <option value="cattle">Dairy Cattle &amp; Bull</option>
            <option value="goat">Black Bengal Goat / Sheep</option>
            <option value="poultry">Poultry / Broiler / Layer</option>
            <option value="companion">Cats &amp; Dogs</option>
            <option value="duck">Waterfowl / Ducks</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-on-surface-variant pb-1">
            Format
          </label>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm text-on-surface focus:outline-none"
          >
            <option value="">Any Format</option>
            <option value="instant">Instant Video</option>
            <option value="scheduled">Scheduled Call</option>
            <option value="onsite">On-field Visit</option>
          </select>
        </div>
        <div className="md:col-span-1">
          <button
            type="button"
            onClick={() => {
              setDivision('All Bangladesh');
              setSpecies('');
              setFormat('');
              setQuery('');
            }}
            className="w-full py-2 rounded-lg bg-surface-container text-xs font-semibold hover:bg-surface-container-high cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((doc) => (
          <div
            key={doc.id}
            className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start gap-4 pb-4">
                <div className="relative shrink-0">
                  <SafeImage
                    src={doc.avatarUrl}
                    alt={doc.name}
                    className="w-16 h-16 rounded-full object-cover"
                    fallbackIcon="medical_services"
                  />
                  <span
                    className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-surface-container-lowest ${
                      doc.availabilityStatus === 'online'
                        ? 'bg-tertiary-container'
                        : 'bg-secondary-container'
                    }`}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display text-lg font-bold text-on-surface truncate">
                      {doc.name}
                    </h3>
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      verified
                    </span>
                  </div>
                  <div className="inline-block px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed-variant text-[11px] font-semibold mt-0.5">
                    {doc.credentials}
                  </div>
                  <div className="text-sm text-on-surface-variant pt-1">{doc.specialty}</div>
                  <div className="text-[11px] text-outline pt-0.5 tabular-nums">
                    Reg: {doc.bvcRegNo}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 py-3 bg-surface-container-low rounded-lg px-3 mb-4">
                <div>
                  <span className="block text-[11px] text-on-surface-variant uppercase font-semibold">
                    Consult Fee
                  </span>
                  <span
                    className={`font-display text-xl font-bold tabular-nums ${
                      doc.isFreeSubsidized ? 'text-tertiary' : 'text-primary'
                    }`}
                  >
                    {doc.feeLabel}
                  </span>
                  <span className="text-[10px] text-on-surface-variant block">{doc.feeNote}</span>
                </div>
                <div className="text-right">
                  <span className="block text-[11px] text-on-surface-variant uppercase font-semibold">
                    Rating
                  </span>
                  <div className="flex items-center justify-end gap-1 text-secondary font-bold tabular-nums">
                    <span className="material-symbols-outlined material-symbols-filled text-[18px]">
                      star
                    </span>
                    <span>{doc.rating}</span>
                    <span className="text-on-surface-variant text-[11px] font-normal">
                      ({doc.reviewsCount})
                    </span>
                  </div>
                  <span className="text-[10px] text-tertiary font-semibold block">
                    {doc.availabilityText}
                  </span>
                </div>
              </div>

              <div className="space-y-1 text-sm text-on-surface-variant pb-4">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    location_on
                  </span>
                  <span>{doc.district}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    translate
                  </span>
                  <span>{doc.languages}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <a
                href={`tel:${doc.phone}`}
                className="py-2.5 rounded-lg bg-surface-container text-on-surface text-xs font-semibold flex items-center justify-center gap-1 hover:bg-surface-container-high"
              >
                <span className="material-symbols-outlined text-[16px]">call</span>
                <span>Call</span>
              </a>
              <a
                href={`https://wa.me/${doc.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 rounded-lg bg-tertiary-container text-on-tertiary text-xs font-semibold flex items-center justify-center gap-1 hover:bg-tertiary"
              >
                <span className="material-symbols-outlined text-[16px]">chat</span>
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onBookVideoConsult(doc)}
                className="py-2.5 rounded-lg bg-primary text-on-primary text-xs font-semibold flex items-center justify-center gap-1 hover:bg-primary-container cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">videocam</span>
                <span>Video</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};