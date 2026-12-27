"use client";
import { api } from '../../lib/api';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  CloudUpload,
  PawPrint,
  PlusCircle,
  Radio,
  ShieldCheck,
  Stethoscope,
  Video,
  X,
} from 'lucide-react';

const DEFAULT_ANIMALS = [
  { id: 'cow-304', name: 'Dairy Cow - HF Cross', meta: 'Tag #BD-304 · Age 3.5 yrs' },
  { id: 'flock-2', name: 'Broiler Poultry Flock', meta: 'Shed #2 · 1,200 Birds (Day 22)' },
];

export default function BookingModal({
  doctor,
  onClose,
  onConfirmBooking,
  onJoinVideoRoom,
}) {
  const [animals, setAnimals] = useState([]);
  const [selectedAnimalId, setSelectedAnimalId] = useState('');
  const [attachment, setAttachment] = useState(null);
  const [saving, setSaving] = useState(false);
  const [addingAnimal, setAddingAnimal] = useState(false);
  const [newAnimalName, setNewAnimalName] = useState('');
  const [newAnimalMeta, setNewAnimalMeta] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState(null);
  const [slot, setSlot] = useState('Today (Instant)');
  const [channel, setChannel] = useState('Jitsi Meet HD');
  const [confirmedSession, setConfirmedSession] = useState(null);

  const doctorId = doctor?.id;
  useEffect(() => {
    if (!doctorId) return;
    api('/animals')
      .then(({ animals: list }) => {
        setAnimals(list);
        setSelectedAnimalId((current) => current || list[0]?.id || '');
      })
      .catch(() => {}); // guests have no saved animals
  }, [doctorId]);

  if (!doctor) return null;

  const handleAddAnimal = async () => {
    if (!newAnimalName.trim()) return;
    try {
      const { animal } = await api('/animals', {
        method: 'POST',
        body: { name: newAnimalName.trim(), meta: newAnimalMeta.trim() || 'Registered Profile' },
      });
      setAnimals((prev) => [...prev, animal]);
      setSelectedAnimalId(animal.id);
      setNewAnimalName('');
      setNewAnimalMeta('');
      setAddingAnimal(false);
    } catch (err) {
      window.alert(err.status === 401 ? 'Please sign in first.' : err.message);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
      setAttachment(file);
    }
  };

  const handleConfirm = async () => {
    const animalName = animals.find((a) => a.id === selectedAnimalId)?.name;
    if (!animalName) return window.alert('Add or select an animal first (sign in as a farmer).');
    const form = new FormData();
    Object.entries({ doctorId: doctor.id, animalName, slot, channel }).forEach(([k, v]) => form.append(k, v));
    if (symptoms.trim()) form.append('symptoms', symptoms.trim());
    if (attachment) form.append('attachment', attachment);
    setSaving(true);
    try {
      const { appointment } = await api('/appointments', { method: 'POST', body: form });
      const booking = { ...appointment, id: appointment.code };
      setConfirmedSession(booking);
      onConfirmBooking(booking);
    } catch (err) {
      window.alert(err.status === 401 ? 'Please sign in to book.' : err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalDoctorTitle"
    >
      <div className="bg-surface-container-lowest w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-5 sm:p-6 bg-surface-container-low flex items-center justify-between gap-4">
          <div>
            <span className="inline-block text-xs font-bold text-primary">
              Secure Telehealth Session
            </span>
            <h3 id="modalDoctorTitle" className="text-xl font-bold text-on-surface mt-0.5">
              Book Consultation with {doctor.name}
            </h3>
            <p className="text-xs text-on-surface-variant mt-0.5">
              {doctor.modalSubtitle} · Fee: ৳{doctor.fee}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="p-2 text-on-surface-variant hover:text-on-surface rounded-full hover:bg-surface-container transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedSession ? (
          <div className="p-6 space-y-5 overflow-y-auto">
            <div className="p-5 rounded-2xl bg-primary-fixed/30 border border-primary/20 flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-base font-bold text-on-surface">
                  Appointment Confirmed ({confirmedSession.id})
                </h4>
                <p className="text-sm text-on-surface-variant">
                  {confirmedSession.doctorName} · {confirmedSession.animalName} ·{' '}
                  {confirmedSession.slot} ({confirmedSession.channel})
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-container-low space-y-2">
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                Encrypted Jitsi Meet Room Link
              </p>
              <p className="font-mono text-xs sm:text-sm text-primary font-semibold break-all">
                {confirmedSession.jitsiLink}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high cursor-pointer"
              >
                Done
              </button>
              <button
                type="button"
                onClick={() => {
                  onJoinVideoRoom(doctor, confirmedSession.id);
                  onClose();
                }}
                className="px-5 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-bold hover:bg-primary-container flex items-center gap-2 cursor-pointer"
              >
                <Video className="w-4 h-4" />
                <span>Open Live Telehealth Room</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="px-6 py-3 bg-surface-container flex items-center justify-between text-xs font-semibold">
              <div className="flex items-center gap-2 text-primary">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  1
                </span>
                <span>Animal</span>
              </div>
              <div className="w-8 h-px bg-outline-variant/60" />
              <div className="flex items-center gap-2 text-primary">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  2
                </span>
                <span>Symptoms</span>
              </div>
              <div className="w-8 h-px bg-outline-variant/60" />
              <div className="flex items-center gap-2 text-primary">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  3
                </span>
                <span>Slot</span>
              </div>
              <div className="w-8 h-px bg-outline-variant/60" />
              <div className="flex items-center gap-2 text-primary">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  4
                </span>
                <span>Mode</span>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              <div className="space-y-2">
                <label className="text-sm font-bold text-on-surface flex items-center gap-1.5">
                  <PawPrint className="w-4 h-4 text-primary" />
                  <span>Step 1: Select Your Animal or Herd</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {animals.map((animal) => (
                    <label
                      key={animal.id}
                      className={`p-3.5 rounded-xl cursor-pointer flex items-center gap-3 transition-colors border ${
                        selectedAnimalId === animal.id
                          ? 'bg-primary-fixed/25 border-primary'
                          : 'bg-surface-container-low border-transparent hover:bg-surface-container'
                      }`}
                    >
                      <input
                        type="radio"
                        name="animalSelection"
                        checked={selectedAnimalId === animal.id}
                        onChange={() => setSelectedAnimalId(animal.id)}
                        className="accent-primary"
                      />
                      <div>
                        <p className="text-sm font-bold text-on-surface">{animal.name}</p>
                        <p className="text-xs text-on-surface-variant">{animal.meta}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {addingAnimal ? (
                  <div className="p-3 rounded-xl bg-surface-container-low space-y-2 mt-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="e.g. Black Bengal Goat #12"
                        value={newAnimalName}
                        onChange={(e) => setNewAnimalName(e.target.value)}
                        className="px-3 py-1.5 rounded-lg bg-white text-xs border border-outline-variant/40"
                      />
                      <input
                        type="text"
                        placeholder="e.g. Age 2 yrs · 24 kg"
                        value={newAnimalMeta}
                        onChange={(e) => setNewAnimalMeta(e.target.value)}
                        className="px-3 py-1.5 rounded-lg bg-white text-xs border border-outline-variant/40"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={handleAddAnimal}
                        className="px-3 py-1 rounded-lg bg-primary text-on-primary text-xs font-semibold cursor-pointer"
                      >
                        Save Profile
                      </button>
                      <button
                        type="button"
                        onClick={() => setAddingAnimal(false)}
                        className="px-3 py-1 rounded-lg text-xs text-on-surface-variant hover:underline cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setAddingAnimal(true)}
                    className="text-xs text-primary font-semibold flex items-center gap-1 mt-1 hover:underline cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Add new animal or crop profile</span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-symptoms"
                  className="text-sm font-bold text-on-surface flex items-center gap-1.5"
                >
                  <Stethoscope className="w-4 h-4 text-primary" />
                  <span>Step 2: Describe Symptoms & Attach Photos</span>
                </label>
                <textarea
                  id="booking-symptoms"
                  rows={3}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Describe symptoms in Bangla or English (e.g. গরুর দুধ কমে গেছে, পেছনের বাঁট শক্ত ও গরম, তাপমাত্রা ১০৩ ডিগ্রি)..."
                  className="w-full p-3 bg-surface-container-low rounded-xl text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/25"
                />
                <label className="p-4 rounded-xl bg-surface-container-low text-center flex flex-col items-center justify-center gap-1 cursor-pointer hover:bg-surface-container transition-colors border border-dashed border-outline-variant">
                  <CloudUpload className="w-6 h-6 text-primary" />
                  <span className="text-xs font-semibold text-on-surface">
                    {uploadedFileName
                      ? `Attached: ${uploadedFileName}`
                      : 'Upload Photo/Video of Lesion or Animal'}
                  </span>
                  <span className="text-[11px] text-on-surface-variant">
                    Direct clinical attachment · Max 20MB
                  </span>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-on-surface flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>Step 3: Choose Appointment Slot</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { key: 'Today (Instant)', sub: 'In ~5 mins' },
                    { key: 'Today Evening', sub: '07:30 PM Slot' },
                    { key: 'Tomorrow Morning', sub: '10:00 AM Slot' },
                  ].map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setSlot(item.key)}
                      className={`py-2.5 px-3 rounded-lg text-xs font-bold text-center transition-colors cursor-pointer ${
                        slot === item.key
                          ? 'bg-primary-container text-on-primary'
                          : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                      }`}
                    >
                      {item.key}
                      <span
                        className={`block text-[11px] font-normal mt-0.5 ${
                          slot === item.key ? 'opacity-90' : 'text-on-surface-variant'
                        }`}
                      >
                        {item.sub}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-on-surface flex items-center gap-1.5">
                  <Radio className="w-4 h-4 text-primary" />
                  <span>Step 4: Consultation Channel Mode</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    {
                      key: 'Jitsi Meet HD',
                      desc: 'Browser encrypted video link generated upon approval.',
                    },
                    {
                      key: 'Direct Phone',
                      desc: 'Direct GSM phone call straight to mobile.',
                    },
                    {
                      key: 'Physical Visit',
                      desc: 'Upazila Vet Hospital in-person queue token.',
                    },
                  ].map((mode) => (
                    <label
                      key={mode.key}
                      className={`p-3 rounded-xl cursor-pointer flex flex-col gap-1 transition-colors border ${
                        channel === mode.key
                          ? 'bg-primary-fixed/25 border-primary'
                          : 'bg-surface-container-low border-transparent hover:bg-surface-container'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-on-surface">{mode.key}</span>
                        <input
                          type="radio"
                          name="channelMode"
                          checked={channel === mode.key}
                          onChange={() => setChannel(mode.key)}
                          className="accent-primary"
                        />
                      </div>
                      <p className="text-[11px] text-on-surface-variant">{mode.desc}</p>
                    </label>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-surface-container flex items-start gap-2.5 text-xs text-on-surface-variant">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p>
                  Upon doctor acceptance, a private Jitsi Meet room is dynamically deployed. Clinical photographs and prescriptions follow Bangladesh AgroVet telehealth guidelines.
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-6 bg-surface-container-low flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirm}
              disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors shadow-md flex items-center gap-2 cursor-pointer"
              >
                <span>Confirm & Launch Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}