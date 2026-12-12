"use client";

import { useEffect } from "react";
import { Info, Laptop, Laptop2, LogOut, Smartphone, Tablet, X } from "lucide-react";

export function SessionModal({
  open,
  language,
  copy,
  devices,
  onClose,
  onRevokeDevice,
  onSignOutEverywhere,
}) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const safeDevices = Array.isArray(devices) ? devices : [];
  const otherDevicesCount = safeDevices.filter((d) => !d.isCurrent).length;

  const renderDeviceIcon = (type, isCurrent) => {
    const className = isCurrent ? "text-primary shrink-0" : "text-on-surface-variant shrink-0";
    if (type === "laptop") return <Laptop size={26} className={className} aria-hidden="true" />;
    if (type === "tablet") return <Tablet size={26} className={className} aria-hidden="true" />;
    return <Smartphone size={26} className={className} aria-hidden="true" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="session-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-surface-container-low flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary-fixed/50 text-primary flex items-center justify-center shrink-0">
              <Laptop2 size={20} aria-hidden="true" />
            </div>
            <div>
              <h4
                id="session-modal-title"
                className="font-display text-lg font-bold text-on-surface"
              >
                {copy.sessionModal.title}
              </h4>
              <p className="text-xs font-medium text-on-surface-variant">
                {copy.sessionModal.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.sessionModal.close}
            className="text-on-surface-variant hover:text-on-surface p-2 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-3 max-h-[60vh] overflow-y-auto">
          {safeDevices.map((device) => (
            <div
              key={device.id}
              className={`p-3 rounded-lg flex items-center justify-between gap-3 ${
                device.isCurrent ? "bg-surface-container" : "bg-surface-container-low"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                {renderDeviceIcon(device.type, device.isCurrent)}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-on-surface truncate">
                      {language === "bn" ? device.nameBn : device.name}
                    </p>
                    {device.isCurrent && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary text-on-primary whitespace-nowrap shrink-0">
                        {copy.sessionModal.thisDevice}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-mono tabular-nums text-on-surface-variant mt-0.5">
                    {language === "bn" ? device.metaBn : device.meta}
                  </p>
                </div>
              </div>

              {device.isCurrent ? (
                <span
                  className="w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-primary-fixed/50 shrink-0 mr-1"
                  aria-label="Active session"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => onRevokeDevice(device.id)}
                  className="text-error text-xs font-semibold hover:underline px-2 py-1.5 rounded-md hover:bg-error-container/40 transition-colors whitespace-nowrap shrink-0"
                >
                  {copy.sessionModal.revoke}
                </button>
              )}
            </div>
          ))}

          {otherDevicesCount === 0 && (
            <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-lg p-3">
              {copy.sessionModal.emptyDevices}
            </p>
          )}

          <div className="p-3 rounded-lg bg-secondary-fixed/25 text-on-secondary-fixed-variant flex items-start gap-2.5">
            <Info size={18} className="text-secondary shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs leading-relaxed">{copy.sessionModal.warningNote}</p>
          </div>
        </div>

        <div className="p-4 bg-surface-container-low flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-semibold bg-surface-container hover:bg-surface-container-high text-on-surface transition-colors"
          >
            {copy.sessionModal.close}
          </button>
          <button
            type="button"
            onClick={onSignOutEverywhere}
            className="px-4 py-2 rounded-lg text-sm font-semibold bg-error text-on-error hover:bg-error-container transition-colors shadow-sm inline-flex items-center gap-1.5"
          >
            <LogOut size={16} aria-hidden="true" />
            <span>{copy.signOutEverywhere}</span>
          </button>
        </div>
      </div>
    </div>
  );
}