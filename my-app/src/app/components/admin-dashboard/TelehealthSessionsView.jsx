"use client";
import { useState } from 'react';
import { MaterialIcon } from './MaterialIcon';
import { ResilientImage } from './ResilientImage';

function formatTimer(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function TelehealthSessionsView({
  sessions,
  onMonitorSession,
  onTerminateSession,
  onForceStartSession,
  onReassignSession,
  onDispatchDae,
}) {
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = sessions.filter((s) => (statusFilter === 'all' ? true : s.status === statusFilter));
  const totalSubsidyBdt = sessions.reduce((acc, s) => acc + s.subsidyAmountBdt, 0);

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-outline-variant/25">
          <div>
            <h1 className="font-display text-2xl font-bold text-on-surface">
              Telehealth Operations &amp; Jitsi WebRTC Bridge
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Superadmin live session supervision, emergency triage routing, and Govt Agro Fund subsidy metering.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="px-3.5 py-2 rounded-lg bg-surface-container-low text-xs font-semibold text-on-surface font-data-tabular">
              Active Rooms: {sessions.filter((s) => s.status === 'live').length} Live
            </div>
            <div className="px-3.5 py-2 rounded-lg bg-primary/10 text-primary text-xs font-semibold font-data-tabular">
              Queue Subsidy: ৳{totalSubsidyBdt.toLocaleString()} BDT
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-1 bg-surface-container rounded-lg p-1 w-fit">
          {[
            { id: 'all', label: `All Sessions (${sessions.length})` },
            { id: 'live', label: `Live (${sessions.filter((s) => s.status === 'live').length})` },
            { id: 'emergency', label: `Emergency (${sessions.filter((s) => s.status === 'emergency').length})` },
            { id: 'scheduled', label: `Scheduled (${sessions.filter((s) => s.status === 'scheduled').length})` },
            { id: 'completed', label: `Completed (${sessions.filter((s) => s.status === 'completed').length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-surface-container-lowest text-primary shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 xl:grid-cols-2 gap-4">
          {filtered.map((sess) => {
            const isLive = sess.status === 'live';
            const isEmergency = sess.status === 'emergency';

            return (
              <div
                key={sess.id}
                className={`p-5 rounded-xl flex flex-col justify-between gap-4 ${
                  isEmergency ? 'bg-error-container/20 border border-error/25' : 'bg-surface-container-low'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      {isLive && (
                        <span className="px-2 py-0.5 rounded-full bg-error text-on-error text-xs font-semibold uppercase flex items-center gap-1.5 font-data-tabular">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                          LIVE: {formatTimer(sess.elapsedSeconds)}
                        </span>
                      )}
                      {isEmergency && (
                        <span className="px-2 py-0.5 rounded-full bg-error text-on-error text-xs font-semibold uppercase">
                          Emergency Triage
                        </span>
                      )}
                      {sess.status === 'scheduled' && (
                        <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold">
                          Scheduled · {sess.scheduledLabel}
                        </span>
                      )}
                      {sess.status === 'completed' && (
                        <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold">
                          Completed
                        </span>
                      )}
                      <span className="text-xs font-semibold text-on-surface font-data-tabular">{sess.roomCode}</span>
                    </div>
                    <span className="text-xs font-data-tabular text-on-surface-variant">{sess.jitsiUrl}</span>
                  </div>

                  <h3 className="text-base font-bold text-on-surface">{sess.farmerName}</h3>
                  <p className="text-sm text-on-surface-variant mt-0.5">
                    {sess.location} ·{' '}
                    <span className={isEmergency ? 'text-error font-semibold' : 'text-on-surface'}>
                      {sess.condition}
                    </span>
                  </p>
                  <p className="text-xs text-on-surface-variant mt-2">
                    Practitioner:{' '}
                    <strong className="text-on-surface">
                      {sess.doctorName || 'Unassigned — Awaiting Upazila Officer'}
                    </strong>{' '}
                    · Subsidy: <span className="font-data-tabular font-semibold">৳{sess.subsidyAmountBdt}</span>
                  </p>

                  {sess.vetImage && sess.farmerImage && (
                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <div className="relative h-24 rounded-lg overflow-hidden bg-inverse-surface">
                        <ResilientImage
                          src={sess.vetImage}
                          alt={sess.vetImageAlt || 'Veterinary video stream'}
                          label="Veterinary Stream"
                        />
                        <span className="absolute bottom-1 left-2 text-[11px] font-medium text-white bg-inverse-surface/80 px-1.5 rounded">
                          {sess.doctorName}
                        </span>
                      </div>
                      <div className="relative h-24 rounded-lg overflow-hidden bg-inverse-surface">
                        <ResilientImage
                          src={sess.farmerImage}
                          alt={sess.farmerImageAlt || 'Farmer video stream'}
                          label="Farmer Stream"
                        />
                        <span className="absolute bottom-1 left-2 text-[11px] font-medium text-white bg-inverse-surface/80 px-1.5 rounded">
                          Client Feed
                        </span>
                      </div>
                    </div>
                  )}

                  {sess.notes && (
                    <p className="mt-3 p-2.5 rounded-lg bg-surface-container-lowest text-xs text-on-surface-variant">
                      {sess.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-outline-variant/20">
                  <span className="text-xs font-data-tabular text-primary font-semibold">{sess.bitrateLabel}</span>
                  <div className="flex flex-wrap items-center gap-2">
                    {isLive && (
                      <>
                        <button
                          type="button"
                          onClick={() => onMonitorSession(sess)}
                          className="px-3 py-1.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container-high text-on-surface text-xs font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <MaterialIcon name="screen_share" className="text-[16px]" />
                          <span>Superadmin Monitor</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onTerminateSession(sess)}
                          className="px-3 py-1.5 rounded-lg bg-error-container text-on-error-container text-xs font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <MaterialIcon name="call_end" className="text-[16px]" />
                          <span>Terminate</span>
                        </button>
                      </>
                    )}
                    {sess.status === 'scheduled' && (
                      <>
                        <button
                          type="button"
                          onClick={() => onForceStartSession(sess)}
                          className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <MaterialIcon name="play_arrow" className="text-[16px]" />
                          <span>Force Start</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onReassignSession(sess)}
                          className="px-3 py-1.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container-high text-on-surface text-xs font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <MaterialIcon name="swap_horiz" className="text-[16px]" />
                          <span>Reassign Doctor</span>
                        </button>
                      </>
                    )}
                    {isEmergency && (
                      <button
                        type="button"
                        onClick={() => onDispatchDae(sess)}
                        className="px-3.5 py-1.5 rounded-lg bg-error text-on-error text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <MaterialIcon name="local_shipping" className="text-[16px]" />
                        <span>Dispatch DAE / Vet</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
