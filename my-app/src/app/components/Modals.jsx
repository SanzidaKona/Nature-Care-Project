import React, { useState } from 'react';
import { SAMPLE_LEAF_REPORTS } from '../data/naturecareData';
import { SafeImage } from './SafeImage';

export const AlertProtocolModal = ({ alert, onClose, onBookVet }) => {
  if (!alert) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-2xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-surface-container pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container text-xs font-bold uppercase">
                {alert.severity}
              </span>
              <span className="text-xs font-semibold text-on-surface-variant">{alert.region}</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-on-surface mt-1.5">{alert.title}</h2>
            <p className="text-xs font-semibold text-primary mt-0.5">{alert.protocol.pathogen}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="space-y-3 text-sm">
          <div>
            <h3 className="font-display font-bold text-on-surface text-sm uppercase tracking-wide pb-1">
              Key Field Symptoms
            </h3>
            <ul className="space-y-1.5 text-on-surface-variant">
              {alert.protocol.symptoms.map((sym, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-error text-[16px] mt-0.5">
                    warning
                  </span>
                  <span>{sym}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low space-y-2">
            <h3 className="font-display font-bold text-primary text-sm uppercase tracking-wide">
              Immediate Biosecurity &amp; Field Action
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-on-surface">
              {alert.protocol.immediateSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="p-3.5 rounded-xl bg-primary-fixed/30 text-on-surface">
            <strong className="text-primary">Clinical / Agronomic Remedy: </strong>
            {alert.protocol.dosageAndRemedy}
          </div>

          <div className="p-3.5 rounded-xl bg-secondary-fixed/50 text-on-secondary-fixed text-xs">
            <strong>Quarantine Advisory: </strong>
            {alert.protocol.quarantineNotice}
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-surface-container">
          <a
            href="tel:16123"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary hover:underline"
          >
            <span className="material-symbols-outlined text-[16px]">call</span>
            <span>{alert.protocol.helplineExtension}</span>
          </a>
          <div className="flex items-center gap-2">
            {alert.category === 'livestock' && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookVet();
                }}
                className="px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold cursor-pointer"
              >
                Consult Vet Specialist
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-surface-container text-on-surface text-xs font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const VideoConsultModal = ({ doctor, onClose }) => {
  const [farmerName, setFarmerName] = useState('');
  const [phone, setPhone] = useState('');
  const [animalProfile, setAnimalProfile] = useState('Dairy Cattle (গরু)');
  const [symptoms, setSymptoms] = useState('');
  const [bookingStep, setBookingStep] = useState('form');
  const [micMuted, setMicMuted] = useState(false);

  if (!doctor) return null;

  const roomCode = `NatureCare-${doctor.bvcRegNo}-BD`;

  const handleStartRoom = (e) => {
    e.preventDefault();
    setBookingStep('live');
  };

  const handleDownloadRx = () => {
    const content = [
      'NATURECARE BANGLADESH — DIGITAL VETERINARY PRESCRIPTION',
      `Reference Room: ${roomCode}`,
      `Date: ${new Date().toLocaleDateString()}`,
      `Veterinarian: ${doctor.name} (${doctor.credentials}, Reg: ${doctor.bvcRegNo})`,
      `Patient/Farmer: ${farmerName || 'Registered Farmer'} (${phone || '017XXXXXXXX'})`,
      `Animal Profile: ${animalProfile}`,
      `Reported Signs: ${symptoms || 'Routine triage & ration guidance'}`,
      'Advice: Maintain hydration, isolate symptomatic animals, and follow DLS follow-up protocol via 16123.',
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NatureCare-Rx-${doctor.bvcRegNo}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-surface-container pb-3">
          <div className="flex items-center gap-3">
            <SafeImage
              src={doctor.avatarUrl}
              alt={doctor.name}
              className="w-12 h-12 rounded-full object-cover"
              fallbackIcon="medical_services"
            />
            <div>
              <h2 className="font-display text-lg font-bold text-on-surface">{doctor.name}</h2>
              <p className="text-xs text-primary font-semibold">
                {doctor.credentials} • Fee: {doctor.feeLabel}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {bookingStep === 'form' ? (
          <form onSubmit={handleStartRoom} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant pb-1">
                  Your Name (Farmer / Pet Parent)
                </label>
                <input
                  required
                  type="text"
                  value={farmerName}
                  onChange={(e) => setFarmerName(e.target.value)}
                  placeholder="e.g. Rafiqul Islam"
                  className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm focus:outline-2 focus:outline-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant pb-1">
                  Mobile Number (for SMS Rx)
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm focus:outline-2 focus:outline-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant pb-1">
                Animal / Livestock Category
              </label>
              <select
                value={animalProfile}
                onChange={(e) => setAnimalProfile(e.target.value)}
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm focus:outline-2 focus:outline-primary"
              >
                <option>Dairy Cattle (গরু)</option>
                <option>Black Bengal Goat (ছাগল)</option>
                <option>Broiler / Layer Poultry</option>
                <option>Cat / Dog (পোষা প্রাণী)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant pb-1">
                Describe Symptoms / Duration
              </label>
              <textarea
                rows={3}
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Fever, appetite loss, blister or respiratory signs..."
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm focus:outline-2 focus:outline-primary"
              />
            </div>

            <div className="p-3 rounded-lg bg-primary-fixed/30 text-xs text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[18px]">
                signal_cellular_alt
              </span>
              <span>
                Low-bandwidth Jitsi WebRTC mode uses under 15MB per 10-minute session over 2G/3G.
              </span>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-surface-container text-sm font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">videocam</span>
                <span>Launch Video Triage Room</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="bg-inverse-surface text-inverse-on-surface rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-tertiary-container text-on-tertiary font-semibold">
                  Low-Data WebRTC Ready
                </span>
                <span className="tabular-nums text-surface-container">Room: {roomCode}</span>
              </div>

              <div className="h-44 rounded-lg bg-surface-container-highest/10 border border-surface-container-highest/20 flex flex-col items-center justify-center text-center p-4">
                <SafeImage
                  src={doctor.avatarUrl}
                  alt={doctor.name}
                  className="w-16 h-16 rounded-full object-cover mb-2 ring-2 ring-tertiary-fixed"
                  fallbackIcon="videocam"
                />
                <div className="font-display font-bold text-base">{doctor.name}</div>
                <div className="text-xs text-tertiary-fixed mt-0.5">
                  Connected to Triage Desk • {animalProfile}
                </div>
                <div className="text-[11px] text-surface-container mt-1">
                  Farmer: {farmerName || 'Guest'} • SMS Rx target: {phone || '16123 Sync'}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setMicMuted((m) => !m)}
                  className="px-3.5 py-2 rounded-lg bg-surface-container-highest/20 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {micMuted ? 'mic_off' : 'mic'}
                  </span>
                  <span>{micMuted ? 'Unmute Mic' : 'Mute Mic'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadRx}
                  className="px-3.5 py-2 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">description</span>
                  <span>Download Digital Rx</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-2 rounded-lg bg-error text-on-error text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">call_end</span>
                  <span>End Call</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const AskQuestionModal = ({ open, onClose, onSubmitQuestion }) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [categoryType, setCategoryType] = useState('plant');
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');

  if (!open) return null;

  const categoryLabels = {
    plant: 'Plants & Crops',
    livestock: 'Cattle & Goats',
    poultry: 'Poultry & Ducks',
    pet: 'Companion Pets',
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    onSubmitQuestion({
      title: title.trim(),
      body: body.trim(),
      category: categoryLabels[categoryType],
      categoryType,
      author: author.trim() || 'Farmer Member',
      location: location.trim() || 'Bangladesh',
    });
    setTitle('');
    setBody('');
    setAuthor('');
    setLocation('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-surface-container pb-3">
          <div>
            <h2 className="font-display text-xl font-bold text-on-surface">
              Ask Your Plant or Animal Question
            </h2>
            <p className="text-xs text-on-surface-variant">
              Routed to verified DAE Agronomists &amp; DLS Veterinary Officers.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant pb-1">
                Your Name
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Kamal Uddin"
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm focus:outline-2 focus:outline-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant pb-1">
                District / Upazila
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Bogura Sadar"
                className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm focus:outline-2 focus:outline-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant pb-1">
              Category
            </label>
            <select
              value={categoryType}
              onChange={(e) => setCategoryType(e.target.value)}
              className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm focus:outline-2 focus:outline-primary"
            >
              <option value="plant">Plants, Crops &amp; Rooftop Gardening</option>
              <option value="livestock">Dairy Cattle &amp; Black Bengal Goat</option>
              <option value="poultry">Broiler, Layer &amp; Duck Farming</option>
              <option value="pet">Cats &amp; Dogs</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant pb-1">
              Question Headline (Bangla or English)
            </label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. টমেটো গাছের পাতা কুঁকড়ে যাচ্ছে কী করবো?"
              className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm focus:outline-2 focus:outline-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant pb-1">
              Detailed Symptoms &amp; Age / Stage
            </label>
            <textarea
              required
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Describe visible spots, duration, feed or fertilizer applied..."
              className="w-full bg-surface-container-low px-3 py-2 rounded-lg text-sm focus:outline-2 focus:outline-primary"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-surface-container text-sm font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold cursor-pointer"
            >
              Publish Question
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const ThreadDetailModal = ({ thread, onClose, onAddComment }) => {
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentBody, setCommentBody] = useState('');

  if (!thread) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!commentBody.trim()) return;
    onAddComment(thread.id, commentAuthor.trim() || 'Community Member', commentBody.trim());
    setCommentAuthor('');
    setCommentBody('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-2xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-surface-container pb-3">
          <div>
            <span className="text-xs font-bold text-primary">{thread.category}</span>
            <h2 className="font-display text-xl font-bold text-on-surface mt-0.5">
              {thread.title}
            </h2>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Asked by {thread.author}, {thread.location} • {thread.timeAgo}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {thread.imageUrl && (
          <div className="h-52 rounded-xl overflow-hidden">
            <SafeImage
              src={thread.imageUrl}
              alt={thread.imageAlt || thread.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <p className="text-sm text-on-surface leading-relaxed">{thread.body}</p>

        <div className="p-4 rounded-xl bg-primary-fixed/30 space-y-1">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
            <span className="text-xs font-bold text-on-surface">{thread.expertAnswer.name}</span>
            <span className="px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-semibold">
              {thread.expertAnswer.badge}
            </span>
          </div>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {thread.expertAnswer.answer}
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-display text-sm font-bold text-on-surface">
            Discussion ({thread.comments.length})
          </h3>
          <div className="space-y-2.5">
            {thread.comments.map((c) => (
              <div key={c.id} className="p-3 rounded-lg bg-surface-container-low text-sm">
                <div className="flex items-center justify-between text-xs pb-1">
                  <span className="font-bold text-on-surface">
                    {c.author} • <span className="font-normal text-primary">{c.role}</span>
                  </span>
                  <span className="text-on-surface-variant">{c.timestamp}</span>
                </div>
                <p className="text-on-surface-variant text-xs leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-2 pt-2 border-t border-surface-container">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                type="text"
                value={commentAuthor}
                onChange={(e) => setCommentAuthor(e.target.value)}
                placeholder="Your name (optional)"
                className="bg-surface-container-low px-3 py-2 rounded-lg text-xs focus:outline-2 focus:outline-primary"
              />
              <input
                required
                type="text"
                value={commentBody}
                onChange={(e) => setCommentBody(e.target.value)}
                placeholder="Share advice or follow-up observation..."
                className="sm:col-span-2 bg-surface-container-low px-3 py-2 rounded-lg text-xs focus:outline-2 focus:outline-primary"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold cursor-pointer"
              >
                Post Reply
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export const SampleReportsModal = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-3xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-surface-container pb-3">
          <div>
            <h2 className="font-display text-xl font-bold text-on-surface">
              Verified Botanical Detection Reports
            </h2>
            <p className="text-xs text-on-surface-variant">
              Reference diagnostics validated by DAE Plant Pathology specialists.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="space-y-4">
          {SAMPLE_LEAF_REPORTS.map((rep) => (
            <div
              key={rep.id}
              className="p-4 rounded-xl bg-surface-container-low grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
            >
              <div className="md:col-span-4 h-32 rounded-lg overflow-hidden">
                <SafeImage
                  src={rep.imageUrl}
                  alt={rep.subject}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-8 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-primary">{rep.reportNumber}</span>
                  <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-semibold">
                    {rep.diseaseName}
                  </span>
                </div>
                <div className="font-display text-base font-bold text-on-surface">
                  {rep.subject} — {rep.diseaseNameBn}
                </div>
                <p className="text-on-surface-variant">
                  <strong>Pathogen:</strong> {rep.pathogen} ({rep.confidence})
                </p>
                <p className="text-on-surface">
                  <strong>Action:</strong> {rep.recommendedAction}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const InfoDialogModal = ({ topic, onClose }) => {
  if (!topic) return null;

  const contentMap = {
    apk: {
      title: 'NatureCare Offline-Ready Field Guide & Android Companion (6.4 MB)',
      body: 'Designed for low-connectivity rural unions across Bangladesh. Save this web hub directly to your Android home screen ("Add to Home Screen") for cached access to 85+ crop disease charts, DLS vaccination tables, and 16123 short-code SMS triage templates without cellular data.',
    },
    jitsi: {
      title: '1-Minute Jitsi WebRTC Telehealth Guide',
      body: '1. Select a verified veterinarian from the Find Vet Doctors tab and click "Video". 2. Enter your mobile number so your digital prescription arrives via SMS. 3. Grant camera/microphone access in Chrome or Safari—the session automatically adapts to 2G/3G speeds under 15MB per 10 minutes.',
    },
    guidelines: {
      title: 'NatureCare Community Guidelines',
      body: 'Always share clear symptoms, district location, and species/crop age. Never post unverified antibiotic dosages for poultry or cattle—clinical prescriptions are authored strictly by BVC-registered DVM doctors and DAE agriculture officers.',
    },
    privacy: {
      title: 'Privacy Policy',
      body: 'Farmer phone numbers and animal health records are used solely to dispatch digital veterinary prescriptions and regional outbreak alerts. No personal telemetry is sold or shared with third-party advertisers.',
    },
    terms: {
      title: 'Terms of Veterinary Service',
      body: 'Remote telehealth triage provides rapid clinical guidance and first-aid stabilization. For surgical emergencies, dystocia, or severe anthrax/FMD outbreaks, immediately contact your Upazila Livestock Hospital or dial 16123.',
    },
    security: {
      title: 'Security & Data Protection',
      body: 'All WebRTC telehealth streams are encrypted end-to-end. Registered practitioners are verified against Bangladesh Veterinary Council (BVC) and Department of Livestock Services (DLS) credentials.',
    },
  };

  const info = contentMap[topic];

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-on-surface">{info.title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <p className="text-sm text-on-surface-variant leading-relaxed">{info.body}</p>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold cursor-pointer"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
