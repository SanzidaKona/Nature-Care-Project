"use client";
import { MaterialIcon } from './MaterialIcon';

export function Sidebar({
  activeRoute,
  onNavigate,
  pendingDoctorsCount,
  liveSessionsCount,
  flaggedPostsCount,
  onSignOut,
  mobileOpen,
  onCloseMobile,
}) {
  const navItems = [
    { id: 'overview-metrics', label: 'Overview / Metrics', icon: 'grid_view' },
    {
      id: 'doctor-verification-bvc-licensing',
      label: 'Doctor Verification & BVC',
      icon: 'verified',
      badge: pendingDoctorsCount,
    },
    {
      id: 'telehealth-appointments-jitsi-sessions',
      label: 'Telehealth Sessions',
      icon: 'video_camera_front',
      liveDot: liveSessionsCount > 0,
    },
    {
      id: 'community-qa-moderation',
      label: 'Community Q&A Moderation',
      icon: 'forum',
      badge: flaggedPostsCount > 0 ? flaggedPostsCount : undefined,
    },
    { id: 'disease-pathology-records', label: 'Disease & Pathology', icon: 'microbiology' },
    { id: 'farmer-user-management', label: 'Farmer & User Registry', icon: 'groups' },
    { id: 'registered-users', label: 'Registered Users', icon: 'person_search' },
    { id: 'system-settings', label: 'System Settings', icon: 'settings' },
  ];

  const handleSelect = (id) => {
    onNavigate(id);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-inverse-surface/40 backdrop-blur-xs z-40 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-r border-outline-variant/25 transition-transform duration-200 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col flex-1 overflow-y-auto">
          <div className="px-6 pt-6 pb-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleSelect('overview-metrics')}
              className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
            >
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shrink-0">
                <MaterialIcon name="potted_plant" className="text-on-primary text-[20px]" />
              </div>
              <div>
                <span className="font-display text-xl font-bold text-primary tracking-tight block leading-tight">
                  NatureCare
                </span>
                <span className="text-xs font-semibold text-on-surface-variant block tracking-wide">
                  BD Clinical &amp; Agro Admin
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high"
              aria-label="Close navigation menu"
            >
              <MaterialIcon name="close" className="text-[20px]" />
            </button>
          </div>

          <div className="px-6 py-1">
            <div className="px-3 py-1.5 bg-surface-container rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" />
                <span className="text-xs font-semibold text-on-surface">BVC Gateway Live</span>
              </div>
              <span className="text-xs font-semibold text-on-surface-variant uppercase font-data-tabular">
                BD-DHX
              </span>
            </div>
          </div>

          <nav className="flex-1 px-4 py-4 space-y-1" aria-label="Primary Admin Navigation">
            {navItems.map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors text-left cursor-pointer ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container shadow-xs'
                      : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <MaterialIcon name={item.icon} className="text-[20px] shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>

                  {typeof item.badge === 'number' && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-semibold font-data-tabular shrink-0 ${
                        isActive
                          ? 'bg-on-primary-container/20 text-on-primary-container'
                          : 'bg-secondary-fixed text-on-secondary-fixed-variant'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}

                  {item.liveDot && (
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-container" />
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 bg-surface-container/60">
          <div className="p-2.5 rounded-xl bg-surface-container-lowest flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0">
                <MaterialIcon name="person" className="text-on-primary text-[18px]" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold text-on-surface leading-tight truncate">
                  Dr. Aminul Islam
                </span>
                <span className="text-xs font-medium text-on-surface-variant leading-tight truncate">
                  Lead Registrar
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onSignOut}
              title="Sign out"
              aria-label="Sign out"
              className="p-1.5 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container transition-colors flex items-center justify-center cursor-pointer"
            >
              <MaterialIcon name="logout" className="text-[20px]" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
