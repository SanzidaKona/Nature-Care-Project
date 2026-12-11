"use client";
import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Download,
  FileText,
  Lock,
  Mic,
  MicOff,
  MonitorUp,
  PhoneOff,
  RotateCcw,
  SwitchCamera,
  Timer,
  Truck,
  Video,
  VideoOff,
  Wifi,
} from 'lucide-react';
import { BRAND_IMAGES } from '../../data/find/doctors.js';

export default function TelehealthRoom({ activeDoctor, sessionCode }) {
  const [micActive, setMicActive] = useState(true);
  const [camActive, setCamActive] = useState(true);
  const [viewsSwapped, setViewsSwapped] = useState(false);
  const [screenShareActive, setScreenShareActive] = useState(false);
  const [callEnded, setCallEnded] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(522);
  const [capturedSnapshot, setCapturedSnapshot] = useState(null);
  const [medOrderOpen, setMedOrderOpen] = useState(false);
  const [medOrderAddress, setMedOrderAddress] = useState(
    'Trishal Bazar Union Parishad, Mymensingh'
  );
  const [medOrderSuccess, setMedOrderSuccess] = useState(false);
  const [rxDownloaded, setRxDownloaded] = useState(false);

  useEffect(() => {
    if (callEnded) return;
    const timer = window.setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [callEnded]);

  const formatTimer = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, '0');
    const secs = (totalSeconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const handleCaptureStill = () => {
    const timestamp = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setCapturedSnapshot(`Mastitis Quarter Snapshot saved at ${timestamp}`);
    window.setTimeout(() => setCapturedSnapshot(null), 4000);
  };

  const handleDownloadRx = () => {
    const content = [
      'NATURECARE DIGITAL VETERINARY E-PRESCRIPTION',
      '============================================',
      `Session ID: ${sessionCode}`,
      `Consulting Vet: ${activeDoctor.name} (${activeDoctor.degree})`,
      `DLS Reg No: ${activeDoctor.dlsRegNo}`,
      `Hospital: ${activeDoctor.hospital}`,
      '',
      'PATIENT RECORD',
      '--------------',
      'Animal: Holstein Friesian Cow (#304)',
      'Weight / Age: ~380 kg | 3.5 Years',
      'Body Temp: 103.8 F (Fever) - Acute Mastitis Triage',
      '',
      'PRESCRIBED MEDICATIONS',
      '----------------------',
      '1. Cefquinome 2.5% Inj (Intramuscular)',
      '   Dose: 10ml once daily for 3 consecutive days after milking.',
      '2. Meloxicam Bolus (Anti-inflammatory)',
      '   Dose: 2 tablets twice daily with molasses feed.',
      '',
      'Issued via NatureCare Bangladesh Telehealth Network',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `NatureCare-Rx-${sessionCode}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setRxDownloaded(true);
    window.setTimeout(() => setRxDownloaded(false), 3500);
  };

  const mainImage = viewsSwapped
    ? BRAND_IMAGES.telehealthFarmerPip
    : activeDoctor.avatarUrl || BRAND_IMAGES.telehealthDoctorFeed;
  const pipImage = viewsSwapped
    ? BRAND_IMAGES.telehealthDoctorFeed
    : BRAND_IMAGES.telehealthFarmerPip;

  return (
    <section
      id="telehealth-room"
      className="w-full bg-inverse-surface text-inverse-on-surface py-12 px-4 sm:px-8 mt-8"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container text-on-primary text-xs font-semibold mb-2">
              <Lock className="w-3.5 h-3.5" />
              <span>Encrypted Jitsi Meet Telehealth Suite</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Interactive Telehealth Room Preview
            </h2>
            <p className="text-sm sm:text-base text-inverse-on-surface/80 max-w-2xl mt-1">
              Ultra-low latency browser consultation optimized for 2G/3G mobile networks in rural Upazilas, with live exam annotation and instant digital e-prescription.
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-inverse-on-surface/90 bg-white/5 px-3 py-1.5 rounded-lg">
            <span>Session ID: {sessionCode}</span>
          </div>
        </div>

        <div className="w-full bg-on-background rounded-2xl overflow-hidden shadow-2xl border border-white/10">
          <div className="px-4 sm:px-6 py-3 bg-inverse-surface flex items-center justify-between flex-wrap gap-2 text-xs">
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-error" />
                <span className="w-2.5 h-2.5 rounded-full bg-secondary-container" />
                <span className="w-2.5 h-2.5 rounded-full bg-tertiary-fixed" />
              </div>
              <span className="ml-1 font-bold text-inverse-on-surface">
                Consultation Room: Dairy Cattle Udder Triage ({activeDoctor.name})
              </span>
              <span className="px-2 py-0.5 rounded bg-primary text-on-primary text-[10px] uppercase font-bold tracking-wider">
                {callEnded ? 'Session Paused' : 'HD 720p Active'}
              </span>
            </div>
            <div className="flex items-center gap-4 text-inverse-on-surface/85 font-mono tabular-nums">
              <span className="flex items-center gap-1.5">
                <Wifi className="w-3.5 h-3.5 text-tertiary-fixed" />
                <span>38ms (4G)</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Timer className="w-3.5 h-3.5 text-secondary-container" />
                <span>Call: {formatTimer(secondsElapsed)}</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 min-h-[460px]">
            <div className="lg:col-span-3 p-4 flex flex-col justify-between relative bg-black/50">
              {callEnded ? (
                <div className="w-full h-[380px] rounded-xl bg-inverse-surface/60 flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-error/20 text-error flex items-center justify-center">
                    <PhoneOff className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Consultation Ended</h3>
                    <p className="text-xs text-inverse-on-surface/75 max-w-md mt-1">
                      Your e-prescription for Holstein Friesian Cow (#304) remains available on the right panel. You can rejoin the encrypted room anytime.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCallEnded(false)}
                    className="px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold flex items-center gap-1.5 hover:bg-primary-container transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Rejoin Video Room</span>
                  </button>
                </div>
              ) : (
                <div className="relative w-full h-[380px] rounded-xl overflow-hidden bg-slate-900">
                  {camActive ? (
                    <img
                      src={mainImage}
                      alt={
                        viewsSwapped
                          ? 'Farmer Rafiq live smartphone feed inside dairy barn'
                          : `${activeDoctor.name} live veterinary video stream`
                      }
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-white/80 gap-2">
                      <VideoOff className="w-10 h-10 text-secondary-container" />
                      <span className="text-sm font-semibold">
                        Camera Paused (Audio-Only Low Bandwidth Mode)
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none" />

                  {screenShareActive && (
                    <div className="absolute inset-4 z-10 rounded-xl bg-surface-container-lowest/95 text-on-surface p-4 shadow-2xl flex flex-col justify-between border border-primary/30">
                      <div className="flex items-center justify-between border-b border-outline-variant/30 pb-2">
                        <div className="flex items-center gap-2">
                          <MonitorUp className="w-4 h-4 text-primary" />
                          <span className="text-xs font-bold">
                            Shared Lab Report: California Mastitis Test (CMT)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setScreenShareActive(false)}
                          className="text-xs text-error font-semibold hover:underline cursor-pointer"
                        >
                          Stop Sharing
                        </button>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs my-auto py-3">
                        <div className="p-3 rounded-lg bg-surface-container-low">
                          <p className="text-on-surface-variant">Front Left</p>
                          <p className="font-bold text-primary mt-1">Negative (Normal)</p>
                        </div>
                        <div className="p-3 rounded-lg bg-surface-container-low">
                          <p className="text-on-surface-variant">Front Right</p>
                          <p className="font-bold text-primary mt-1">Negative (Normal)</p>
                        </div>
                        <div className="p-3 rounded-lg bg-surface-container-low">
                          <p className="text-on-surface-variant">Rear Left</p>
                          <p className="font-bold text-primary mt-1">Trace (+)</p>
                        </div>
                        <div className="p-3 rounded-lg bg-error-container">
                          <p className="text-on-error-container">Rear Right</p>
                          <p className="font-bold text-error mt-1">Strong Positive (+++)</p>
                        </div>
                      </div>
                      <p className="text-[11px] text-on-surface-variant">
                        Somatic Cell Count elevated in Rear Right quarter. Cefquinome 2.5% recommended.
                      </p>
                    </div>
                  )}

                  <div className="absolute top-4 right-4 w-36 sm:w-44 h-24 sm:h-28 rounded-lg overflow-hidden border-2 border-primary-fixed shadow-lg bg-slate-800 z-20">
                    <img
                      src={pipImage}
                      alt="Picture in picture feed"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-1 left-1.5 px-1.5 py-0.5 rounded bg-black/75 text-[10px] text-white font-medium">
                      {viewsSwapped ? activeDoctor.name : 'Farmer Rafiq (You)'}
                    </div>
                  </div>

                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/65 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-xs font-medium z-10">
                    <span>
                      {viewsSwapped
                        ? 'Barn Rear Camera (Live)'
                        : `${activeDoctor.name}, DVM (Live)`}
                    </span>
                  </div>

                  <div className="absolute top-1/3 left-6 sm:left-1/4 px-3 py-1.5 rounded-lg bg-secondary/90 backdrop-blur-sm text-on-secondary text-[11px] font-bold flex items-center gap-1.5 shadow-md">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Examining: Mastitis Swelling (Quarter Right)</span>
                  </div>

                  {capturedSnapshot && (
                    <div className="absolute bottom-14 left-4 px-3 py-1.5 rounded-lg bg-primary text-on-primary text-xs font-semibold flex items-center gap-1.5 shadow-lg z-20">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{capturedSnapshot}</span>
                    </div>
                  )}

                  <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/65 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-xs">
                    {micActive ? (
                      <>
                        <Mic className="w-3.5 h-3.5 text-primary-fixed" />
                        <span className="text-[11px] text-white/90">
                          {activeDoctor.name} speaking...
                        </span>
                      </>
                    ) : (
                      <>
                        <MicOff className="w-3.5 h-3.5 text-error-container" />
                        <span className="text-[11px] text-error-container">
                          Your microphone is muted
                        </span>
                      </>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-4 py-2.5 px-5 rounded-2xl bg-inverse-surface/95 backdrop-blur-md mx-auto flex items-center gap-3 flex-wrap justify-center shadow-xl">
                <button
                  type="button"
                  onClick={() => setMicActive((prev) => !prev)}
                  title={micActive ? 'Mute Microphone' : 'Unmute Microphone'}
                  className={`p-3 rounded-full transition-colors cursor-pointer ${
                    micActive
                      ? 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                      : 'bg-error text-on-error'
                  }`}
                >
                  {micActive ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setCamActive((prev) => !prev)}
                  title={camActive ? 'Turn Off Camera' : 'Turn On Camera'}
                  className={`p-3 rounded-full transition-colors cursor-pointer ${
                    camActive
                      ? 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                      : 'bg-error text-on-error'
                  }`}
                >
                  {camActive ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setViewsSwapped((prev) => !prev)}
                  title="Swap Doctor / Barn Camera View"
                  className="p-3 rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                >
                  <SwitchCamera className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setScreenShareActive((prev) => !prev)}
                  title="Toggle CMT Lab Report Share"
                  className={`p-3 rounded-full transition-colors cursor-pointer ${
                    screenShareActive
                      ? 'bg-primary-fixed text-primary'
                      : 'bg-primary text-on-primary hover:bg-primary-container'
                  }`}
                >
                  <MonitorUp className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleCaptureStill}
                  title="Capture Clinical Still Photo"
                  className="p-3 rounded-full bg-secondary text-on-secondary hover:bg-secondary-container transition-colors cursor-pointer"
                >
                  <Camera className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setCallEnded(true)}
                  title="End Consultation"
                  className="px-5 py-2.5 rounded-full bg-error text-on-error hover:opacity-90 text-xs font-bold flex items-center gap-1.5 ml-1 shadow-lg cursor-pointer"
                >
                  <PhoneOff className="w-4 h-4" />
                  <span>Leave</span>
                </button>
              </div>
            </div>

            <div className="bg-surface-container-lowest text-on-surface p-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-outline-variant/30">
                  <div className="flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-primary" />
                    <span className="text-sm font-bold">Live Prescription</span>
                  </div>
                  <span className="text-[11px] font-semibold text-tertiary">Auto-Sync</span>
                </div>

                <div className="bg-surface-container-low p-2.5 rounded-lg space-y-1 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-on-surface-variant">Patient:</span>
                    <span className="font-bold text-right">Holstein Friesian (#304)</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-on-surface-variant">Weight / Age:</span>
                    <span className="tabular-nums">~380 kg · 3.5 Yrs</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-on-surface-variant">Body Temp:</span>
                    <span className="text-error font-bold tabular-nums">103.8°F (Fever)</span>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-xs font-semibold text-primary">
                    Doctor Instructions (Draft):
                  </p>
                  <div className="p-2.5 rounded-lg bg-surface-container text-xs space-y-1">
                    <div className="flex items-center justify-between font-semibold">
                      <span>1. Cefquinome 2.5% Inj</span>
                      <span className="text-secondary text-[11px]">IM Route</span>
                    </div>
                    <p className="text-[11px] text-on-surface-variant">
                      Dose: 10ml once daily for 3 consecutive days after milking.
                    </p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-surface-container text-xs space-y-1">
                    <div className="flex items-center justify-between font-semibold">
                      <span>2. Meloxicam Bolus</span>
                      <span className="text-secondary text-[11px]">Anti-inflammatory</span>
                    </div>
                    <p className="text-[11px] text-on-surface-variant">
                      Dose: 2 tablets twice daily with molasses feed.
                    </p>
                  </div>
                </div>

                {medOrderOpen && (
                  <div className="p-2.5 rounded-lg bg-primary-fixed/30 border border-primary/20 space-y-2 text-xs">
                    <p className="font-bold text-primary">Upazila Vet Pharmacy Dispatch</p>
                    <input
                      type="text"
                      value={medOrderAddress}
                      onChange={(e) => setMedOrderAddress(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded bg-white text-on-surface text-xs border border-outline-variant/40"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setMedOrderSuccess(true);
                          setMedOrderOpen(false);
                        }}
                        className="px-3 py-1.5 rounded bg-primary text-on-primary font-semibold cursor-pointer"
                      >
                        Confirm Order
                      </button>
                      <button
                        type="button"
                        onClick={() => setMedOrderOpen(false)}
                        className="text-on-surface-variant hover:underline cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {medOrderSuccess && (
                  <div className="p-2 rounded-lg bg-primary-fixed text-primary text-xs font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Pharmacy rider assigned for {medOrderAddress}.</span>
                  </div>
                )}
              </div>

              <div className="pt-3 space-y-2">
                <button
                  type="button"
                  onClick={handleDownloadRx}
                  className="w-full py-2 px-3 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    {rxDownloaded ? 'E-Prescription Downloaded!' : 'Download Signed E-Prescription'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMedOrderOpen((prev) => !prev);
                    setMedOrderSuccess(false);
                  }}
                  className="w-full py-2 px-3 rounded-lg bg-surface-container text-on-surface text-xs font-medium hover:bg-surface-container-high transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Truck className="w-4 h-4" />
                  <span>Order Meds to Upazila Village</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}