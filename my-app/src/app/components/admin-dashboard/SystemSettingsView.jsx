"use client";
import { MaterialIcon } from './MaterialIcon';

export function SystemSettingsView({
  settings,
  onUpdateSettings,
  infraNodes,
  advisories,
  onOpenBroadcast,
  onSyncCluster,
}) {
  const toggleField = (key) => {
    onUpdateSettings({ ...settings, [key]: !settings[key] });
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <section className="xl:col-span-7 bg-surface-container-lowest rounded-xl shadow-sm p-6 space-y-5">
          <div className="pb-4 border-b border-outline-variant/25 flex items-center justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold text-on-surface">
                National Gateway &amp; Triage Settings
              </h1>
              <p className="text-sm text-on-surface-variant mt-1">
                Configure AI Disease Vision thresholds, 16123 IVR trunk routing, and WebRTC relay nodes.
              </p>
            </div>
            <button
              type="button"
              onClick={onSyncCluster}
              className="px-3.5 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-xs font-semibold text-on-surface flex items-center gap-1.5 cursor-pointer"
            >
              <MaterialIcon name="sync" className="text-[16px]" />
              <span>Sync Cluster</span>
            </button>
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="vision-threshold" className="text-sm font-semibold text-on-surface">
                AI Vision Outbreak Auto-Flag Threshold
              </label>
              <span className="font-data-tabular text-sm font-bold text-primary">
                {settings.aiVisionThreshold}%
              </span>
            </div>
            <input
              id="vision-threshold"
              type="range"
              min={70}
              max={99}
              value={settings.aiVisionThreshold}
              onChange={(e) =>
                onUpdateSettings({ ...settings, aiVisionThreshold: Number(e.target.value) })
              }
              className="w-full accent-primary cursor-pointer"
            />
            <p className="text-xs text-on-surface-variant">
              Submissions matching Class-A pathogens above {settings.aiVisionThreshold}% confidence are automatically routed to the Superadmin Triage Queue.
            </p>
          </div>

          <div className="space-y-3">
            {[
              {
                key: 'autoEscalateLevel3',
                title: 'Auto-Escalate Biosecurity Level 3 Flags',
                desc: 'Immediately alert Upazila DLS Officers on suspected Avian Influenza or FMD clusters.',
              },
              {
                key: 'ivr16123Enabled',
                title: '16123 Krishi Bondhu Toll-Free IVR Bridge',
                desc: 'Keep BTCL SIP trunks active for non-smartphone voice consult fallback.',
              },
              {
                key: 'dlsAutoSync',
                title: 'Bangladesh DLS & BVC Ledger Auto-Sync',
                desc: 'Reconcile practitioner registration tokens every 15 minutes.',
              },
              {
                key: 'jitsiRecordingEnabled',
                title: 'Encrypted Clinical Telehealth Audit Archiving',
                desc: 'Store Jitsi diagnostic summaries in Cloudinary compliance bucket.',
              },
            ].map((item) => {
              const active = settings[item.key];
              return (
                <div
                  key={item.key}
                  className="p-4 rounded-xl bg-surface-container-low flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-sm font-semibold text-on-surface">{item.title}</div>
                    <div className="text-xs text-on-surface-variant mt-0.5">{item.desc}</div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={active}
                    onClick={() => toggleField(item.key)}
                    className={`w-12 h-6 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer ${
                      active ? 'bg-primary-container' : 'bg-outline-variant'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                        active ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-on-surface">Primary WebRTC TURN / STUN Relay</div>
              <div className="text-xs text-on-surface-variant">Select active regional edge node for Jitsi bridges.</div>
            </div>
            <select
              value={settings.turnRelayRegion}
              onChange={(e) =>
                onUpdateSettings({
                  ...settings,
                  turnRelayRegion: e.target.value,
                })
              }
              className="px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/40 text-xs font-semibold text-on-surface outline-none"
            >
              <option value="Dhaka Equinix BD-IX">Dhaka Equinix BD-IX</option>
              <option value="Chattogram Edge POP">Chattogram Edge POP</option>
              <option value="Singapore Fallback">Singapore Fallback</option>
            </select>
          </div>
        </section>

        <section className="xl:col-span-5 space-y-6">
          <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold text-on-surface">
                Broadcasted Outbreak Advisories
              </h2>
              <button
                type="button"
                onClick={onOpenBroadcast}
                className="px-3 py-1.5 rounded-lg bg-secondary-container text-on-secondary-container text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <MaterialIcon name="campaign" className="text-[16px]" />
                <span>New Advisory</span>
              </button>
            </div>
            <div className="space-y-3">
              {advisories.map((adv) => (
                <div key={adv.id} className="p-4 rounded-xl bg-surface-container-low">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold">
                      {adv.severity}
                    </span>
                    <span className="text-xs font-data-tabular text-on-surface-variant">{adv.sentAt}</span>
                  </div>
                  <h3 className="text-sm font-bold text-on-surface mt-2">{adv.title}</h3>
                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">{adv.message}</p>
                  <div className="mt-2 text-[11px] font-semibold text-primary">
                    Districts: {adv.districts.join(', ')} · Channels: {adv.channels.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6">
            <h2 className="font-display text-lg font-semibold text-on-surface mb-3">MERN Cluster Nodes</h2>
            <div className="space-y-2.5">
              {infraNodes.map((node) => (
                <div
                  key={node.id}
                  className="p-3 rounded-lg bg-surface-container-low flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-semibold text-on-surface">{node.name}</div>
                    <div className="text-on-surface-variant">{node.description}</div>
                  </div>
                  <div className="text-right font-data-tabular">
                    <div className="font-bold text-primary">{node.primaryMetric}</div>
                    <div className="text-on-surface-variant">{node.footerRight}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
