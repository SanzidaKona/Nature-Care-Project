"use client";
import { useState } from 'react';
import { MaterialIcon } from './MaterialIcon';
import { ResilientImage } from './ResilientImage';

export function OperationalModals({
  modal,
  onClose,
  approvedDoctors,
  emergencySessions,
  onApproveDoctor,
  onConfirmRequestReview,
  onConfirmRejectDoctor,
  onConfirmReassign,
  onConfirmDispatchDae,
  onTerminateSession,
  onSendBroadcast,
}) {
  const [reviewNote, setReviewNote] = useState(
    'Please upload clear BVC seal and current Upazila DLS endorsement letter.'
  );
  const [rejectReason, setRejectReason] = useState(
    'Expired BVC registration certificate — please renew with Bangladesh Veterinary Council.'
  );
  const [selectedDoctor, setSelectedDoctor] = useState(
    approvedDoctors[0]?.name || 'Dr. Anjali Das, DVM'
  );
  const [daeUnit, setDaeUnit] = useState('Upazila DAE & Livestock Rapid Team — Shibganj');
  const [daeNote, setDaeNote] = useState('Dispatched field extension officer with late blight fungicide kit.');
  const [monitorMuted, setMonitorMuted] = useState(true);
  const [monitorNotes, setMonitorNotes] = useState('');

  const [advTitle, setAdvTitle] = useState('Avian Biosecurity & Cold-Chain Alert');
  const [advSeverity, setAdvSeverity] = useState('Class-A Quarantine');
  const [advDistricts, setAdvDistricts] = useState('Gazipur, Bogura, Sirajganj');
  const [advChannels, setAdvChannels] = useState(['SMS Broadcast', '16123 IVR', 'Farmer App Push']);
  const [advMessage, setAdvMessage] = useState(
    'Immediate poultry shed isolation & disinfectant footbath protocol active. Dial 16123 or open NatureCare Telehealth for free Upazila Vet triage.'
  );

  if (!modal) return null;

  const toggleChannel = (ch) => {
    setAdvChannels((prev) => (prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch]));
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-surface-container-lowest rounded-2xl shadow-xl border border-outline-variant/40 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {modal.type === 'credentials' && (
          <div className="p-6 space-y-5">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant/25">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  BVC &amp; DLS Credential Dossier
                </span>
                <h2 className="font-display text-xl font-bold text-on-surface mt-0.5">{modal.doctor.name}</h2>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  {modal.doctor.bvcId} · {modal.doctor.university} · {modal.doctor.district}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                <MaterialIcon name="close" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="p-3.5 rounded-xl bg-surface-container-low">
                <div className="text-xs text-on-surface-variant">Clinical Specialty</div>
                <div className="font-semibold text-on-surface mt-0.5">{modal.doctor.specialty}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-surface-container-low">
                <div className="text-xs text-on-surface-variant">Practitioner Contact</div>
                <div className="font-semibold text-on-surface font-data-tabular mt-0.5">{modal.doctor.phone}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-surface-container-low">
                <div className="text-xs text-on-surface-variant">Field Experience</div>
                <div className="font-semibold text-on-surface font-data-tabular mt-0.5">
                  {modal.doctor.experienceYears} Years
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-surface-container-low">
                <div className="text-xs text-on-surface-variant">Verification Document</div>
                <div className="font-semibold text-primary mt-0.5 flex items-center gap-1">
                  <MaterialIcon name="picture_as_pdf" className="text-[16px]" />
                  <span>{modal.doctor.documentName || 'BVC_DLS_Board_Dossier.pdf'}</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30">
              <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                Bangladesh Veterinary Council Ledger Extract
              </div>
              <p className="text-sm text-on-surface leading-relaxed">
                Registration <strong>{modal.doctor.bvcId}</strong> verified against Dhaka BVC registry. Eligible for rural telehealth consultations, e-prescription issuance, and Govt Agro Fund subsidy reimbursement.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-xs font-semibold text-on-surface cursor-pointer"
              >
                Close
              </button>
              {modal.doctor.status !== 'approved' && (
                <button
                  type="button"
                  onClick={() => {
                    onApproveDoctor(modal.doctor);
                    onClose();
                  }}
                  className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary cursor-pointer"
                >
                  Approve &amp; Activate BVC License
                </button>
              )}
            </div>
          </div>
        )}

        {modal.type === 'audit' && (
          <div className="p-6 space-y-5">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant/25">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Compliance Audit Trail
                </span>
                <h2 className="font-display text-xl font-bold text-on-surface mt-0.5">{modal.doctor.name}</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                <MaterialIcon name="close" />
              </button>
            </div>

            <div className="space-y-3">
              {modal.doctor.auditTrail.map((entry) => (
                <div key={entry.id} className="p-4 rounded-xl bg-surface-container-low">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-primary">{entry.action}</span>
                    <span className="font-data-tabular text-on-surface-variant">{entry.timestamp}</span>
                  </div>
                  <p className="text-sm text-on-surface mt-1">{entry.note}</p>
                  <div className="text-xs text-on-surface-variant mt-1">Actor: {entry.actor}</div>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-xs font-semibold text-on-surface cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {modal.type === 'request_review' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onConfirmRequestReview(modal.doctor, reviewNote);
              onClose();
            }}
            className="p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-outline-variant/25">
              <div>
                <h2 className="font-display text-xl font-bold text-on-surface">
                  Request Inspection / Bio Clarification
                </h2>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  {modal.doctor.name} ({modal.doctor.bvcId})
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                <MaterialIcon name="close" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                Registrar Instruction to Applicant
              </label>
              <textarea
                rows={3}
                required
                value={reviewNote}
                onChange={(e) => setReviewNote(e.target.value)}
                className="w-full p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface outline-none focus:border-primary"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-surface-container text-xs font-semibold text-on-surface cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
              >
                Move to Reviewing Queue
              </button>
            </div>
          </form>
        )}

        {modal.type === 'reject_doctor' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onConfirmRejectDoctor(modal.doctor, rejectReason);
              onClose();
            }}
            className="p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-outline-variant/25">
              <div>
                <h2 className="font-display text-xl font-bold text-error">Reject BVC Application</h2>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  {modal.doctor.name} ({modal.doctor.bvcId})
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                <MaterialIcon name="close" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                Official Rejection Reason
              </label>
              <textarea
                rows={3}
                required
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                className="w-full p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface outline-none focus:border-error"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-surface-container text-xs font-semibold text-on-surface cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-error text-on-error text-xs font-semibold cursor-pointer"
              >
                Confirm Rejection
              </button>
            </div>
          </form>
        )}

        {modal.type === 'monitor_session' && (
          <div className="p-6 space-y-4">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-outline-variant/25">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-error text-on-error text-xs font-semibold uppercase">
                    Superadmin Live Monitor
                  </span>
                  <span className="font-data-tabular text-xs font-semibold text-on-surface-variant">
                    {modal.session.roomCode}
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-on-surface mt-1">
                  {modal.session.farmerName}
                </h2>
                <p className="text-xs text-on-surface-variant">
                  {modal.session.doctorName} · {modal.session.condition}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                <MaterialIcon name="close" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="relative h-44 rounded-xl overflow-hidden bg-inverse-surface">
                <ResilientImage
                  src={modal.session.vetImage}
                  alt={modal.session.vetImageAlt || 'Veterinarian feed'}
                  label={modal.session.doctorName || 'Doctor Stream'}
                />
                <span className="absolute bottom-2 left-2 text-xs font-semibold text-white bg-inverse-surface/80 px-2 py-0.5 rounded">
                  {modal.session.doctorName}
                </span>
              </div>
              <div className="relative h-44 rounded-xl overflow-hidden bg-inverse-surface">
                <ResilientImage
                  src={modal.session.farmerImage}
                  alt={modal.session.farmerImageAlt || 'Farmer feed'}
                  label={modal.session.farmerName}
                />
                <span className="absolute bottom-2 left-2 text-xs font-semibold text-white bg-inverse-surface/80 px-2 py-0.5 rounded">
                  {modal.session.farmerName}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-surface-container-low flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-data-tabular font-semibold text-primary">{modal.session.jitsiUrl}</span>
              <span className="font-data-tabular text-on-surface-variant">{modal.session.bitrateLabel}</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Superadmin Compliance Note (Optional)
              </label>
              <input
                value={monitorNotes}
                onChange={(e) => setMonitorNotes(e.target.value)}
                placeholder="Record quality audit observation or prescription check..."
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-sm outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <button
                type="button"
                onClick={() => setMonitorMuted((m) => !m)}
                className="px-3.5 py-2 rounded-lg bg-surface-container text-xs font-semibold text-on-surface flex items-center gap-1.5 cursor-pointer"
              >
                <MaterialIcon name={monitorMuted ? 'mic_off' : 'mic'} className="text-[16px]" />
                <span>{monitorMuted ? 'Silent Observation Mode' : 'Admin Audio Active'}</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onTerminateSession(modal.session);
                    onClose();
                  }}
                  className="px-3.5 py-2 rounded-lg bg-error-container text-on-error-container text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <MaterialIcon name="call_end" className="text-[16px]" />
                  <span>Terminate Call</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}

        {modal.type === 'reassign_session' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onConfirmReassign(modal.session, selectedDoctor);
              onClose();
            }}
            className="p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-outline-variant/25">
              <div>
                <h2 className="font-display text-xl font-bold text-on-surface">Reassign Telehealth Doctor</h2>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  {modal.session.roomCode} · {modal.session.farmerName}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                <MaterialIcon name="close" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                Select Certified BVC / DAE Practitioner
              </label>
              <select
                value={selectedDoctor}
                onChange={(e) => setSelectedDoctor(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface outline-none focus:border-primary"
              >
                {approvedDoctors.map((doc) => (
                  <option key={doc.id} value={doc.name}>
                    {doc.name} ({doc.bvcId} · {doc.specialty})
                  </option>
                ))}
                <option value="Dr. Kazi Farhan, MS Horticulture">Dr. Kazi Farhan, MS Horticulture</option>
                <option value="Dr. Anjali Das, DVM">Dr. Anjali Das, DVM</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-surface-container text-xs font-semibold text-on-surface cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
              >
                Confirm Assignment
              </button>
            </div>
          </form>
        )}

        {modal.type === 'dispatch_dae' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onConfirmDispatchDae(modal.session, daeUnit, daeNote);
              onClose();
            }}
            className="p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-outline-variant/25">
              <div>
                <span className="text-xs font-semibold uppercase text-error">Rapid Emergency Dispatch</span>
                <h2 className="font-display text-xl font-bold text-on-surface mt-0.5">
                  {modal.session.farmerName}
                </h2>
                <p className="text-xs text-on-surface-variant">{modal.session.condition}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                <MaterialIcon name="close" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Assigned Upazila DAE / DLS Field Team
              </label>
              <input
                required
                value={daeUnit}
                onChange={(e) => setDaeUnit(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-sm outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Dispatch Instructions
              </label>
              <textarea
                rows={3}
                required
                value={daeNote}
                onChange={(e) => setDaeNote(e.target.value)}
                className="w-full p-3 rounded-lg bg-surface-container-low border border-outline-variant/40 text-sm outline-none focus:border-primary"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-surface-container text-xs font-semibold text-on-surface cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-error text-on-error text-xs font-semibold cursor-pointer"
              >
                Dispatch Live Unit
              </button>
            </div>
          </form>
        )}

        {modal.type === 'broadcast_advisory' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSendBroadcast({
                title: advTitle.trim(),
                severity: advSeverity,
                districts: advDistricts
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean),
                channels: advChannels.length > 0 ? advChannels : ['Farmer App Push'],
                message: advMessage.trim(),
              });
              onClose();
            }}
            className="p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-outline-variant/25">
              <div>
                <span className="text-xs font-semibold uppercase text-secondary">
                  National Agro-Vet Alert System
                </span>
                <h2 className="font-display text-xl font-bold text-on-surface mt-0.5">
                  Broadcast Outbreak Advisory
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                <MaterialIcon name="close" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Advisory Title</label>
                <input
                  required
                  value={advTitle}
                  onChange={(e) => setAdvTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-sm outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Alert Classification</label>
                <select
                  value={advSeverity}
                  onChange={(e) => setAdvSeverity(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-sm outline-none focus:border-primary"
                >
                  <option value="Class-A Quarantine">Class-A Quarantine</option>
                  <option value="Regional Watch">Regional Watch</option>
                  <option value="Chemical Safety">Chemical Safety</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Target Districts (comma-separated)
              </label>
              <input
                required
                value={advDistricts}
                onChange={(e) => setAdvDistricts(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-sm outline-none focus:border-primary"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                Delivery Channels
              </span>
              <div className="flex flex-wrap gap-2">
                {['SMS Broadcast', '16123 IVR', 'Farmer App Push', 'Upazila DLS Desk'].map((ch) => {
                  const active = advChannels.includes(ch);
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => toggleChannel(ch)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-primary-container text-on-primary border-primary-container'
                          : 'bg-surface-container-low text-on-surface-variant border-outline-variant/40'
                      }`}
                    >
                      {ch}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Advisory Message (English / Bengali)
              </label>
              <textarea
                rows={3}
                required
                value={advMessage}
                onChange={(e) => setAdvMessage(e.target.value)}
                className="w-full p-3 rounded-lg bg-surface-container-low border border-outline-variant/40 text-sm outline-none focus:border-primary"
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-surface-container text-xs font-semibold text-on-surface cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-secondary-container text-on-secondary-container text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <MaterialIcon name="campaign" className="text-[16px]" />
                <span>Transmit National Advisory</span>
              </button>
            </div>
          </form>
        )}

        {modal.type === 'emergency_center' && (
          <div className="p-6 space-y-4">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-outline-variant/25">
              <div>
                <span className="text-xs font-semibold uppercase text-error">Rapid Response Triage</span>
                <h2 className="font-display text-xl font-bold text-on-surface mt-0.5">
                  Active Emergency Outbreak Queues
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                <MaterialIcon name="close" />
              </button>
            </div>

            {emergencySessions.length === 0 ? (
              <div className="p-6 rounded-xl bg-surface-container-low text-center text-sm text-on-surface-variant">
                All emergency outbreak dispatches have been assigned to Upazila officers.
              </div>
            ) : (
              <div className="space-y-3">
                {emergencySessions.map((sess) => (
                  <div
                    key={sess.id}
                    className="p-4 rounded-xl bg-error-container/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-bold text-error">{sess.farmerName}</div>
                      <div className="text-xs text-on-surface mt-0.5">{sess.condition}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onConfirmDispatchDae(
                          sess,
                          `Upazila Rapid Team — ${sess.location}`,
                          'Immediate field containment dispatched from Emergency Command Center.'
                        );
                        onClose();
                      }}
                      className="px-3.5 py-2 rounded-lg bg-error text-on-error text-xs font-semibold shrink-0 cursor-pointer"
                    >
                      Dispatch Upazila Vet Now
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-surface-container text-xs font-semibold text-on-surface cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
