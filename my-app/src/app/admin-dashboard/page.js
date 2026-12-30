'use client';

import { useEffect, useRef, useState } from 'react';
import {
  INITIAL_ADVISORIES,
  INITIAL_DOCTORS,
  INITIAL_FARMERS,
  INITIAL_INFRA_NODES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PATHOLOGY,
  INITIAL_POSTS,
  INITIAL_SESSIONS,
  INITIAL_SETTINGS,
} from '../data/admin/initialData';
import { RegisteredUsersView } from '../components/admin-dashboard/RegisteredUsersView';
import { api, logout } from '../lib/api';
import { Sidebar } from '../components/admin-dashboard/Sidebar';
import { TopBar } from '../components/admin-dashboard/TopBar';
import { OverviewView } from '../components/admin-dashboard/OverviewView';
import { DoctorVerificationView } from '../components/admin-dashboard/DoctorVerificationView';
import { TelehealthSessionsView } from '../components/admin-dashboard/TelehealthSessionsView';
import { CommunityModerationView } from '../components/admin-dashboard/CommunityModerationView';
import { PathologyRecordsView } from '../components/admin-dashboard/PathologyRecordsView';
import { FarmerRegistryView } from '../components/admin-dashboard/FarmerRegistryView';
import { SystemSettingsView } from '../components/admin-dashboard/SystemSettingsView';
import { OperationalModals } from '../components/admin-dashboard/OperationalModals';
import { MaterialIcon } from '../components/admin-dashboard/MaterialIcon';

const STORAGE_KEY = 'naturecare_bd_admin_state_v1';

