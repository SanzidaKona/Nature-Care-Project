import React, { useRef, useState } from 'react';
import { DISTRICT_OPTIONS, SAMPLE_LEAF_REPORTS } from '../data/naturecareData';
import { SafeImage } from './SafeImage';

export const HomeHub = ({
  language,
  alerts,
  doctors,
  threads,
  upvotedIds,
  onToggleUpvote,
  onNavigate,
  onSelectAlert,
  onBookVideoConsult,
  onOpenAskModal,
  onOpenThread,
  onOpenSampleReports,
  onOpenTelehealthInfo,
}) => {
  const [searchTab, setSearchTab] = useState('plant');
  const [plantQuery, setPlantQuery] = useState('');
  const [plantSymptom, setPlantSymptom] = useState('');
  const [plantDistrict, setPlantDistrict] = useState('');

  const [vetAnimal, setVetAnimal] = useState('');
  const [vetDistrict, setVetDistrict] = useState('');
  const [vetFormat, setVetFormat] = useState('instant');

  const [divisionFilter, setDivisionFilter] = useState('All Bangladesh');

  const fileInputRef = useRef(null);
  const scannerSectionRef = useRef(null);
  const [activeScan, setActiveScan] = useState(SAMPLE_LEAF_REPORTS[0]);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState(null);
  const [isScanning, setIsScanning] = useState(false);

  const filteredDoctors =
    divisionFilter === 'All Bangladesh'
      ? doctors.slice(0, 3)
      : doctors.filter((d) => d.division === divisionFilter).slice(0, 3);

  const handlePlantSearch = (e) => {
    e.preventDefault();
    onNavigate('plant-guides', {
      mode: 'plant',
      query: plantQuery,
      symptom: plantSymptom,
      district: plantDistrict,
    });
  };

  const handleVetSearch = (e) => {
    e.preventDefault();
    onNavigate('find-vet-doctors', {
      mode: 'vet',
      query: '',
      animalType: vetAnimal,
      district: vetDistrict,
      telehealthFormat: vetFormat,
    });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const resultUrl = typeof reader.result === 'string' ? reader.result : null;
      setUploadedPreviewUrl(resultUrl);
      setIsScanning(true);
      setTimeout(() => {
        const fileName = file.name.toLowerCase();
        let matched = SAMPLE_LEAF_REPORTS[0];
        if (fileName.includes('lemon') || fileName.includes('citrus')) {
          matched = SAMPLE_LEAF_REPORTS[1];
        } else if (fileName.includes('blast') || fileName.includes('spot')) {
          matched = SAMPLE_LEAF_REPORTS[2];
        } else {
          const idx = Math.floor(file.size % SAMPLE_LEAF_REPORTS.length);
          matched = SAMPLE_LEAF_REPORTS[idx];
        }
        setActiveScan({
          ...matched,
          reportNumber: `Live Analysis #${8500 + (file.size % 499)}`,
          subject: `${file.name.replace(/\.[^/.]+$/, '')} (Uploaded Specimen)`,
          imageUrl: resultUrl || matched.imageUrl,
        });
        setIsScanning(false);
      }, 950);
    };
    reader.readAsDataURL(file);
  };

  const scrollToScannerAndTrigger = () => {
    scannerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      fileInputRef.current?.click();
    }, 450);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Ambient Spotlight & Hero */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-surface-container-high/40 via-surface to-surface pb-16">
        <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute top-1/4 -right-28 w-96 h-96 rounded-full bg-secondary-container/10 blur-3xl pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-tertiary animate-ping" aria-hidden="true" />
              <span className="text-xs text-primary font-bold tracking-wide uppercase">
                {language === 'bn'
                  ? 'জাতীয় কৃষি-ভেট পোর্টাল বাংলাদেশ'
                  : 'National Agro-Vet Portal Bangladesh'}
              </span>
              <span className="text-on-surface-variant text-xs" aria-hidden="true">
                •
              </span>
              <span className="text-xs text-on-surface-variant font-medium">
                {language === 'bn' ? 'লাইভ সিঙ্ক: ৬৪ জেলা' : 'Live sync: 64 Districts'}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-sm font-medium text-on-surface-variant tabular-nums">
              <span className="material-symbols-outlined text-[16px] text-tertiary">
                verified_user
              </span>
              <span>DLS &amp; Krishi Call Center 16123 Supported</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="font-display text-4xl sm:text-5xl text-on-surface font-bold tracking-tight leading-[1.08] text-balance">
                {language === 'bn' ? (
                  <>
                    আপনার <span className="text-primary underline decoration-primary-fixed decoration-4 underline-offset-4">গাছপালা, ফসল</span> ও{' '}
                    <span className="text-secondary">গবাদিপশুর</span> স্মার্ট ডিজিটাল পরিচর্যা
                  </>
                ) : (
                  <>
                    Smart Digital Care for Your{' '}
                    <span className="text-primary underline decoration-primary-fixed decoration-4 underline-offset-4">
                      Plants, Crops
                    </span>{' '}
                    &amp; <span className="text-secondary">Livestock</span>
                  </>
                )}
              </h1>
              <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
                {language === 'bn'
                  ? 'বাংলাদেশ জুড়ে কৃষক, খামারি, পোষা প্রাণীর অভিভাবক এবং ছাদবাগানিদের জন্য ভেরিফায়েড ভেটেরিনারি টেলিহেলথ, ফসলের রোগ নির্ণয় এবং বিশেষজ্ঞ পরামর্শ।'
                  : 'Empowering farmers, pet parents, and home gardeners across Bangladesh with verified veterinary telehealth, crop disease diagnostics, and peer-to-peer expert advice.'}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href="tel:16123"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-error text-on-error text-sm font-semibold shadow-sm hover:brightness-110 transition-all whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]">e911_emergency</span>
                  <span>{language === 'bn' ? 'জরুরি ভেট কল' : 'Emergency Vet Call'}</span>
                </a>
                <a
                  href="#telehealth"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-sm font-semibold shadow-sm hover:bg-primary-container transition-all whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]">videocam</span>
                  <span>
                    {language === 'bn' ? 'ভিডিও পরামর্শ বুক করুন' : 'Book Video Consultation'}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={scrollToScannerAndTrigger}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-sm font-semibold hover:bg-primary-fixed-dim transition-all whitespace-nowrap cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">document_scanner</span>
                  <span>
                    {language === 'bn' ? 'পাতার রোগ স্ক্যান করুন' : 'Instant Leaf Disease Scan'}
                  </span>
                </button>
                <a
                  href="#community"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-highest text-on-surface text-sm font-semibold hover:bg-surface-container transition-all whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]">forum</span>
                  <span>{language === 'bn' ? 'কমিউনিটিতে জিজ্ঞাসা করুন' : 'Ask Community'}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 relative">
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-lg relative overflow-hidden">
                <div className="flex items-center justify-between pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
                    <span className="text-xs text-on-surface-variant uppercase font-semibold tracking-wide">
                      Triage Desk Live
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-semibold">
                    Active Now
                  </span>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined">health_and_safety</span>
                    </div>
                    <div>
                      <div className="font-display text-xl text-on-surface font-bold tabular-nums">
                        120k+
                      </div>
                      <div className="text-xs text-on-surface-variant">
                        Homesteaders &amp; Commercial Rearing
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary shrink-0">
                      <span className="material-symbols-outlined">verified</span>
                    </div>
                    <div>
                      <div className="font-display text-xl text-on-surface font-bold tabular-nums">
                        4,850+
                      </div>
                      <div className="text-xs text-on-surface-variant">
                        Registered BAU &amp; DLS Qualified Doctors
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <div className="flex justify-between items-center text-xs pb-1.5 text-on-surface-variant font-semibold">
                      <span>Diagnostic Speed</span>
                      <span className="text-primary font-bold tabular-nums">98.4% Accuracy</span>
                    </div>
                    <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-primary h-full rounded-full transition-all duration-700"
                        style={{ width: '98.4%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Integrated Dual-Mode Search Console */}
          <div className="pt-8">
            <div className="bg-surface-container-lowest p-4 lg:p-6 rounded-xl shadow-md">
              <div className="flex flex-wrap items-center gap-2 pb-4">
                <button
                  type="button"
                  onClick={() => setSearchTab('plant')}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                    searchTab === 'plant'
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">psychiatry</span>
                  <span>
                    {language === 'bn'
                      ? 'উদ্ভিদ ও রোগের গাইড খুঁজুন'
                      : 'Search Plant Guides & Diseases'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setSearchTab('vet')}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                    searchTab === 'vet'
                      ? 'bg-secondary text-on-secondary shadow-sm'
                      : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">pets</span>
                  <span>
                    {language === 'bn'
                      ? 'জেলা ও প্রাণী অনুযায়ী ভেট ডাক্তার খুঁজুন'
                      : 'Find Veterinary Doctors by District & Animal'}
                  </span>
                </button>
              </div>

              {searchTab === 'plant' ? (
                <form
                  onSubmit={handlePlantSearch}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
                >
                  <div className="md:col-span-4">
                    <label
                      htmlFor="plant-query-input"
                      className="block text-xs font-semibold text-on-surface-variant pb-1"
                    >
                      Crop or Botanical Specimen
                    </label>
                    <div className="flex items-center bg-surface-container-low px-3 py-2.5 rounded-lg">
                      <span className="material-symbols-outlined text-outline text-[20px] mr-2">
                        energy_savings_leaf
                      </span>
                      <input
                        id="plant-query-input"
                        type="text"
                        value={plantQuery}
                        onChange={(e) => setPlantQuery(e.target.value)}
                        placeholder="e.g. Aman Paddy, Himsagar Mango, Tomato, Rooftop Lemon..."
                        className="w-full bg-transparent text-on-surface text-sm focus:outline-none placeholder:text-outline"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-3">
                    <label
                      htmlFor="plant-symptom-select"
                      className="block text-xs font-semibold text-on-surface-variant pb-1"
                    >
                      Issue / Symptom Type
                    </label>
                    <div className="flex items-center bg-surface-container-low px-3 py-2.5 rounded-lg">
                      <span className="material-symbols-outlined text-outline text-[20px] mr-2">
                        coronavirus
                      </span>
                      <select
                        id="plant-symptom-select"
                        value={plantSymptom}
                        onChange={(e) => setPlantSymptom(e.target.value)}
                        className="w-full bg-transparent text-on-surface text-sm focus:outline-none"
                      >
                        <option value="">All Visible Signs</option>
                        <option value="fungal">Yellowing / Leaf Spot (হলদে দাগ)</option>
                        <option value="borer">Stem Borer / কাটুই পোকা</option>
                        <option value="wilting">Bacterial Wilt (নেতিয়ে পড়া)</option>
                        <option value="soil">Nutrient / NPK Deficiency</option>
                      </select>
                    </div>
                  </div>

                  <div className="md:col-span-3">
                    <label
                      htmlFor="plant-district-select"
                      className="block text-xs font-semibold text-on-surface-variant pb-1"
                    >
                      District / Division
                    </label>
                    <div className="flex items-center bg-surface-container-low px-3 py-2.5 rounded-lg">
                      <span className="material-symbols-outlined text-outline text-[20px] mr-2">
                        location_on
                      </span>
                      <select
                        id="plant-district-select"
                        value={plantDistrict}
                        onChange={(e) => setPlantDistrict(e.target.value)}
                        className="w-full bg-transparent text-on-surface text-sm focus:outline-none"
                      >
                        {DISTRICT_OPTIONS.map((opt) => (
                          <option key={opt.value || 'all'} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-lg bg-primary text-on-primary text-sm font-semibold flex items-center justify-center gap-1.5 shadow-sm hover:bg-primary-container transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">search</span>
                      <span>Search Care</span>
                    </button>
                  </div>
                </form>
              ) : (
                <form
                  onSubmit={handleVetSearch}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
                >
                  <div className="md:col-span-4">
                    <label
                      htmlFor="vet-animal-select"
                      className="block text-xs font-semibold text-on-surface-variant pb-1"
                    >
                      Animal / Livestock Profile
                    </label>
                    <div className="flex items-center bg-surface-container-low px-3 py-2.5 rounded-lg">
                      <span className="material-symbols-outlined text-outline text-[20px] mr-2">
                        pets
                      </span>
                      <select
                        id="vet-animal-select"
                        value={vetAnimal}
                        onChange={(e) => setVetAnimal(e.target.value)}
                        className="w-full bg-transparent text-on-surface text-sm focus:outline-none"
                      >
                        <option value="">Select Category</option>
                        <option value="cattle">Dairy Cattle &amp; Bull (গরু)</option>
                        <option value="goat">Black Bengal Goat / Sheep (ছাগল/ভেড়া)</option>
                        <option value="poultry">Broiler, Layer &amp; Sonali Poultry</option>
                        <option value="companion">Cats &amp; Dogs (পোষা বিড়াল/কুকুর)</option>
                        <option value="duck">Waterfowl / Pigeons (হাঁস/কবুতর)</option>
                      </select>
                    </div>
                  </div>

                  <div className="md:col-span-3">
                    <label
                      htmlFor="vet-district-select"
                      className="block text-xs font-semibold text-on-surface-variant pb-1"
                    >
                      Target District
                    </label>
                    <div className="flex items-center bg-surface-container-low px-3 py-2.5 rounded-lg">
                      <span className="material-symbols-outlined text-outline text-[20px] mr-2">
                        pin_drop
                      </span>
                      <select
                        id="vet-district-select"
                        value={vetDistrict}
                        onChange={(e) => setVetDistrict(e.target.value)}
                        className="w-full bg-transparent text-on-surface text-sm focus:outline-none"
                      >
                        <option value="">Select Location</option>
                        <option value="Dhaka Division">Dhaka Central / Savar / Gazipur</option>
                        <option value="Chittagong Division">Chittagong / Hathazari</option>
                        <option value="Mymensingh Division">Mymensingh Sadar</option>
                        <option value="Rajshahi Division">Pabna / Sirajganj (Dairy Belt)</option>
                        <option value="Sylhet Division">Sylhet Sadar / Haor</option>
                      </select>
                    </div>
                  </div>

                  <div className="md:col-span-3">
                    <label
                      htmlFor="vet-format-select"
                      className="block text-xs font-semibold text-on-surface-variant pb-1"
                    >
                      Telehealth Format
                    </label>
                    <div className="flex items-center bg-surface-container-low px-3 py-2.5 rounded-lg">
                      <span className="material-symbols-outlined text-outline text-[20px] mr-2">
                        video_camera_front
                      </span>
                      <select
                        id="vet-format-select"
                        value={vetFormat}
                        onChange={(e) => setVetFormat(e.target.value)}
                        className="w-full bg-transparent text-on-surface text-sm focus:outline-none"
                      >
                        <option value="instant">Instant Live Consultation</option>
                        <option value="scheduled">Scheduled Jitsi HD Call</option>
                        <option value="onsite">On-field Vet Visit Request</option>
                      </select>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-lg bg-secondary text-on-secondary text-sm font-semibold flex items-center justify-center gap-1.5 shadow-sm hover:bg-on-secondary-container transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">person_search</span>
                      <span>Find Doctors</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Biosecurity & Field Alert Dispatch */}
      <section className="w-full bg-surface-container-low py-10">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-6 gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-3 w-3 relative" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-error" />
                </span>
                <span className="text-xs uppercase tracking-wider text-error font-bold">
                  Biosecurity &amp; Field Alert Dispatch
                </span>
              </div>
              <h2 className="font-display text-2xl text-on-surface font-bold pt-1">
                {language === 'bn'
                  ? 'বিভাগীয় পর্যায়ের সক্রিয় মৌসুমি রোগবালাই সতর্কতা'
                  : 'Active Seasonal Threats Across Divisions'}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('disease-symptom-checker')}
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-container transition-colors cursor-pointer"
            >
              <span>View All 64-District Advisory Feeds</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {alerts.map((alert) => {
              const badgeClasses =
                alert.severityStyle === 'error'
                  ? 'bg-error-container text-on-error-container'
                  : alert.severityStyle === 'secondary'
                    ? 'bg-secondary-fixed text-on-secondary-fixed-variant'
                    : 'bg-surface-container-high text-on-surface-variant';

              return (
                <article
                  key={alert.id}
                  className="bg-surface-container-lowest p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase whitespace-nowrap ${badgeClasses}`}
                      >
                        {language === 'bn' ? alert.severityBn : alert.severity}
                      </span>
                      <span className="text-xs text-on-surface-variant font-medium truncate">
                        {alert.region}
                      </span>
                    </div>
                    <h3 className="font-display text-base text-on-surface font-bold pt-1">
                      {language === 'bn' ? alert.titleBn : alert.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-snug">
                      {language === 'bn' ? alert.summaryBn : alert.summary}
                    </p>
                  </div>
                  <div className="pt-4 flex items-center justify-between text-xs">
                    <span className="text-tertiary font-semibold">{alert.actionTag}</span>
                    <button
                      type="button"
                      onClick={() => onSelectAlert(alert)}
                      className="text-primary hover:underline font-bold flex items-center gap-0.5 cursor-pointer"
                    >
                      <span>Protocol</span>
                      <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Modules Built for Rural & Urban Care */}
      <section className="w-full py-16 bg-surface">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-2xl pb-10">
            <span className="text-xs uppercase font-bold text-primary tracking-wider">
              System Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-on-surface font-bold pt-1 text-balance">
              {language === 'bn'
                ? 'গ্রামীণ খামার ও শহুরে বাগানের জন্য ৪টি মূল মডিউল'
                : 'Core Modules Built for Rural & Urban Care'}
            </h2>
            <p className="text-base text-on-surface-variant pt-2">
              From micro rooftop gardens in Dhaka to commercial dairy farms along the Jamuna basin,
              our four specialized tracks deliver verified solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              onClick={() => onNavigate('plant-guides')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onNavigate('plant-guides')}
              className="group bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="w-14 h-14 rounded-xl bg-primary-fixed flex items-center justify-center text-primary mb-4 group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[30px]">potted_plant</span>
                </div>
                <span className="text-xs text-primary font-bold uppercase tracking-wider">
                  Module 01
                </span>
                <h3 className="font-display text-lg text-on-surface font-bold pt-1 group-hover:text-primary transition-colors">
                  Plant &amp; Vegetable Cultivation
                </h3>
                <p className="text-sm text-on-surface-variant pt-2 leading-relaxed">
                  Step-by-step guidance on precision watering cycles, organic compost enrichment,
                  soil pH testing, and bio-friendly pest prevention methods.
                </p>
                <ul className="space-y-1.5 pt-4 text-sm text-on-surface-variant">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>NPK Balanced Schedules</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Trichoderma Bio-compost</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Rooftop Micro-irrigation</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <span className="inline-flex items-center gap-2 text-primary text-sm font-semibold group-hover:translate-x-1 transition-transform">
                  <span>Explore Guides</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </span>
              </div>
            </div>

            <div
              onClick={() => onNavigate('animal-and-livestock')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onNavigate('animal-and-livestock')}
              className="group bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="w-14 h-14 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary mb-4 group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[30px]">cruelty_free</span>
                </div>
                <span className="text-xs text-secondary font-bold uppercase tracking-wider">
                  Module 02
                </span>
                <h3 className="font-display text-lg text-on-surface font-bold pt-1 group-hover:text-secondary transition-colors">
                  Livestock &amp; Poultry Care
                </h3>
                <p className="text-sm text-on-surface-variant pt-2 leading-relaxed">
                  Targeted livestock protocols covering cattle and goat fattening, broiler/layer
                  vaccination charts, dairy ration formulation, and brooding heat management.
                </p>
                <ul className="space-y-1.5 pt-4 text-sm text-on-surface-variant">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    <span>Silage &amp; TMR Feed Prep</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    <span>Deworming Calibrations</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    <span>Day-Old Chick Brooding</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <span className="inline-flex items-center gap-2 text-secondary text-sm font-semibold group-hover:translate-x-1 transition-transform">
                  <span>View Livestock Hub</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </span>
              </div>
            </div>

            <div
              onClick={() => onNavigate('disease-symptom-checker')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onNavigate('disease-symptom-checker')}
              className="group bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="w-14 h-14 rounded-xl bg-surface-container-high flex items-center justify-center text-tertiary mb-4 group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[30px]">biotech</span>
                </div>
                <span className="text-xs text-tertiary font-bold uppercase tracking-wider">
                  Module 03
                </span>
                <h3 className="font-display text-lg text-on-surface font-bold pt-1 group-hover:text-primary transition-colors">
                  Disease Symptom Library
                </h3>
                <p className="text-sm text-on-surface-variant pt-2 leading-relaxed">
                  Curated repository featuring high-resolution visual symptom pathology, root cause
                  analyses, botanical and clinical triage advice.
                </p>
                <ul className="space-y-1.5 pt-4 text-sm text-on-surface-variant">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                    <span>Photo Symptom Comparison</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                    <span>Emergency On-site First Aid</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                    <span>DLS Certified Remedies</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <span className="inline-flex items-center gap-2 text-primary text-sm font-semibold group-hover:translate-x-1 transition-transform">
                  <span>Access Symptom Checker</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </span>
              </div>
            </div>

            <div
              onClick={() => onNavigate('find-vet-doctors')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onNavigate('find-vet-doctors')}
              className="group bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="w-14 h-14 rounded-xl bg-tertiary-fixed flex items-center justify-center text-tertiary mb-4 group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[30px]">video_chat</span>
                </div>
                <span className="text-xs text-tertiary font-bold uppercase tracking-wider">
                  Module 04
                </span>
                <h3 className="font-display text-lg text-on-surface font-bold pt-1 group-hover:text-primary transition-colors">
                  Veterinary Telehealth Video
                </h3>
                <p className="text-sm text-on-surface-variant pt-2 leading-relaxed">
                  Instant remote consultation via low-bandwidth Jitsi WebRTC video or direct
                  WhatsApp chat with accredited DVM and Agronomist professionals.
                </p>
                <ul className="space-y-1.5 pt-4 text-sm text-on-surface-variant">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                    <span>Digital Prescription PDF</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                    <span>Free Govt Subsidized Slots</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                    <span>Bangla Speech-to-Text Notes</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <span className="inline-flex items-center gap-2 text-primary text-sm font-semibold group-hover:translate-x-1 transition-transform">
                  <span>Connect with Doctors</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Doctors & Telehealth Spotlight */}
      <section className="w-full py-16 bg-surface-container-low" id="telehealth">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs uppercase font-semibold">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
                <span>Live Practitioner Availability</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-on-surface font-bold pt-2">
                {language === 'bn'
                  ? 'বিশেষজ্ঞ ভেটেরিনারি ডাক্তারগণ'
                  : 'Featured Veterinary Specialists'}
              </h2>
              <p className="text-base text-on-surface-variant pt-1">
                Consult with verified Doctors of Veterinary Medicine (DVM) graduated from BAU, SAU,
                CVASU and HSTU.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <label htmlFor="division-filter" className="text-sm text-on-surface-variant">
                Filter division:
              </label>
              <select
                id="division-filter"
                value={divisionFilter}
                onChange={(e) => setDivisionFilter(e.target.value)}
                className="px-3 py-2 rounded-lg bg-surface-container-lowest text-on-surface text-xs font-semibold focus:outline-2 focus:outline-primary"
              >
                <option value="All Bangladesh">All Bangladesh</option>
                <option value="Dhaka Division">Dhaka Division</option>
                <option value="Mymensingh Division">Mymensingh Division</option>
                <option value="Chittagong Division">Chittagong Division</option>
                <option value="Rajshahi Division">Rajshahi Division</option>
                <option value="Sylhet Division">Sylhet Division</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-4 pb-4">
                    <div className="relative shrink-0">
                      <SafeImage
                        src={doc.avatarUrl}
                        alt={`Portrait of ${doc.name}`}
                        className="w-16 h-16 rounded-full object-cover shadow-inner"
                        fallbackIcon="medical_services"
                      />
                      <span
                        className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-surface-container-lowest ${
                          doc.availabilityStatus === 'online'
                            ? 'bg-tertiary-container'
                            : 'bg-secondary-container'
                        }`}
                        title={
                          doc.availabilityStatus === 'online'
                            ? 'Online for video call'
                            : 'In consultation'
                        }
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-display text-lg text-on-surface font-bold truncate">
                          {doc.name}
                        </h3>
                        <span
                          className="material-symbols-outlined text-primary text-[18px]"
                          title="DLS Verified Practitioner"
                        >
                          verified
                        </span>
                      </div>
                      <div className="inline-block px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed-variant text-[11px] font-semibold mt-0.5">
                        {doc.credentials}
                      </div>
                      <div className="text-sm text-on-surface-variant pt-1">{doc.specialty}</div>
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
                      <span
                        className={`text-[10px] block font-semibold ${
                          doc.isFreeSubsidized ? 'text-tertiary' : 'text-on-surface-variant'
                        }`}
                      >
                        {doc.feeNote}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[11px] text-on-surface-variant uppercase font-semibold">
                        Rating
                      </span>
                      <div className="flex items-center justify-end gap-1 text-secondary font-bold tabular-nums">
                        <span className="material-symbols-outlined material-symbols-filled text-[18px]">
                          star
                        </span>
                        <span className="text-base">{doc.rating}</span>
                        <span className="text-on-surface-variant text-[11px] font-normal">
                          ({doc.reviewsCount.toLocaleString()})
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

                <div className="grid grid-cols-3 gap-2 pt-1">
                  <a
                    href={`tel:${doc.phone}`}
                    className="py-2.5 rounded-lg bg-surface-container text-on-surface text-xs font-semibold flex items-center justify-center gap-1 hover:bg-surface-container-high transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">call</span>
                    <span>Call</span>
                  </a>
                  <a
                    href={`https://wa.me/${doc.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2.5 rounded-lg bg-tertiary-container text-on-tertiary text-xs font-semibold flex items-center justify-center gap-1 hover:bg-tertiary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">chat</span>
                    <span>WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onBookVideoConsult(doc)}
                    className="py-2.5 rounded-lg bg-primary text-on-primary text-xs font-semibold flex items-center justify-center gap-1 hover:bg-primary-container transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">videocam</span>
                    <span>Video</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8 text-center">
            <button
              type="button"
              onClick={() => onNavigate('find-vet-doctors')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-lowest text-primary font-semibold text-sm shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <span>Browse Full Roster Across All 64 Districts</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Leaf Disease Scan */}
      <section ref={scannerSectionRef} className="w-full py-16 bg-surface">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-primary text-on-primary rounded-2xl p-6 lg:p-10 relative overflow-hidden shadow-xl">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-primary-fixed/10 blur-2xl pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container text-on-primary text-xs font-semibold">
                  <span className="material-symbols-outlined text-[16px]">photo_camera</span>
                  <span>Botanical Leaf Vision Diagnostics</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-on-primary font-bold">
                  {language === 'bn'
                    ? 'পাতার ছবি তুলুন, ফসল বাঁচান'
                    : 'Snap a Leaf, Save the Harvest'}
                </h2>
                <p className="text-base sm:text-lg text-on-primary-container leading-relaxed">
                  Upload or snap a photo of diseased leaves, blighted stems, or infected crop roots.
                  Identify over 85 common Bangladeshi plant pathogens in under 3 seconds with
                  actionable DAE-verified treatment regimens.
                </p>

                <div className="grid grid-cols-3 gap-4 pt-1">
                  <div className="space-y-0.5">
                    <div className="font-display text-2xl font-bold text-tertiary-fixed tabular-nums">
                      85+
                    </div>
                    <div className="text-xs sm:text-sm text-on-primary-container">
                      Crop Diseases Covered
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="font-display text-2xl font-bold text-tertiary-fixed tabular-nums">
                      2.8s
                    </div>
                    <div className="text-xs sm:text-sm text-on-primary-container">
                      Average Diagnostic Speed
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="font-display text-2xl font-bold text-tertiary-fixed">
                      Offline
                    </div>
                    <div className="text-xs sm:text-sm text-on-primary-container">
                      Field Cache Support
                    </div>
                  </div>
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <label className="cursor-pointer inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-surface-container-lowest text-primary font-semibold text-sm shadow-md hover:bg-surface-container transition-all">
                    <span className="material-symbols-outlined text-[20px]">upload_file</span>
                    <span>
                      {isScanning ? 'Analyzing Leaf Tissue...' : 'Upload Leaf Image to Test'}
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={onOpenSampleReports}
                    className="inline-flex items-center gap-1 text-on-primary-container hover:text-on-primary text-sm font-semibold cursor-pointer"
                  >
                    <span>View Sample Detection Reports</span>
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span className="text-xs text-on-primary-container">Test preset specimen:</span>
                  {SAMPLE_LEAF_REPORTS.map((rep) => (
                    <button
                      key={rep.id}
                      type="button"
                      onClick={() => {
                        setUploadedPreviewUrl(null);
                        setIsScanning(true);
                        setTimeout(() => {
                          setActiveScan(rep);
                          setIsScanning(false);
                        }, 350);
                      }}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        activeScan.id === rep.id && !uploadedPreviewUrl
                          ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                          : 'bg-primary-container text-on-primary hover:bg-tertiary-container'
                      }`}
                    >
                      {rep.subject.split('(')[0].trim()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="bg-surface-container-lowest text-on-surface rounded-xl p-4 shadow-2xl space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-surface-container-low gap-2">
                    <span className="text-xs text-on-surface-variant font-bold uppercase tabular-nums">
                      {activeScan.reportNumber}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container text-[11px] font-semibold truncate">
                      {isScanning ? 'Scanning Specimen...' : activeScan.diseaseName}
                    </span>
                  </div>

                  <div className="relative rounded-lg overflow-hidden h-44 bg-surface-container">
                    <SafeImage
                      src={uploadedPreviewUrl || activeScan.imageUrl}
                      alt={activeScan.subject}
                      className={`w-full h-full object-cover transition-opacity duration-300 ${
                        isScanning ? 'opacity-50' : 'opacity-100'
                      }`}
                      fallbackIcon="eco"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-transparent to-transparent flex items-end p-3">
                      <span className="text-inverse-on-surface text-xs font-semibold">
                        Subject: {activeScan.subject}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-1 text-sm">
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-on-surface-variant">Pathogen:</span>
                      <span className="font-semibold text-primary text-right">
                        {activeScan.pathogen}
                      </span>
                    </div>
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-on-surface-variant">Confidence Score:</span>
                      <span className="font-semibold text-on-surface tabular-nums">
                        {activeScan.confidence}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-surface-container text-on-surface text-[13px] leading-snug">
                      <strong>Recommended Field Action:</strong> {activeScan.recommendedAction}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Community Questions & Verified Answers */}
      <section className="w-full py-16 bg-surface-container-low" id="community">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 gap-4">
            <div>
              <span className="text-xs uppercase font-bold text-primary tracking-wider">
                Peer &amp; Specialist Knowledge Exchange
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-on-surface font-bold pt-1">
                {language === 'bn'
                  ? 'সাম্প্রতিক কমিউনিটি প্রশ্ন ও ভেরিফায়েড উত্তর'
                  : 'Recent Community Questions & Verified Answers'}
              </h2>
              <p className="text-base text-on-surface-variant pt-1">
                Thousands of practical farming, rooftop gardening, and pet problems solved daily by
                our verified community.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAskModal}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary text-on-primary text-sm font-semibold shadow-sm hover:bg-primary-container transition-all shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">add_comment</span>
              <span>{language === 'bn' ? 'আপনার সমস্যা জিজ্ঞাসা করুন' : 'Ask Your Problem Now'}</span>
            </button>
          </div>

          <div className="space-y-4">
            {threads.slice(0, 3).map((thread) => {
              const isUpvoted = upvotedIds.includes(thread.id);
              const badgeColor =
                thread.categoryType === 'livestock'
                  ? 'bg-secondary-fixed text-on-secondary-fixed'
                  : 'bg-primary-fixed text-on-primary-fixed-variant';

              return (
                <article
                  key={thread.id}
                  className="bg-surface-container-lowest rounded-xl p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col lg:flex-row gap-4 items-start">
                    {thread.imageUrl && (
                      <div className="w-full lg:w-48 h-32 rounded-lg overflow-hidden shrink-0">
                        <SafeImage
                          src={thread.imageUrl}
                          alt={thread.imageAlt || thread.title}
                          className="w-full h-full object-cover"
                          fallbackIcon="photo_library"
                        />
                      </div>
                    )}

                    <div className="flex-1 space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeColor}`}
                        >
                          {thread.category}
                        </span>
                        <span className="text-xs text-on-surface-variant font-medium">
                          • Asked by {thread.author}, {thread.location} • {thread.timeAgo}
                        </span>
                      </div>

                      <h3
                        onClick={() => onOpenThread(thread)}
                        className="font-display text-lg text-on-surface font-bold hover:text-primary transition-colors cursor-pointer"
                      >
                        {thread.title}
                      </h3>
                      <p className="text-sm text-on-surface-variant line-clamp-2">{thread.body}</p>

                      <div className="mt-3 p-3 rounded-lg bg-surface-container-low flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0">
                          <span className="material-symbols-outlined text-[18px]">verified</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold text-on-surface">
                              {thread.expertAnswer.name}
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-semibold">
                              {thread.expertAnswer.badge}
                            </span>
                          </div>
                          <p className="text-[13px] text-on-surface-variant pt-0.5 leading-relaxed">
                            {thread.expertAnswer.answer}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 text-xs font-semibold text-on-surface-variant">
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => onToggleUpvote(thread.id)}
                            className={`flex items-center gap-1 transition-colors cursor-pointer ${
                              isUpvoted ? 'text-primary font-bold' : 'hover:text-primary'
                            }`}
                          >
                            <span className="material-symbols-outlined text-[18px]">thumb_up</span>
                            <span className="tabular-nums">
                              {thread.upvotes + (isUpvoted ? 1 : 0)} Upvotes
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenThread(thread)}
                            className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              chat_bubble_outline
                            </span>
                            <span className="tabular-nums">{thread.comments.length} Comments</span>
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenThread(thread)}
                          className="text-primary font-bold hover:underline cursor-pointer"
                        >
                          Read Full Thread →
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Download App / SMS Care & Jitsi Telehealth Explainer Banner */}
      <section className="w-full py-16 bg-surface">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-gradient-to-br from-inverse-surface via-inverse-surface to-tertiary text-inverse-on-surface rounded-2xl p-6 lg:p-10 shadow-xl overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary text-xs font-semibold">
                  <span className="material-symbols-outlined text-[16px]">signal_cellular_alt</span>
                  <span>Ultra-Low Data Architecture (2G/3G Optimized)</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-inverse-on-surface font-bold">
                  Instant Veterinary Video &amp; SMS Diagnostics from Any Field
                </h2>
                <p className="text-base sm:text-lg text-surface-container leading-relaxed">
                  No expensive apps or broadband required. NatureCare operates seamlessly via
                  encrypted Jitsi WebRTC calls in your mobile browser, or via short-code SMS triage
                  when cellular data is unavailable.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 text-sm text-surface-container">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-tertiary-fixed text-[24px]">
                      phonelink_setup
                    </span>
                    <span>Zero Installation Browser Calling</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-tertiary-fixed text-[24px]">
                      sms
                    </span>
                    <span>Free SMS Symptom Prompts to 16123</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-tertiary-fixed text-[24px]">
                      security
                    </span>
                    <span>End-to-End Encrypted Prescriptions</span>
                  </div>
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenTelehealthInfo('apk')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed font-semibold text-sm shadow-md hover:bg-tertiary-fixed-dim transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">download</span>
                    <span>Download Android APK (6.4 MB)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenTelehealthInfo('jitsi')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface-container-highest/20 text-inverse-on-surface font-semibold text-sm hover:bg-surface-container-highest/30 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">play_circle</span>
                    <span>Watch 1-Minute Jitsi How-To</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <div className="w-full max-w-sm bg-surface-container-lowest/10 backdrop-blur-md rounded-xl p-4 space-y-3 border border-surface-container-highest/10">
                  <div className="flex items-center justify-between text-surface-container text-xs font-semibold">
                    <span>Direct Telehealth Bridge</span>
                    <span className="text-tertiary-fixed">Jitsi WebRTC</span>
                  </div>

                  <div className="bg-surface-container-lowest/5 p-3 rounded-lg flex items-center gap-3">
                    <span className="material-symbols-outlined text-tertiary-fixed text-[28px]">
                      speed
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-inverse-on-surface">
                        Data Consumption
                      </div>
                      <div className="text-xs text-surface-container">
                        Less than 15MB per 10-minute video session
                      </div>
                    </div>
                  </div>

                  <div className="bg-surface-container-lowest/5 p-3 rounded-lg flex items-center gap-3">
                    <span className="material-symbols-outlined text-secondary-fixed text-[28px]">
                      description
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-inverse-on-surface">
                        Digital Rx Dispatch
                      </div>
                      <div className="text-xs text-surface-container">
                        Instant SMS copy sent to farmer&apos;s feature phone
                      </div>
                    </div>
                  </div>

                  <div className="bg-surface-container-lowest/5 p-3 rounded-lg flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary-fixed text-[28px]">
                      verified_user
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-inverse-on-surface">
                        BAU / DLS Record Sync
                      </div>
                      <div className="text-xs text-surface-container">
                        Official registration number verified for all doctors
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
