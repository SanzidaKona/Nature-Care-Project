import { useState, useRef, useEffect } from 'react';
import { DESIGN_ASSETS, EXPERT_LEADERBOARD, UI_COPY } from '../../data/seed/seedData';
import { VALIDATION_LIMITS } from '../../types/forum';
import { SafeImage } from './SafeImage';

export const PhotoLightboxModal = ({ photos, initialIndex, onClose }) => {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % photos.length);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [photos.length, onClose]);

  const current = photos[index];
  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-on-background/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="max-w-3xl w-full bg-surface-container-lowest rounded-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-surface-container">
          <span className="font-display text-sm font-bold text-on-surface">
            {current.label} ({index + 1} / {photos.length})
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="relative bg-on-background flex items-center justify-center max-h-[70vh]">
          <SafeImage
            src={current.url}
            alt={current.alt}
            className="max-h-[70vh] w-full object-contain"
            fallbackIcon="photo_camera"
          />
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setIndex((i) => (i - 1 + photos.length) % photos.length)}
                className="absolute left-3 p-2 rounded-full bg-surface-container-lowest/90 text-on-surface shadow-md hover:bg-surface-container-lowest"
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => (i + 1) % photos.length)}
                className="absolute right-3 p-2 rounded-full bg-surface-container-lowest/90 text-on-surface shadow-md hover:bg-surface-container-lowest"
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </>
          )}
        </div>
        <div className="px-4 py-3 text-xs text-on-surface-variant bg-surface-container-low">
          {current.alt}
        </div>
      </div>
    </div>
  );
};

export const TelehealthModal = ({
  doctorName,
  isSignedIn,
  onRequireSignIn,
  onConfirmBooking,
  onClose,
}) => {
  const slots = [
    'Today · 4:30 PM – 4:45 PM BST (Emergency Triage)',
    'Today · 6:15 PM – 6:30 PM BST',
    'Tomorrow · 10:00 AM – 10:15 AM BST',
  ];
  const [selectedSlot, setSelectedSlot] = useState(slots[0]);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!isSignedIn) {
      onRequireSignIn();
      return;
    }
    setSaving(true);
    await onConfirmBooking(selectedSlot, notes.trim().slice(0, VALIDATION_LIMITS.NOTES_MAX));
    setSaving(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-on-background/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="max-w-md w-full bg-surface-container-lowest rounded-xl shadow-2xl p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-primary uppercase tracking-wider">
              Veterinary Telehealth Slot
            </p>
            <h3 className="font-display text-lg font-bold text-on-surface mt-0.5">
              Consult with {doctorName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-surface-container text-outline"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleBook} className="space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-on-surface">
              Select Available Video Window
            </label>
            {slots.map((slot) => (
              <label
                key={slot}
                className={`flex items-center gap-2.5 p-3 rounded-lg cursor-pointer text-xs font-medium ${
                  selectedSlot === slot
                    ? 'bg-primary-fixed/40 text-on-primary-fixed font-semibold'
                    : 'bg-surface text-on-surface-variant'
                }`}
              >
                <input
                  type="radio"
                  name="telehealth-slot"
                  checked={selectedSlot === slot}
                  onChange={() => setSelectedSlot(slot)}
                  className="accent-primary"
                />
                <span>{slot}</span>
              </label>
            ))}
          </div>

          <div>
            <label className="block text-xs font-bold text-on-surface mb-1">
              Animal Weight / Fever / Notes (Optional)
            </label>
            <textarea
              rows={3}
              maxLength={VALIDATION_LIMITS.NOTES_MAX}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Cow weight ~320kg, fever 103.4°F, milk clots in right rear quarter..."
              className="w-full px-3 py-2 rounded-lg bg-surface text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-surface text-xs font-semibold text-on-surface"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-lg bg-tertiary-container text-on-tertiary text-xs font-semibold hover:bg-tertiary disabled:opacity-60"
            >
              {saving ? 'Booking...' : isSignedIn ? 'Confirm Slot' : 'Sign in & Confirm'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const InfoDialogModal = ({ mode, onClose }) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-on-background/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="max-w-lg w-full bg-surface-container-lowest rounded-xl shadow-2xl p-6 space-y-4 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-surface-container pb-3">
          <h3 className="font-display text-lg font-bold text-on-surface">
            {mode === 'leaderboard'
              ? '64-District Expert Leaderboard'
              : mode === 'charter'
                ? 'NatureCare Community Charter'
                : '16123 Krishi & Veterinary Emergency Line'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-surface-container text-outline"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {mode === 'leaderboard' && (
          <div className="space-y-3">
            {EXPERT_LEADERBOARD.map((e) => (
              <div
                key={e.name}
                className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low"
              >
                <div className="flex items-center gap-3">
                  <span className="font-tabular font-bold text-sm text-primary w-5">
                    #{e.rank}
                  </span>
                  <SafeImage
                    src={e.avatarUrl}
                    alt={e.name}
                    className="w-9 h-9 rounded-full object-cover"
                    fallbackIcon="person"
                  />
                  <div>
                    <p className="text-sm font-bold text-on-surface">{e.name}</p>
                    <p className="text-xs text-on-surface-variant">
                      {e.district} · {e.solvedLabel}
                    </p>
                  </div>
                </div>
                <span className="font-tabular text-xs font-bold text-primary">
                  +{e.points.toLocaleString()} pts
                </span>
              </div>
            ))}
          </div>
        )}

        {mode === 'charter' && (
          <div className="space-y-3 text-sm text-on-surface-variant leading-relaxed">
            <p>
              NatureCare connects farmers, rooftop gardeners, DLS veterinary doctors, and DAE
              extension officers across all 64 districts of Bangladesh.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-on-surface">Zero Unlicensed Prescriptions:</strong> Only
                verified BVC-registered doctors provide systemic antibiotic schedules.
              </li>
              <li>
                <strong className="text-on-surface">Accurate Field Reporting:</strong> Include
                temperature, duration, and natural daylight photos whenever possible.
              </li>
              <li>
                <strong className="text-on-surface">Notifiable Disease Alert:</strong> Suspected
                anthrax, FMD, or avian influenza must be reported to Upazila DLS immediately.
              </li>
            </ul>
          </div>
        )}

        {mode === 'helpline' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-secondary-fixed text-on-secondary-fixed space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider">Toll-Free National Call</p>
              <p className="font-display font-tabular text-2xl font-bold">16123</p>
              <p className="text-xs text-on-secondary-fixed-variant">
                Krishi Call Center (DAE &amp; DLS Bangladesh) — Sat to Thu, plus 24/7 Livestock
                Emergency Dispatch.
              </p>
            </div>
            <div className="space-y-2 text-xs text-on-surface-variant">
              <p className="font-semibold text-on-surface">When to call 16123 immediately:</p>
              <p>• Sudden cow bloat, milk fever collapse, or high fever (&gt;104.5°F)</p>
              <p>• Suspected PPR in goats or acute Newcastle/Bird Flu mortality in poultry</p>
              <p>• Rapid crop pest invasion across neighboring bighas</p>
            </div>
            <a
              href="tel:16123"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">call</span>
              Call 16123 via Device Dialer
            </a>
          </div>
        )}

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-surface-container text-on-surface text-xs font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