export default function AdminDashboardPage() {
  const [activeRoute, setActiveRoute] = useState('overview-metrics');
  const [signedOut, setSignedOut] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hydrated, setHydrated] = useState(false);

  const [doctors, setDoctors] = useState([]);

  // Doctor applications come from the database
  useEffect(() => {
    api('/doctors/admin/all')
      .then(({ doctors: list }) =>
        setDoctors(
          list.map((d) => ({
            id: d.id,
            initials: d.name.replace(/^Dr\.?\s*/i, '').split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase(),
            avatarTone: 'primary',
            name: d.name,
            bvcId: d.bvcNumber || d.dlsRegNo || '-',
            university: d.degree || '-',
            specialty: d.specializations?.join(', ') || 'Veterinary',
            specialtyIcon: 'stethoscope',
            specialtyTone: 'tertiary',
            documentName: d.certificateName || 'No certificate uploaded',
            submittedAt: new Date(d.createdAt).toLocaleDateString('en-GB'),
            metaDetail: '',
            token: d.id.slice(-8).toUpperCase(),
            district: d.districtLabel || d.division || '-',
            phone: d.phone || '-',
            experienceYears: d.experienceYears,
            status: d.status,
            auditTrail: [],
          })),
        ),
      )
      .catch((err) => window.alert(`Could not load doctors: ${err.message}`));
  }, []);

  // Registry, lab records, advisories and settings come from the database
  const farmerRow = (f) => ({
    farmerCode: 'USER', farmType: '-', herdOrAcreage: '-', subsidyReceivedBdt: 0, consultationsCount: 0, lastActive: '-',
    ...f,
    id: f.id || f._id,
  });
  const recordRow = (r) => ({ aiConfidence: 0, reportedBy: '-', ...r, id: r._id, timestamp: new Date(r.createdAt).toLocaleDateString('en-GB') });
  const advisoryRow = (a) => ({ ...a, id: a._id, sentAt: new Date(a.createdAt).toLocaleString('en-GB'), sentBy: 'Admin' });

  useEffect(() => {
    const fail = (err) => showToast(`Could not load data: ${err.message}`);
    api('/admin/farmers').then((r) => setFarmers(r.farmers.map(farmerRow))).catch(fail);
    api('/admin/pathology').then((r) => setPathology(r.records.map(recordRow))).catch(fail);
    api('/admin/broadcasts').then((r) => setAdvisories(r.broadcasts.map(advisoryRow))).catch(fail);
    api('/admin/settings')
      .then((r) => setSettings((prev) => Object.fromEntries(Object.keys(prev).map((k) => [k, r.settings[k] ?? prev[k]]))))
      .catch(fail);
  }, []);

  // Moderation queue and consultation sessions come from the database
  const postRow = (q) => ({
    id: q._id,
    postCode: `Post #Q-${q._id.slice(-5).toUpperCase()}`,
    severity: q.isUrgent ? 'level3' : 'review',
    severityLabel: q.isUrgent ? 'Urgent' : 'For review',
    timeAgo: new Date(q.createdAt).toLocaleString('en-GB'),
    title: q.title,
    bodyBengali: q.body,
    flagTitle: q.isUrgent ? 'Marked urgent by the author' : 'Community question',
    flagSubtitle: q.author?.fullName || 'Member',
    location: q.district,
    category: q.category,
    status: q.moderationStatus || 'pending',
  });
  const sessionRow = (a) => ({
    id: a.id,
    roomCode: `#${a.code}`,
    jitsiUrl: a.jitsiLink,
    farmerName: a.farmerName || 'Farmer',
    location: '-',
    doctorName: a.doctorName || '-',
    condition: a.symptoms,
    status: a.status === 'completed' ? 'completed' : a.status === 'confirmed' ? 'live' : 'scheduled',
    scheduledLabel: a.slot,
    elapsedSeconds: 0,
    bitrateLabel: a.channel,
    vetImage: '',
  });

  useEffect(() => {
    const fail = (err) => showToast(`Could not load data: ${err.message}`);
    api('/admin/questions').then((r) => setPosts(r.questions.map(postRow))).catch(fail);
    api('/appointments')
      .then((r) => setSessions(r.appointments.filter((a) => a.status !== 'cancelled').map(sessionRow)))
      .catch(fail);
  }, []);

  // Sends a change to the server; returns null (and explains) if it fails
  const save = (path, method, body) =>
    api(path, { method, body }).catch((err) => {
      window.alert(err.message);
      return null;
    });

  // Saves approve/reject; the screen changes only if the server accepts it
  const saveDoctorStatus = (doc, status) =>
    api(`/doctors/admin/${doc.id}/status`, { method: 'PATCH', body: { status } })
      .then(() => true)
      .catch((err) => {
        window.alert(err.message);
        return false;
      });
  const [sessions, setSessions] = useState([]);
  const [posts, setPosts] = useState([]);
  const [pathology, setPathology] = useState(INITIAL_PATHOLOGY);
  const [farmers, setFarmers] = useState(INITIAL_FARMERS);
  const [advisories, setAdvisories] = useState(INITIAL_ADVISORIES);
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [completedCallsCount, setCompletedCallsCount] = useState(3842);

  const [infraNodes, setInfraNodes] = useState(INITIAL_INFRA_NODES);
  const [syncing, setSyncing] = useState(false);
  const [lastSyncSeconds, setLastSyncSeconds] = useState(2);
  const [modal, setModal] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const toastTimerRef = useRef(null);
  const syncTimerRef = useRef(null);

  const showToast = (msg) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMessage(msg);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3600);
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (
          Array.isArray(parsed.doctors) &&
          Array.isArray(parsed.sessions) &&
          Array.isArray(parsed.posts)
        ) {
          setDoctors(parsed.doctors);
          setSessions(parsed.sessions);
          setPosts(parsed.posts);
          if (Array.isArray(parsed.pathology)) setPathology(parsed.pathology);
          if (Array.isArray(parsed.farmers)) setFarmers(parsed.farmers);
          if (Array.isArray(parsed.advisories)) setAdvisories(parsed.advisories);
          if (parsed.settings) setSettings((prev) => ({ ...prev, ...parsed.settings }));
          if (Array.isArray(parsed.notifications)) setNotifications(parsed.notifications);
          if (typeof parsed.completedCallsCount === 'number') {
            setCompletedCallsCount(parsed.completedCallsCount);
          }
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload = {
        doctors,
        sessions,
        posts,
        pathology,
        farmers,
        advisories,
        settings,
        notifications,
        completedCallsCount,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    hydrated,
    doctors,
    sessions,
    posts,
    pathology,
    farmers,
    advisories,
    settings,
    notifications,
    completedCallsCount,
  ]);

  useEffect(() => {
    if (!hydrated) return;
    const interval = setInterval(() => {
      setSessions((prev) =>
        prev.map((s) =>
          s.status === 'live' ? { ...s, elapsedSeconds: (s.elapsedSeconds || 0) + 1 } : s,
        ),
      );
      setLastSyncSeconds((s) => (s >= 59 ? 1 : s + 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [hydrated]);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    };
  }, []);

  const handleSyncCluster = () => {
    if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    setSyncing(true);
    syncTimerRef.current = setTimeout(() => {
      setSyncing(false);
      setLastSyncSeconds(0);
      const latency = 10 + Math.floor(Math.random() * 5);
      setInfraNodes((prev) =>
        prev.map((node) =>
          node.id === 'node-mongo' ? { ...node, primaryMetric: `${latency} ms` } : node,
        ),
      );
      showToast('Dhaka Central Cluster (dhaka-central-01) synced with BVC & DLS gateways.');
    }, 650);
  };

  const handleExportCsv = () => {
    const rows = [
      ['RecordType', 'ID', 'NameOrTitle', 'District', 'Status', 'Detail'],
      ...doctors.map((d) => ['DoctorBVC', d.bvcId, d.name, d.district, d.status, d.specialty]),
      ...sessions.map((s) => [
        'TelehealthSession',
        s.roomCode,
        s.farmerName,
        s.location,
        s.status,
        s.condition,
      ]),
      ...posts.map((p) => [
        'ModerationFlag',
        p.postCode,
        p.flagTitle,
        p.location,
        p.status,
        `${p.confidencePercent}%`,
      ]),
      ...pathology.map((pat) => [
        'PathologyScan',
        pat.scanCode,
        pat.detectedPathogen,
        pat.district,
        pat.labStatus,
        `${pat.aiConfidence}%`,
      ]),
      ...farmers.map((f) => [
        'FarmerRegistry',
        f.farmerCode,
        f.name,
        f.district,
        f.verifiedDls ? 'DLS Verified' : 'Pending KYC',
        f.farmType,
      ]),
    ];

    const csvContent = rows
      .map((r) => r.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `naturecare-bd-audit-${new Date().toISOString().slice(0, 10)}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Exported NatureCare national operations CSV audit.');
  };

  const handleApproveDoctor = async (doc) => {
    if (!(await saveDoctorStatus(doc, 'approved'))) return;
    setDoctors((prev) =>
      prev.map((d) =>
        d.id === doc.id
          ? {
              ...d,
              status: 'approved',
              auditTrail: [
                {
                  id: `a-${Date.now()}`,
                  timestamp: 'Just now',
                  actor: 'Dr. Aminul Islam',
                  action: 'Approved BVC License',
                  note: 'Verified registration token & provisioned live Jitsi telehealth room.',
                },
                ...(d.auditTrail || []),
              ],
            }
          : d,
      ),
    );
    showToast(`Approved ${doc.name} (${doc.bvcId}) for national telehealth roster.`);
  };

  const handleConfirmRequestReview = (doc, note) => {
    setDoctors((prev) =>
      prev.map((d) =>
        d.id === doc.id
          ? {
              ...d,
              status: 'review',
              reviewNote: 'Inspection / Bio Clarification Requested',
              auditTrail: [
                {
                  id: `a-${Date.now()}`,
                  timestamp: 'Just now',
                  actor: 'Dr. Aminul Islam',
                  action: 'Requested Inspection / Clarification',
                  note,
                },
                ...(d.auditTrail || []),
              ],
            }
          : d,
      ),
    );
    showToast(`Moved ${doc.name} to Reviewing queue.`);
  };

  const handleConfirmRejectDoctor = async (doc, reason) => {
    if (!(await saveDoctorStatus(doc, 'rejected'))) return;
    setDoctors((prev) =>
      prev.map((d) =>
        d.id === doc.id
          ? {
              ...d,
              status: 'rejected',
              auditTrail: [
                {
                  id: `a-${Date.now()}`,
                  timestamp: 'Just now',
                  actor: 'Dr. Aminul Islam',
                  action: 'Application Rejected',
                  note: reason,
                },
                ...(d.auditTrail || []),
              ],
            }
          : d,
      ),
    );
    showToast(`Rejected application for ${doc.name}.`);
  };

  const handleAddDoctor = (payload) => {
    const parts = payload.name.replace(/^Dr\.\s*/i, '').trim().split(/\s+/);
    const initials =
      parts.length >= 2
        ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
        : payload.name.slice(0, 2).toUpperCase();

    const created = {
      id: `doc-${Date.now()}`,
      initials,
      avatarTone: 'primary',
      name: payload.name,
      bvcId: payload.bvcId,
      university: payload.university,
      specialty: payload.specialty,
      specialtyIcon: 'medical_services',
      specialtyTone: 'primary',
      documentName: `${payload.bvcId}_DLS_Clearance.pdf`,
      submittedAt: 'Just now',
      metaDetail: `District: ${payload.district}`,
      district: payload.district,
      phone: payload.phone,
      experienceYears: payload.experienceYears,
      status: 'pending',
      auditTrail: [
        {
          id: `a-${Date.now()}`,
          timestamp: 'Just now',
          actor: 'Lead Registrar Entry',
          action: 'Added to BVC Onboarding Queue',
          note: `Registered from ${payload.university} for ${payload.district}.`,
        },
      ],
    };
    setDoctors((prev) => [created, ...prev]);
    showToast(`Added ${created.name} (${created.bvcId}) to pending queue.`);
  };

  const handleTerminateSession = async (sess) => {
    if (!(await save(`/appointments/${sess.id}/status`, 'PATCH', { status: 'completed' }))) return;
    setSessions((prev) =>
      prev.map((s) =>
        s.id === sess.id
          ? { ...s, status: 'completed', bitrateLabel: 'Session Closed by Superadmin' }
          : s,
      ),
    );
    setCompletedCallsCount((c) => c + 1);
    showToast(`Terminated ${sess.roomCode} (${sess.farmerName}). Consultation archived.`);
  };

  const handleForceStartSession = async (sess) => {
    if (!(await save(`/appointments/${sess.id}/status`, 'PATCH', { status: 'confirmed' }))) return;
    setSessions((prev) =>
      prev.map((s) =>
        s.id === sess.id
          ? {
              ...s,
              status: 'live',
              elapsedSeconds: 1,
              bitrateLabel: 'WebRTC: 2.1 Mbps (HD 720p)',
            }
          : s,
      ),
    );
    showToast(`Force-started Jitsi room ${sess.roomCode} for ${sess.farmerName}.`);
  };

  const handleConfirmReassign = (sess, doctorName) => {
    setSessions((prev) => prev.map((s) => (s.id === sess.id ? { ...s, doctorName } : s)));
    showToast(`Reassigned ${sess.roomCode} to ${doctorName}.`);
  };

  const handleConfirmDispatchDae = (sess, unitName, note) => {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === sess.id
          ? {
              ...s,
              status: 'live',
              doctorName: unitName,
              elapsedSeconds: 1,
              bitrateLabel: 'Field Dispatch Active (Mobile 4G)',
              notes: note,
            }
          : s,
      ),
    );
    showToast(`Dispatched ${unitName} for ${sess.farmerName}.`);
  };

  const handleModeratePost = async (post, action) => {
    const mappedStatus =
      action === 'notified' || action === 'escalated'
        ? 'escalated'
        : action === 'routed_dae' || action === 'hidden'
          ? 'hidden'
          : action;

    const hidden = mappedStatus === 'hidden';
    if (!(await save(`/questions/${post.id}/moderation`, 'PATCH', { hidden, status: mappedStatus }))) return;

    setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, status: mappedStatus } : p)));

    const messages = {
      escalated: `Escalated ${post.postCode} to Upazila DLS Officer in ${post.location}.`,
      notified: `District Biosecurity Surveillance alerted for ${post.location}.`,
      approved_quarantine: `Published ${post.postCode} with mandatory Quarantine Class-A warning banner.`,
      hidden: `Hidden ${post.postCode} and sent pesticide toxicity alert to grower.`,
      routed_dae: `Routed ${post.postCode} to DAE Extension Officer for safe pest guidance.`,
      replaced_organic: `Replaced chemical dosage advice on ${post.postCode} with Organic Bio-Control Guide.`,
    };
    showToast(messages[action] || `Updated ${post.postCode}.`);
  };

  const handleSendBroadcast = async (advisory) => {
    const { title, message, severity, districts, channels } = advisory;
    const saved = await save('/admin/broadcasts', 'POST', { title, message, severity, districts, channels });
    if (!saved) return;
    const created = {
      ...advisory,
      id: `adv-${Date.now()}`,
      sentAt: 'Just now',
      sentBy: 'Dr. Aminul Islam',
    };
    setAdvisories((prev) => [created, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Broadcast Sent: ${created.title}`,
        detail: `Dispatched to ${created.districts.join(', ')} via ${created.channels.join(', ')}.`,
        time: 'Just now',
        severity: created.severity === 'Class-A Quarantine' ? 'critical' : 'warning',
        read: false,
        targetRoute: 'system-settings',
      },
      ...prev,
    ]);
    showToast(`Outbreak advisory transmitted to ${created.districts.length} districts.`);
  };

  if (signedOut) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-6 overflow-x-clip">
        <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-lg p-8 border border-outline-variant/30 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center">
              <MaterialIcon name="potted_plant" className="text-on-primary text-[24px]" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-primary">NatureCare</h1>
              <p className="text-xs font-semibold text-on-surface-variant">
                BD Clinical &amp; Agro Operations Portal
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low space-y-1">
            <div className="text-xs font-semibold text-on-surface-variant">Signed Out Safely</div>
            <div className="text-sm font-semibold text-on-surface">
              Dr. Aminul Islam · Lead Registrar
            </div>
            <div className="text-xs text-on-surface-variant">
              Cluster: dhaka-central-01 · BVC Gateway BD-DHX
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setSignedOut(false);
              showToast('Signed in as Dr. Aminul Islam (Lead Registrar).');
            }}
            className="w-full py-3 rounded-xl bg-primary-container hover:bg-primary text-on-primary font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <MaterialIcon name="login" className="text-[18px]" />
            <span>Resume Superadmin Session</span>
          </button>
        </div>
      </div>
    );
  }

  const pendingDoctorsCount = 9 + doctors.filter((d) => d.status === 'pending').length;
  const liveSessionsCount = sessions.filter((s) => s.status === 'live').length;
  const flaggedPostsCount = posts.filter((p) => p.status === 'flagged').length;
  const approvedDoctors = doctors.filter((d) => d.status === 'approved');
  const emergencySessions = sessions.filter((s) => s.status === 'emergency');
  const activeFarmersCount = 14274 + farmers.length;

  return (
    <div className="min-h-screen bg-surface text-on-surface overflow-x-clip">
      <Sidebar
        activeRoute={activeRoute}
        onNavigate={setActiveRoute}
        pendingDoctorsCount={pendingDoctorsCount}
        liveSessionsCount={liveSessionsCount}
        flaggedPostsCount={flaggedPostsCount}
        onSignOut={() => logout().then(() => window.location.assign('/'))}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="lg:pl-72 min-w-0">
        <TopBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onNavigate={setActiveRoute}
          notifications={notifications}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
          onNotificationClick={(item) => {
            setNotifications((prev) =>
              prev.map((n) => (n.id === item.id ? { ...n, read: true } : n)),
            );
            setActiveRoute(item.targetRoute);
          }}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          doctors={doctors}
          sessions={sessions}
          posts={posts}
          pathology={pathology}
          farmers={farmers}
          onOpenEmergencyModal={() => setModal({ type: 'emergency_center' })}
        />

        <main className="w-full pt-16 bg-surface min-h-screen min-w-0">
          <section className="px-4 sm:px-6 py-3.5 bg-surface-container-lowest shadow-xs flex flex-col xl:flex-row xl:items-center justify-between gap-3 border-b border-outline-variant/20">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1.5 bg-primary-container/10 px-2.5 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" />
                <span className="text-xs font-semibold text-primary-container uppercase tracking-wider">
                  MERN Cluster Active
                </span>
              </div>
              <div className="h-4 w-px bg-outline-variant/40 hidden sm:block" />
              <div className="flex items-center gap-1 text-on-surface-variant text-xs font-semibold">
                <MaterialIcon name="my_location" className="text-[16px] text-tertiary" />
                <span>Bangladesh National Hub (64 Districts Coverage)</span>
              </div>
              <span className="text-xs font-medium text-on-surface-variant/80">
                গণপ্রজাতন্ত্রী বাংলাদেশ অনুমোদিত কৃষি ও ভেটেরিনারি কেয়ার
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <MaterialIcon name="cloud_download" className="text-[18px]" />
                <span>Export CSV Audit</span>
              </button>
              <button
                type="button"
                onClick={() => setModal({ type: 'broadcast_advisory' })}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-secondary-container text-on-secondary-container text-xs font-semibold rounded-lg shadow-xs hover:opacity-95 transition-opacity whitespace-nowrap cursor-pointer"
              >
                <MaterialIcon name="campaign" className="text-[18px]" />
                <span>Broadcast Outbreak Advisory</span>
              </button>
              <button
                type="button"
                onClick={handleSyncCluster}
                title="Sync live cluster state"
                aria-label="Sync live cluster state"
                className="p-1.5 bg-surface-container text-on-surface-variant hover:text-on-surface rounded-lg transition-colors cursor-pointer"
              >
                <MaterialIcon
                  name="sync"
                  className={`text-[20px] transition-transform duration-700 ${
                    syncing ? 'rotate-180 text-primary' : ''
                  }`}
                />
              </button>
            </div>
          </section>

          {activeRoute === 'overview-metrics' && (
            <OverviewView
              doctors={doctors}
              sessions={sessions}
              posts={posts}
              infraNodes={infraNodes}
              lastSyncSeconds={lastSyncSeconds}
              activeFarmersCount={activeFarmersCount}
              completedCallsCount={completedCallsCount}
              onNavigate={setActiveRoute}
              onApproveDoctor={handleApproveDoctor}
              onRequestDoctorReview={(doc) => setModal({ type: 'request_review', doctor: doc })}
              onRejectDoctor={(doc) => setModal({ type: 'reject_doctor', doctor: doc })}
              onViewCredentials={(doc) => setModal({ type: 'credentials', doctor: doc })}
              onViewAuditTrail={(doc) => setModal({ type: 'audit', doctor: doc })}
              onMonitorSession={(session) => setModal({ type: 'monitor_session', session })}
              onTerminateSession={handleTerminateSession}
              onForceStartSession={handleForceStartSession}
              onReassignSession={(session) => setModal({ type: 'reassign_session', session })}
              onDispatchDae={(session) => setModal({ type: 'dispatch_dae', session })}
              onModeratePost={handleModeratePost}
            />
          )}

          {activeRoute === 'doctor-verification-bvc-licensing' && (
            <DoctorVerificationView
              doctors={doctors}
              onApproveDoctor={handleApproveDoctor}
              onRequestDoctorReview={(doc) => setModal({ type: 'request_review', doctor: doc })}
              onRejectDoctor={(doc) => setModal({ type: 'reject_doctor', doctor: doc })}
              onViewCredentials={(doc) => setModal({ type: 'credentials', doctor: doc })}
              onViewAuditTrail={(doc) => setModal({ type: 'audit', doctor: doc })}
              onAddDoctor={handleAddDoctor}
            />
          )}

          {activeRoute === 'telehealth-appointments-jitsi-sessions' && (
            <TelehealthSessionsView
              sessions={sessions}
              onMonitorSession={(session) => setModal({ type: 'monitor_session', session })}
              onTerminateSession={handleTerminateSession}
              onForceStartSession={handleForceStartSession}
              onReassignSession={(session) => setModal({ type: 'reassign_session', session })}
              onDispatchDae={(session) => setModal({ type: 'dispatch_dae', session })}
            />
          )}

          {activeRoute === 'community-qa-moderation' && (
            <CommunityModerationView posts={posts} onModeratePost={handleModeratePost} />
          )}

          {activeRoute === 'disease-pathology-records' && (
            <PathologyRecordsView
              records={pathology}
              onUpdateStatus={async (id, status) => {
                if (!(await save(`/admin/pathology/${id}`, 'PATCH', { labStatus: status }))) return;
                setPathology((prev) =>
                  prev.map((r) => (r.id === id ? { ...r, labStatus: status } : r)),
                );
                showToast(`Updated pathology record status to ${status}.`);
              }}
            />
          )}

          {activeRoute === 'registered-users' && <RegisteredUsersView />}

          {activeRoute === 'farmer-user-management' && (
            <FarmerRegistryView
              farmers={farmers}
              onToggleDlsVerification={async (id) => {
                const farmer = farmers.find((f) => f.id === id);
                if (farmer.selfRegistered) return window.alert('This is a self-registered account; its verification cannot be changed here.');
                if (!(await save(`/admin/farmers/${id}`, 'PATCH', { verifiedDls: !farmer.verifiedDls }))) return;
                setFarmers((prev) =>
                  prev.map((f) => (f.id === id ? { ...f, verifiedDls: !f.verifiedDls } : f)),
                );
                showToast('Updated farmer DLS KYC verification status.');
              }}
              onAddFarmer={async (payload) => {
                const body = Object.fromEntries(Object.entries(payload).filter(([, v]) => v !== '' && v !== undefined));
                if (body.subsidyReceivedBdt !== undefined) body.subsidyReceivedBdt = Number(body.subsidyReceivedBdt);
                const saved = await save('/admin/farmers', 'POST', body);
                if (!saved) return;
                setFarmers((prev) => [
                  {
                    ...payload,
                    ...farmerRow(saved.farmer),
                    consultationsCount: 0,
                    lastActive: 'Registered just now',
                  },
                  ...prev,
                ]);
                showToast(`Registered ${payload.name} (${saved.farmer.farmerCode}) in National Grower Registry.`);
              }}
            />
          )}

          {activeRoute === 'system-settings' && (
            <SystemSettingsView
              settings={settings}
              onUpdateSettings={async (next) => {
                if (!(await save('/admin/settings', 'PATCH', next))) return;
                setSettings(next);
                showToast('Updated NatureCare national gateway configuration.');
              }}
              infraNodes={infraNodes}
              advisories={advisories}
              onOpenBroadcast={() => setModal({ type: 'broadcast_advisory' })}
              onSyncCluster={handleSyncCluster}
            />
          )}
        </main>
      </div>

      <OperationalModals
        modal={modal}
        onClose={() => setModal(null)}
        approvedDoctors={approvedDoctors}
        emergencySessions={emergencySessions}
        onApproveDoctor={handleApproveDoctor}
        onConfirmRequestReview={handleConfirmRequestReview}
        onConfirmRejectDoctor={handleConfirmRejectDoctor}
        onConfirmReassign={handleConfirmReassign}
        onConfirmDispatchDae={handleConfirmDispatchDae}
        onTerminateSession={handleTerminateSession}
        onSendBroadcast={handleSendBroadcast}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-xl shadow-lg flex items-center gap-2.5 max-w-md border border-primary-fixed/20"
        >
          <MaterialIcon name="check_circle" className="text-primary-fixed text-[18px] shrink-0" />
          <span className="text-xs font-medium leading-snug">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}