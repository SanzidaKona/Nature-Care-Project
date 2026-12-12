"use client";
import { useState } from 'react';
import { MaterialIcon } from './MaterialIcon';
import { ResilientImage } from './ResilientImage';

function formatTimer(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function OverviewView({
  doctors,
  sessions,
  posts,
  infraNodes,
  lastSyncSeconds,
  activeFarmersCount,
  completedCallsCount,
  onNavigate,
  onApproveDoctor,
  onRequestDoctorReview,
  onRejectDoctor,
  onViewCredentials,
  onViewAuditTrail,
  onMonitorSession,
  onTerminateSession,
  onForceStartSession,
  onReassignSession,
  onDispatchDae,
  onModeratePost,
}) {
  const [doctorFilter, setDoctorFilter] = useState('all');
  const [doctorPage, setDoctorPage] = useState(1);
  const [outbreakFilter, setOutbreakFilter] = useState('all');

  const pendingDoctors = doctors.filter((d) => d.status === 'pending');
  const approvedDoctorsCount = 134 + doctors.filter((d) => d.status === 'approved').length;
  const activePendingBadgeCount = 14 + pendingDoctors.length;

  const filteredDoctors = doctors.filter((d) => {
    if (doctorFilter === 'all') return d.status !== 'rejected';
    return d.status === doctorFilter;
  });

  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(filteredDoctors.length / pageSize));
  const safePage = Math.min(doctorPage, totalPages);
  const visibleDoctors = filteredDoctors.slice((safePage - 1) * pageSize, safePage * pageSize);

  const liveSessions = sessions.filter((s) => s.status === 'live');
  const primaryLiveSession = liveSessions[0];
  const secondaryQueueSessions = sessions
    .filter((s) => s.status === 'scheduled' || s.status === 'emergency')
    .slice(0, 2);

  const filteredPosts = posts.filter((p) => {
    if (outbreakFilter === 'all') return true;
    return p.severity === outbreakFilter;
  });

  const criticalFlagsCount = 14 + posts.filter((p) => p.severity === 'level3' && p.status === 'flagged').length;
  const triageQueueCount = 85 + posts.filter((p) => p.status === 'flagged').length;

  return (
    <div className="p-4 sm:p-6 space-y-8">
      {/* 1. Top Stat KPI Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-primary/5 rounded-full pointer-events-none group-hover:scale-110 transition-transform" />
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                রেজিস্টার্ড কৃষক / Growers
              </span>
              <span className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                <MaterialIcon name="agriculture" className="text-[20px]" />
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <h3 className="font-display text-[2.25rem] leading-[2.5rem] font-bold text-on-surface tracking-tight tabular-nums">
                {activeFarmersCount.toLocaleString()}
                <span className="text-primary-container text-lg font-semibold">+</span>
              </h3>
            </div>
            <p className="text-sm text-on-surface-variant mt-1">Across 64 agro-ecological districts</p>
          </div>
          <div className="mt-4 pt-2 flex items-center justify-between bg-surface-container-low/60 -mx-6 -mb-6 px-6 py-2.5">
            <div className="flex items-center gap-1 text-primary text-xs font-semibold">
              <MaterialIcon name="trending_up" className="text-[16px]" />
              <span>+12.4% this cycle</span>
            </div>
            <span className="text-xs font-semibold text-on-surface-variant">DLS Sync: 100%</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-secondary/5 rounded-full pointer-events-none group-hover:scale-110 transition-transform" />
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                BVC লাইসেন্সপ্রাপ্ত ডাক্তার
              </span>
              <span className="w-8 h-8 rounded-lg bg-secondary-fixed/50 flex items-center justify-center text-secondary">
                <MaterialIcon name="verified" className="text-[20px]" />
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <h3 className="font-display text-[2.25rem] leading-[2.5rem] font-bold text-on-surface tracking-tight tabular-nums">
                {approvedDoctorsCount}
              </h3>
              <span className="text-sm text-primary font-semibold">Active</span>
            </div>
            <p className="text-sm text-on-surface-variant mt-1">Certified by Bangladesh Veterinary Council</p>
          </div>
          <div className="mt-4 pt-2 flex items-center justify-between bg-surface-container-low/60 -mx-6 -mb-6 px-6 py-2.5">
            <div className="flex items-center gap-1 text-on-secondary-fixed-variant bg-secondary-fixed px-2 py-0.5 rounded-full text-xs font-semibold tabular-nums">
              <MaterialIcon name="pending_actions" className="text-[14px]" />
              <span>{activePendingBadgeCount} Pending Audit</span>
            </div>
            <span className="text-xs font-semibold text-on-surface-variant">Avg verification 4.2h</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-tertiary-container/5 rounded-full pointer-events-none group-hover:scale-110 transition-transform" />
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                টেলিমেডিসিন সেশন সম্পন্ন
              </span>
              <span className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-tertiary">
                <MaterialIcon name="video_call" className="text-[20px]" />
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <h3 className="font-display text-[2.25rem] leading-[2.5rem] font-bold text-on-surface tracking-tight tabular-nums">
                {completedCallsCount.toLocaleString()}
              </h3>
            </div>
            <p className="text-sm text-on-surface-variant mt-1">৳1.2M+ Subsidy delivered (Govt Agro Fund)</p>
          </div>
          <div className="mt-4 pt-2 flex items-center justify-between bg-surface-container-low/60 -mx-6 -mb-6 px-6 py-2.5">
            <div className="flex items-center gap-1 text-on-surface text-xs font-semibold tabular-nums">
              <MaterialIcon name="timer" className="text-[16px] text-primary" />
              <span>Avg call: 14m 20s</span>
            </div>
            <span className="text-xs text-primary font-semibold">99.1% Jitsi WebRTC</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-error/5 rounded-full pointer-events-none group-hover:scale-110 transition-transform" />
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                কমিউনিটি ফ্ল্যাগ ও ট্রায়াজ
              </span>
              <span className="w-8 h-8 rounded-lg bg-error-container flex items-center justify-center text-error">
                <MaterialIcon name="crisis_alert" className="text-[20px]" />
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <h3 className="font-display text-[2.25rem] leading-[2.5rem] font-bold text-on-surface tracking-tight tabular-nums">
                {triageQueueCount}
              </h3>
              <span className="text-sm text-error font-semibold">Triage Queue</span>
            </div>
            <p className="text-sm text-on-surface-variant mt-1">94.2% AI Disease Vision accuracy</p>
          </div>
          <div className="mt-4 pt-2 flex items-center justify-between bg-surface-container-low/60 -mx-6 -mb-6 px-6 py-2.5">
            <div className="flex items-center gap-1.5 text-error text-xs font-semibold tabular-nums">
              <span className="w-2 h-2 rounded-full bg-error animate-ping" />
              <span>{criticalFlagsCount} Critical Outbreaks</span>
            </div>
            <span className="text-xs font-semibold text-on-surface-variant">DAE Fast-Track</span>
          </div>
        </div>
      </section>

      {/* 2 & 3. Split Command Layer */}
      <div className="grid grid-cols-1 2xl:grid-cols-12 gap-6">
        <section className="2xl:col-span-7 bg-surface-container-lowest rounded-xl shadow-sm p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  <h2 className="font-display text-xl font-semibold text-on-surface">
                    BVC Licensing &amp; Doctor Onboarding Queue
                  </h2>
                </div>
                <p className="text-sm text-on-surface-variant mt-1">
                  Bangladesh Veterinary Council registration ledger validation &amp; DLS compliance verification.
                </p>
              </div>
              <div className="flex items-center gap-1 bg-surface-container rounded-lg p-1 self-start sm:self-auto">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'pending', label: `Pending (${pendingDoctors.length})` },
                  { id: 'review', label: 'Reviewing' },
                ].map((tab) => {
                  const active = doctorFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setDoctorFilter(tab.id);
                        setDoctorPage(1);
                      }}
                      className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-surface-container-lowest text-primary shadow-xs'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 mt-2">
              {visibleDoctors.length === 0 ? (
                <div className="p-8 rounded-xl bg-surface-container-low text-center">
                  <p className="text-sm font-medium text-on-surface-variant">
                    No applications in this filter queue.
                  </p>
                  <button
                    type="button"
                    onClick={() => setDoctorFilter('all')}
                    className="mt-3 px-4 py-1.5 rounded-lg bg-primary text-on-primary text-xs font-semibold cursor-pointer"
                  >
                    Show All Applications
                  </button>
                </div>
              ) : (
                visibleDoctors.map((doc) => {
                  const avatarBg =
                    doc.avatarTone === 'primary'
                      ? 'bg-primary-container text-on-primary-container'
                      : doc.avatarTone === 'secondary'
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-tertiary-container text-on-tertiary';

                  const specTone =
                    doc.specialtyTone === 'secondary'
                      ? 'text-secondary'
                      : doc.specialtyTone === 'primary'
                        ? 'text-primary'
                        : 'text-tertiary';

                  return (
                    <div
                      key={doc.id}
                      className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-4 min-w-0">
                        <div
                          className={`w-12 h-12 rounded-xl ${avatarBg} shrink-0 flex items-center justify-center font-display text-lg font-semibold`}
                        >
                          {doc.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h4 className="text-base font-semibold text-on-surface truncate">{doc.name}</h4>
                            <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold font-data-tabular">
                              {doc.bvcId}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-xs font-semibold">
                              {doc.university}
                            </span>
                            {doc.status === 'approved' && (
                              <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold">
                                Approved
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-on-surface-variant">
                            <span className="flex items-center gap-1">
                              <MaterialIcon name={doc.specialtyIcon} className={`text-[16px] ${specTone}`} />
                              <span>{doc.specialty}</span>
                            </span>
                            {doc.documentName ? (
                              <button
                                type="button"
                                onClick={() => onViewCredentials(doc)}
                                className="flex items-center gap-1 text-primary hover:underline cursor-pointer"
                              >
                                <MaterialIcon name="picture_as_pdf" className="text-[16px]" />
                                <span>{doc.documentName}</span>
                              </button>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-secondary">
                                <MaterialIcon name="sync_problem" className="text-[16px]" />
                                <span>{doc.reviewNote || 'Under DLS Central Board Review'}</span>
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-medium text-on-surface-variant mt-1">
                            Submitted: {doc.submittedAt} •{' '}
                            {doc.token ? (
                              <>
                                Verification Token:{' '}
                                <code className="font-data-tabular text-on-surface">{doc.token}</code>
                              </>
                            ) : (
                              doc.metaDetail
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 shrink-0">
                        {doc.status === 'pending' && (
                          <>
                            <button
                              type="button"
                              onClick={() => onApproveDoctor(doc)}
                              className="w-full sm:w-auto px-3.5 py-1.5 bg-primary-container text-on-primary text-xs font-semibold rounded-lg hover:bg-primary transition-colors flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
                            >
                              <MaterialIcon name="check_circle" className="text-[16px]" />
                              <span>Approve BVC</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onRequestDoctorReview(doc)}
                              className="w-full sm:w-auto px-3 py-1.5 bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
                            >
                              <MaterialIcon
                                name={doc.id === 'doc-2' ? 'edit_note' : 'quick_reference'}
                                className="text-[16px]"
                              />
                              <span>{doc.id === 'doc-2' ? 'Clarify Bio' : 'Request Inspection'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onRejectDoctor(doc)}
                              title="Reject Application"
                              aria-label={`Reject ${doc.name}`}
                              className="p-1.5 text-error hover:bg-error-container/40 rounded-lg transition-colors cursor-pointer"
                            >
                              <MaterialIcon name="cancel" className="text-[20px]" />
                            </button>
                          </>
                        )}

                        {doc.status === 'review' && (
                          <>
                            <button
                              type="button"
                              onClick={() => onViewCredentials(doc)}
                              className="w-full sm:w-auto px-3.5 py-1.5 bg-surface-container-highest text-on-surface text-xs font-semibold rounded-lg hover:bg-surface-container-high transition-colors flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
                            >
                              <MaterialIcon name="visibility" className="text-[16px]" />
                              <span>View Credentials</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onViewAuditTrail(doc)}
                              className="w-full sm:w-auto px-3 py-1.5 bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
                            >
                              <MaterialIcon name="history_edu" className="text-[16px]" />
                              <span>Audit Trail</span>
                            </button>
                          </>
                        )}

                        {doc.status === 'approved' && (
                          <>
                            <button
                              type="button"
                              onClick={() => onViewCredentials(doc)}
                              className="px-3 py-1.5 bg-surface-container text-on-surface text-xs font-semibold rounded-lg hover:bg-surface-container-high transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer"
                            >
                              <MaterialIcon name="visibility" className="text-[16px]" />
                              <span>Credentials</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onViewAuditTrail(doc)}
                              className="px-3 py-1.5 bg-surface-container text-on-surface text-xs font-semibold rounded-lg hover:bg-surface-container-high transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer"
                            >
                              <MaterialIcon name="history_edu" className="text-[16px]" />
                              <span>Audit</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-5 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-on-surface-variant border-t border-outline-variant/20">
            <span>
              Showing {visibleDoctors.length} of {filteredDoctors.length} veterinary surgeon verifications
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setDoctorPage((p) => Math.max(1, p - 1))}
                className="px-2.5 py-1 rounded bg-surface-container hover:bg-surface-container-high text-on-surface disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Prev
              </button>
              <span className="px-2 font-data-tabular">
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setDoctorPage((p) => Math.min(totalPages, p + 1))}
                className="px-2.5 py-1 rounded bg-surface-container hover:bg-surface-container-high text-on-surface disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </section>

        {/* 3. Live Telehealth & Appointment Operations */}
        <section className="2xl:col-span-5 bg-surface-container-lowest rounded-xl shadow-sm p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-error animate-ping" />
                  <h2 className="font-display text-xl font-semibold text-on-surface">
                    Live Telehealth Dispatch (Jitsi)
                  </h2>
                </div>
                <p className="text-sm text-on-surface-variant mt-1">
                  Real-time WebRTC bridge monitor connecting farmers with certified practitioners.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-data-tabular text-xs font-semibold whitespace-nowrap">
                {32 + liveSessions.length} Calls Live
              </span>
            </div>

            {primaryLiveSession ? (
              <div className="p-4 rounded-xl bg-surface-container-low mb-3 relative overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-error text-on-error text-xs font-semibold uppercase flex items-center gap-1.5 font-data-tabular">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      LIVE: {formatTimer(primaryLiveSession.elapsedSeconds)}
                    </span>
                    <span className="text-xs text-on-surface font-semibold font-data-tabular">
                      {primaryLiveSession.roomCode}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-on-surface-variant flex items-center gap-1">
                    <MaterialIcon name="router" className="text-[16px] text-primary" />
                    <span className="font-data-tabular">{primaryLiveSession.jitsiUrl}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 my-2">
                  <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                    <MaterialIcon name="videocam" className="text-[20px]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-base font-semibold text-on-surface truncate">
                      {primaryLiveSession.farmerName}
                    </h4>
                    <div className="text-sm text-on-surface-variant flex flex-wrap items-center gap-1.5">
                      <span>
                        Consulting: <strong className="text-on-surface">{primaryLiveSession.doctorName}</strong>
                      </span>
                      <span aria-hidden="true">•</span>
                      <span className="text-error font-medium">{primaryLiveSession.condition}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 my-3">
                  <div className="relative h-24 rounded-lg overflow-hidden bg-inverse-surface/90 flex items-center justify-center">
                    <ResilientImage
                      src={primaryLiveSession.vetImage}
                      alt={
                        primaryLiveSession.vetImageAlt ||
                        'Veterinary practitioner inspecting dairy livestock during live session.'
                      }
                      label="Dr. Anjali (Vet)"
                      fallbackIcon="medical_services"
                    />
                    <span className="absolute bottom-1 left-2 text-xs font-medium text-white bg-inverse-surface/80 px-1.5 py-0.5 rounded">
                      Dr. Anjali (Vet)
                    </span>
                  </div>
                  <div className="relative h-24 rounded-lg overflow-hidden bg-inverse-surface/90 flex items-center justify-center">
                    <ResilientImage
                      src={primaryLiveSession.farmerImage}
                      alt={
                        primaryLiveSession.farmerImageAlt ||
                        'Dairy farmer holding smartphone during rural telemedicine session.'
                      }
                      label="Farmer Rafiqul (Client)"
                      fallbackIcon="smartphone"
                    />
                    <span className="absolute bottom-1 left-2 text-xs font-medium text-white bg-inverse-surface/80 px-1.5 py-0.5 rounded">
                      Farmer Rafiqul (Client)
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-xs font-semibold text-primary flex items-center gap-1 font-data-tabular">
                    <MaterialIcon name="signal_cellular_alt" className="text-[16px]" />
                    <span>{primaryLiveSession.bitrateLabel}</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onMonitorSession(primaryLiveSession)}
                      className="px-2.5 py-1 bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold rounded transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer"
                    >
                      <MaterialIcon name="screen_share" className="text-[16px]" />
                      <span>Superadmin Monitor</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onTerminateSession(primaryLiveSession)}
                      className="px-2.5 py-1 bg-error-container hover:bg-error-container/80 text-on-error-container text-xs font-semibold rounded transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer"
                    >
                      <MaterialIcon name="call_end" className="text-[16px]" />
                      <span>Terminate</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-xl bg-surface-container-low mb-3 text-center">
                <p className="text-sm font-medium text-on-surface-variant">
                  All active calls in primary slot concluded. Force-start a scheduled room below.
                </p>
              </div>
            )}

            <div className="space-y-2">
              {secondaryQueueSessions.map((sess) => {
                if (sess.status === 'emergency') {
                  return (
                    <div
                      key={sess.id}
                      className="p-3 rounded-lg bg-error-container/20 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-error text-on-error flex items-center justify-center shrink-0">
                          <MaterialIcon name="warning" className="text-[18px]" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-sm font-semibold text-error truncate">{sess.farmerName}</span>
                            <span className="text-xs font-semibold bg-error/10 text-error px-1.5 py-0.5 rounded">
                              {sess.scheduledLabel || 'Triage Alert'}
                            </span>
                          </div>
                          <p className="text-xs text-on-surface-variant truncate">{sess.condition}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDispatchDae(sess)}
                        className="px-3 py-1.5 rounded bg-error text-on-error text-xs font-semibold flex items-center gap-1 hover:opacity-90 transition-opacity shrink-0 whitespace-nowrap cursor-pointer"
                      >
                        <MaterialIcon name="local_shipping" className="text-[16px]" />
                        <span>Dispatch DAE</span>
                      </button>
                    </div>
                  );
                }

                return (
                  <div
                    key={sess.id}
                    className="p-3 rounded-lg bg-surface-container-low flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed-variant shrink-0">
                        <MaterialIcon name="yard" className="text-[18px]" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-semibold text-on-surface truncate">{sess.farmerName}</span>
                          <span className="text-xs text-on-surface-variant font-data-tabular shrink-0">
                            {sess.roomCode}
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant truncate">
                          {sess.condition} • {sess.doctorName} assigned
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="px-2 py-0.5 rounded-full bg-surface-container text-xs font-semibold text-on-surface-variant">
                        {sess.scheduledLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => onForceStartSession(sess)}
                        title="Force Start Room"
                        aria-label="Force Start Room"
                        className="p-1.5 rounded hover:bg-surface-container text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                      >
                        <MaterialIcon name="play_arrow" className="text-[18px]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onReassignSession(sess)}
                        title="Reassign Doctor"
                        aria-label="Reassign Doctor"
                        className="p-1.5 rounded hover:bg-surface-container text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                      >
                        <MaterialIcon name="swap_horiz" className="text-[18px]" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-on-surface-variant border-t border-outline-variant/20">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary-container" />
              TURN / STUN Relays: Dhaka Equinix BD-IX Node
            </span>
            <button
              type="button"
              onClick={() => onNavigate('telehealth-appointments-jitsi-sessions')}
              className="text-primary hover:underline font-semibold cursor-pointer"
            >
              View All Telehealth Queues →
            </button>
          </div>
        </section>
      </div>

      {/* 4. Community Forum Moderation */}
      <section className="bg-surface-container-lowest rounded-xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary-container" />
              <h2 className="font-display text-xl font-semibold text-on-surface">
                Community Forum &amp; Biosecurity Moderation Hub
              </h2>
            </div>
            <p className="text-sm text-on-surface-variant mt-1">
              AI automated triage screening farmer discussions for unauthorized chemical usage and infectious poultry/bovine epidemics.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-xs font-semibold text-on-surface">
              <MaterialIcon name="auto_awesome" className="text-[18px] text-primary" />
              <span className="tabular-nums">Vision Triage: 94.2% Precision</span>
            </div>
            <div className="flex items-center gap-1 bg-surface-container rounded-lg p-1">
              {[
                { id: 'all', label: 'All Flags' },
                { id: 'level3', label: 'Level 3' },
                { id: 'toxicity', label: 'Toxicity' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setOutbreakFilter(tab.id)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                    outbreakFilter === tab.id
                      ? 'bg-surface-container-lowest text-primary shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredPosts.slice(0, 2).map((post) => {
            const isLevel3 = post.severity === 'level3';
            return (
              <div key={post.id} className="p-5 rounded-xl bg-surface-container-low flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-semibold uppercase ${
                          isLevel3 ? 'bg-error text-on-error' : 'bg-secondary text-on-secondary'
                        }`}
                      >
                        {post.severityLabel}
                      </span>
                      <span className="text-xs font-semibold text-on-surface-variant font-data-tabular">
                        {post.postCode}
                      </span>
                      {post.status !== 'flagged' && (
                        <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold">
                          {post.status === 'escalated'
                            ? 'Escalated to DLS'
                            : post.status === 'hidden'
                              ? 'Hidden + Warning Sent'
                              : post.status === 'approved_quarantine'
                                ? 'Quarantine Warning Live'
                                : 'Organic Guide Sent'}
                        </span>
                      )}
                    </div>
                    <span className="font-data-tabular text-xs font-medium text-on-surface-variant shrink-0">
                      {post.timeAgo}
                    </span>
                  </div>

                  <div className="mt-3">
                    <h4 className="text-base font-bold text-on-surface leading-snug">{post.title}</h4>
                    <p className="text-sm text-on-surface-variant mt-1.5 line-clamp-3 leading-relaxed">
                      {post.bodyBengali}
                    </p>
                  </div>

                  <div className="mt-4 p-3 rounded-lg bg-surface-container-lowest flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${
                          isLevel3
                            ? 'bg-error-container/40 text-error'
                            : 'bg-secondary-fixed text-on-secondary-fixed-variant'
                        }`}
                      >
                        <MaterialIcon name={isLevel3 ? 'coronavirus' : 'science'} className="text-[22px]" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-on-surface">{post.flagTitle}</div>
                        <div className={`text-xs font-semibold ${isLevel3 ? 'text-error' : 'text-secondary'}`}>
                          {post.flagSubtitle}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-semibold text-on-surface-variant shrink-0">
                      <MaterialIcon name={isLevel3 ? 'location_on' : 'home'} className="text-[16px] text-tertiary" />
                      <span>{post.location}</span>
                    </div>
                  </div>
                </div>

                {isLevel3 ? (
                  <div className="mt-4 pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/20">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onModeratePost(post, 'escalated')}
                        className="px-3.5 py-1.5 bg-error text-on-error text-xs font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center gap-1 cursor-pointer"
                      >
                        <MaterialIcon name="notification_important" className="text-[16px]" />
                        <span>Escalate to Upazila DLS Officer</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onModeratePost(post, 'notified')}
                        className="px-3 py-1.5 bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <MaterialIcon name="sensors" className="text-[16px]" />
                        <span>Notify District Surveillance</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onModeratePost(post, 'approved_quarantine')}
                      className="text-on-surface-variant hover:text-on-surface text-xs font-semibold underline cursor-pointer"
                    >
                      Allow Community Post Under Quarantine Warning
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/20">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onModeratePost(post, 'hidden')}
                        className="px-3.5 py-1.5 bg-secondary-container text-on-secondary-container text-xs font-semibold rounded-lg hover:opacity-95 transition-opacity flex items-center gap-1 cursor-pointer"
                      >
                        <MaterialIcon name="visibility_off" className="text-[16px]" />
                        <span>Hide &amp; Send Chemical Warning</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onModeratePost(post, 'routed_dae')}
                        className="px-3 py-1.5 bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <MaterialIcon name="route" className="text-[16px]" />
                        <span>Route to DAE Extension Officer</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onModeratePost(post, 'replaced_organic')}
                      className="text-primary hover:underline text-xs font-semibold cursor-pointer"
                    >
                      Replace With Organic Bio-Control Guide
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. System Health & Telemetry */}
      <section className="bg-surface-container-lowest rounded-xl shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
              <h2 className="font-display text-xl font-semibold text-on-surface">
                MERN Infrastructure &amp; National Gateway Telemetry
              </h2>
            </div>
            <p className="text-sm text-on-surface-variant mt-1">
              Node clusters, database replication logs, media CDNs, and Bangladesh Telecom IVR integration health.
            </p>
          </div>
          <div className="flex items-center gap-2 text-primary text-xs font-semibold bg-primary/10 px-3 py-1.5 rounded-full self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-primary-container animate-ping" />
            <span className="tabular-nums">99.98% Composite Uptime</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-2">
          {infraNodes.map((node) => (
            <div key={node.id} className="p-4 rounded-xl bg-surface-container-low flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-on-surface">{node.name}</span>
                <span className="w-2 h-2 rounded-full bg-primary-container" />
              </div>
              <div className="my-2">
                <div
                  className={`font-display text-2xl font-bold font-data-tabular ${
                    node.id === 'node-ivr' ? 'text-primary' : 'text-on-surface'
                  }`}
                >
                  {node.primaryMetric}
                </div>
                <p className="text-xs text-on-surface-variant mt-0.5">{node.description}</p>
              </div>
              <div className="pt-2 flex items-center justify-between text-xs font-medium text-on-surface-variant">
                <span className={node.id === 'node-mongo' || node.id === 'node-express' ? 'text-primary' : ''}>
                  {node.footerLeft}
                </span>
                <span className="font-data-tabular text-primary font-semibold">{node.footerRight}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 rounded-lg bg-inverse-surface text-inverse-on-surface font-data-tabular text-xs flex flex-col lg:flex-row lg:items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-primary-fixed uppercase tracking-wider font-semibold shrink-0">
              LOG [SYS-DHX]
            </span>
            <span className="truncate">
              POST /api/v1/telehealth/session/jitsi-token - 200 OK (farmer_id: BD-SRJ-291) - Room active in Sirajganj
            </span>
          </div>
          <div className="flex items-center gap-4 text-inverse-on-surface/75 shrink-0">
            <span>Shard 02: 41% load</span>
            <span>Last sync: {lastSyncSeconds} sec ago</span>
          </div>
        </div>
      </section>
    </div>
  );
}
