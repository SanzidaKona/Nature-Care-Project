'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MaterialIcon } from './MaterialIcon';

const PRIMARY_SESSION_KEY = 'naturecare_user_session_v1';
const LEGACY_SESSION_KEY = 'naturecare_active_user_v1';

function matchesQuery(fields, q) {
  return fields.some((val) => String(val || '').toLowerCase().includes(q));
}

function getSeverityDotClass(severity) {
  if (severity === 'critical') return 'bg-error';
  if (severity === 'warning') return 'bg-secondary-container';
  return 'bg-primary';
}

function readStoredSessionProfile() {
  if (typeof window === 'undefined') return null;
  for (const key of [PRIMARY_SESSION_KEY, LEGACY_SESSION_KEY]) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw && raw !== 'null') {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
      }
    } catch {
      // ignore storage read error
    }
  }
  return null;
}

function getProfileInitials(label) {
  const parts = String(label || 'SA')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'SA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function TopBar({
  searchQuery = '',
  onSearchChange = () => {},
  onNavigate = () => {},
  notifications = [],
  onMarkAllRead = () => {},
  onNotificationClick = () => {},
  onOpenMobileMenu = () => {},
  doctors = [],
  sessions = [],
  posts = [],
  pathology = [],
  farmers = [],
  onOpenEmergencyModal = () => {},
}) {
  const router = useRouter();
  const safeQuery = typeof searchQuery === 'string' ? searchQuery : '';
  const safeNotifications = Array.isArray(notifications) ? notifications : [];
  const safeDoctors = Array.isArray(doctors) ? doctors : [];
  const safeSessions = Array.isArray(sessions) ? sessions : [];
  const safePosts = Array.isArray(posts) ? posts : [];
  const safePathology = Array.isArray(pathology) ? pathology : [];
  const safeFarmers = Array.isArray(farmers) ? farmers : [];

  const [notifOpen, setNotifOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [adminProfile, setAdminProfile] = useState(null);
  const notifRef = useRef(null);
  const searchRef = useRef(null);

  const unreadCount = safeNotifications.filter((n) => !n.read).length;

  useEffect(() => {
    const syncProfile = () => {
      setAdminProfile(readStoredSessionProfile());
    };

    syncProfile();
    window.addEventListener('storage', syncProfile);
    window.addEventListener('focus', syncProfile);
    return () => {
      window.removeEventListener('storage', syncProfile);
      window.removeEventListener('focus', syncProfile);
    };
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = safeQuery.trim().toLowerCase();
    if (!q) return [];

    const results = [];

    for (const d of safeDoctors) {
      if (matchesQuery([d.name, d.bvcId, d.district, d.token], q)) {
        results.push({
          id: d.id,
          title: d.name,
          subtitle: `${d.bvcId} · ${d.university} · ${d.status}`,
          route: 'doctor-verification-bvc-licensing',
          icon: 'verified',
        });
      }
    }

    for (const s of safeSessions) {
      if (matchesQuery([s.farmerName, s.roomCode, s.condition], q)) {
        results.push({
          id: s.id,
          title: `${s.roomCode} — ${s.farmerName}`,
          subtitle: `${s.condition} · ${String(s.status || '').toUpperCase()}`,
          route: 'telehealth-appointments-jitsi-sessions',
          icon: 'video_camera_front',
        });
      }
    }

    for (const p of safePosts) {
      if (matchesQuery([p.postCode, p.title, p.location], q)) {
        results.push({
          id: p.id,
          title: `${p.postCode} — ${p.location}`,
          subtitle: p.flagTitle,
          route: 'community-qa-moderation',
          icon: 'forum',
        });
      }
    }

    for (const pat of safePathology) {
      if (matchesQuery([pat.scanCode, pat.detectedPathogen, pat.district], q)) {
        results.push({
          id: pat.id,
          title: `${pat.scanCode} — ${pat.detectedPathogen}`,
          subtitle: `${pat.speciesCategory} · ${pat.district}`,
          route: 'disease-pathology-records',
          icon: 'microbiology',
        });
      }
    }

    for (const f of safeFarmers) {
      if (matchesQuery([f.name, f.farmerCode, f.district, f.upazila], q)) {
        results.push({
          id: f.id,
          title: `${f.name} (${f.farmerCode})`,
          subtitle: `${f.farmType} · ${f.upazila}, ${f.district}`,
          route: 'farmer-user-management',
          icon: 'groups',
        });
      }
    }

    return results.slice(0, 7);
  }, [safeQuery, safeDoctors, safeSessions, safePosts, safePathology, safeFarmers]);

  const handleBackNavigation = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  };

  const profileName =
    adminProfile?.fullName ||
    adminProfile?.name ||
    adminProfile?.nameBn ||
    (adminProfile?.email ? adminProfile.email.split('@')[0] : '') ||
    'National Agro-Vet Portal';

  const profileSubtitle =
    adminProfile?.email ||
    (adminProfile?.role
      ? `${String(adminProfile.role).toUpperCase()} Access`
      : 'Superadmin Access');

  return (
    <header className="fixed top-0 left-0 lg:left-72 right-0 h-16 bg-surface/90 backdrop-blur-xl z-20 flex items-center justify-between px-4 lg:px-6 shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-outline-variant/20">
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container cursor-pointer shrink-0"
          aria-label="Open navigation menu"
        >
          <MaterialIcon name="menu" className="text-[22px]" />
        </button>

        <button
          type="button"
          onClick={handleBackNavigation}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold transition-colors cursor-pointer shrink-0"
          title="Go back to previous page"
        >
          <MaterialIcon name="arrow_back" className="text-[16px]" />
          <span>Back</span>
        </button>

        <div className="relative min-w-0" ref={searchRef}>
          <div className="flex items-center gap-2 bg-surface-container-low px-3 py-2 rounded-lg border border-outline-variant/25 focus-within:border-primary/50 transition-colors">
            <MaterialIcon
              name="search"
              className="text-on-surface-variant text-[18px] shrink-0"
            />
            <input
              value={safeQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              placeholder="Search license ID, batch record, triage cases..."
              type="text"
              className="bg-transparent border-0 outline-none text-sm text-on-surface placeholder:text-on-surface-variant w-32 sm:w-56 md:w-72 min-w-0"
            />
            {safeQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-on-surface-variant hover:text-on-surface cursor-pointer shrink-0"
                aria-label="Clear search"
              >
                <MaterialIcon name="close" className="text-[16px]" />
              </button>
            )}
          </div>

          {searchFocused && safeQuery.trim().length > 0 && (
            <div className="absolute left-0 mt-2 bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/40 overflow-hidden z-50 w-72 sm:w-96">
              <div className="px-3.5 py-2 bg-surface-container-low text-xs font-semibold text-on-surface-variant flex items-center justify-between">
                <span>Quick Command Results</span>
                <span className="font-data-tabular">{searchResults.length} matches</span>
              </div>
              {searchResults.length === 0 ? (
                <div className="px-4 py-5 text-sm text-on-surface-variant text-center">
                  No records match &ldquo;{safeQuery}&rdquo;
                </div>
              ) : (
                <ul className="divide-y divide-outline-variant/20 max-h-80 overflow-y-auto">
                  {searchResults.map((res) => (
                    <li key={`${res.route}-${res.id}`}>
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate(res.route);
                          setSearchFocused(false);
                        }}
                        className="w-full px-3.5 py-2.5 flex items-start gap-2.5 hover:bg-surface-container-low text-left transition-colors cursor-pointer"
                      >
                        <MaterialIcon
                          name={res.icon}
                          className="text-primary text-[18px] mt-0.5 shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-on-surface truncate">
                            {res.title}
                          </div>
                          <div className="text-xs text-on-surface-variant truncate">
                            {res.subtitle}
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-xs font-semibold text-on-surface-variant whitespace-nowrap shrink-0">
          <MaterialIcon name="dns" className="text-[14px] text-primary" />
          <span>Cluster: dhaka-central-01</span>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onOpenEmergencyModal}
            title="Emergency Biosecurity Dispatch Center"
            aria-label="Emergency Biosecurity Dispatch Center"
            className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-error transition-colors relative cursor-pointer"
          >
            <MaterialIcon name="emergency_home" className="text-[22px]" />
          </button>

          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              title="Notifications"
              aria-label="Notifications"
              className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors relative cursor-pointer"
            >
              <MaterialIcon name="notifications" className="text-[22px]" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary-container" />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/40 overflow-hidden z-50">
                <div className="px-4 py-3 bg-surface-container-low flex items-center justify-between border-b border-outline-variant/25">
                  <span className="text-sm font-semibold text-on-surface">
                    National Triage Alerts ({unreadCount} unread)
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="divide-y divide-outline-variant/20 max-h-80 overflow-y-auto">
                  {safeNotifications.length === 0 ? (
                    <div className="px-4 py-6 text-xs text-on-surface-variant text-center">
                      No triage alerts right now.
                    </div>
                  ) : (
                    safeNotifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          onNotificationClick(n);
                          setNotifOpen(false);
                        }}
                        className={`w-full px-4 py-3 text-left hover:bg-surface-container-low transition-colors flex items-start gap-3 cursor-pointer ${
                          n.read ? 'opacity-70' : 'bg-surface-container-lowest'
                        }`}
                      >
                        <span
                          className={`mt-1 w-2 h-2 rounded-full shrink-0 ${getSeverityDotClass(
                            n.severity,
                          )}`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-on-surface truncate">
                              {n.title}
                            </span>
                            <span className="text-[11px] font-data-tabular text-on-surface-variant shrink-0">
                              {n.time}
                            </span>
                          </div>
                          <p className="text-xs text-on-surface-variant mt-0.5 line-clamp-2">
                            {n.detail}
                          </p>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="h-6 w-px bg-outline-variant/50 hidden sm:block" />

        <div className="flex items-center gap-2.5">
          <div className="text-right hidden sm:block">
            <span className="text-xs font-semibold text-on-surface block leading-tight">
              {profileName}
            </span>
            <span className="text-xs font-semibold text-primary block leading-tight">
              {profileSubtitle}
            </span>
          </div>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 text-xs font-bold text-on-primary">
            {getProfileInitials(profileName)}
          </div>
        </div>
      </div>
    </header>
  );
}