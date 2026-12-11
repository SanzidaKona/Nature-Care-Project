"use client";
import { BadgeCheck, Video, X } from 'lucide-react';

export default function CredentialsModal({ doctor, onClose, onBook }) {
  if (!doctor) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-surface-container-lowest w-full max-w-lg rounded-2xl shadow-2xl p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={doctor.avatarUrl}
              alt={doctor.name}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-xl object-cover"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-lg font-bold text-on-surface">{doctor.name}</h3>
                <BadgeCheck className="w-4 h-4 text-primary" />
              </div>
              <p className="text-xs text-on-surface-variant">{doctor.degree}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close credentials"
            className="p-1.5 text-on-surface-variant hover:text-on-surface rounded-full hover:bg-surface-container cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 text-sm">
          <div className="p-3.5 rounded-xl bg-surface-container-low space-y-1">
            <p className="font-bold text-primary text-xs uppercase tracking-wider">
              Department of Livestock Services (DLS) Registration
            </p>
            <p className="text-on-surface font-mono text-xs">
              Reg No: {doctor.dlsRegNo} (Active & Verified)
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-surface-container-low space-y-1.5">
            <p className="font-bold text-on-surface text-xs uppercase tracking-wider">
              Academic Qualifications
            </p>
            {doctor.qualifications.map((item) => (
              <p key={item} className="text-xs text-on-surface-variant">
                · {item}
              </p>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-surface-container-low space-y-1.5">
            <p className="font-bold text-on-surface text-xs uppercase tracking-wider">
              Clinical Experience ({doctor.experienceYears} Years)
            </p>
            {doctor.clinicalHighlights.map((item) => (
              <p key={item} className="text-xs text-on-surface-variant">
                · {item}
              </p>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBook(doctor);
            }}
            className="flex-1 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-bold hover:bg-primary-container flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Video className="w-4 h-4" />
            <span>Book Consult (৳{doctor.fee})</span>
          </button>
        </div>
      </div>
    </div>
  );
}