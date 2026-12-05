import './ActiveTripDashboard.css';

export default function ActiveTripDashboard() {
  return (
    <div className="driver-active-trip-page bg-light-background text-light-on-background font-body antialiased">
      <div
        className="driver-active-trip-main w-full max-w-[390px] min-h-[884px] mx-auto bg-light-surface flex flex-col justify-between"
        data-stitch-vh="min-h-[884px]===min-h-screen"
      >
        <div className="flex flex-col gap-4 px-4 pt-4 pb-4">
          {/* Prominent Trip Active Header */}
          <header className="flex items-center justify-between gap-2 min-h-[40px]">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-light-active text-light-on-active shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-light-on-active" aria-hidden="true" />
              <span className="font-label text-label-lg" data-design-text-token="label-lg">
                TRIP ACTIVE
              </span>
            </div>
            <div className="flex items-center gap-2 tabular-nums">
              <span
                className="inline-flex items-center shrink-0 px-2.5 py-1 rounded-sm bg-route-1 text-light-on-primary font-label text-label-sm"
                data-design-text-token="label-sm"
              >
                R1 • NMC-104
              </span>
              <span
                className="font-title text-title-md text-light-on-surface"
                data-design-text-token="title-md"
              >
                00:18:42
              </span>
            </div>
          </header>

          {/* Glanceable Next Stop Banner */}
          <section
            aria-label="Next stop"
            className="p-4 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-between gap-3 shadow-sm"
          >
            <div className="flex flex-col min-w-0">
              <span
                className="font-label text-label-sm opacity-90"
                data-design-text-token="label-sm"
              >
                NEXT STOP • STOP 13 OF 17
              </span>
              <h1
                className="font-headline text-headline-lg truncate"
                data-design-text-token="headline-lg"
              >
                Kasturchand Park
              </h1>
              <span
                className="font-label text-label-sm opacity-90 tabular-nums truncate"
                data-design-text-token="label-sm"
              >
                Koradi Naka → Morris College T-Pt
              </span>
            </div>
            <div className="flex flex-col items-end shrink-0 tabular-nums">
              <span
                className="font-eta text-eta-lg leading-none"
                data-design-text-token="eta-lg"
              >
                450
              </span>
              <span
                className="font-label text-label-sm opacity-90"
                data-design-text-token="label-sm"
              >
                meters
              </span>
            </div>
          </section>

          {/* Nagpur Active Trip Map */}
          <section
            aria-label="Active trip map"
            className="relative h-44 rounded-lg overflow-hidden border border-light-outline-variant"
          >
            <svg
              viewBox="0 0 358 176"
              className="w-full h-full object-cover"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="358" height="176" fill="#F4F6F9" />
              <rect x="14" y="14" width="88" height="62" rx="4" fill="#EAEEF3" />
              <rect x="122" y="14" width="110" height="62" rx="4" fill="#DCFCE7" />
              <rect x="254" y="14" width="90" height="62" rx="4" fill="#EAEEF3" />
              <rect x="14" y="100" width="88" height="62" rx="4" fill="#EAEEF3" />
              <rect x="122" y="100" width="110" height="62" rx="4" fill="#EAEEF3" />
              <rect x="254" y="100" width="90" height="62" rx="4" fill="#EAEEF3" />
              <path
                d="M0 44 H358 M64 0 V176 M178 0 V176 M298 0 V176"
                stroke="#FFFFFF"
                strokeWidth="4"
              />
              <path d="M0 88 H358 M112 0 V176 M244 0 V176" stroke="#CBD5E1" strokeWidth="12" />
              <path d="M0 88 H358 M112 0 V176 M244 0 V176" stroke="#FFFFFF" strokeWidth="9.5" />
              <circle cx="112" cy="88" r="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
              <text
                x="134"
                y="50"
                fill="#15803D"
                fontFamily="Inter, sans-serif"
                fontSize="8.5"
                fontWeight="600"
              >
                Kasturchand Park
              </text>
              <text
                x="142"
                y="91"
                fill="#64748B"
                fontFamily="Inter, sans-serif"
                fontSize="8.5"
                fontWeight="600"
              >
                Kamptee Rd
              </text>
              <path
                d="M 24 132 Q 84 88, 112 88 L 244 88 Q 290 88, 334 44"
                fill="none"
                stroke="#0F2D6B"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 24 132 Q 84 88, 112 88 L 244 88 Q 290 88, 334 44"
                fill="none"
                stroke="#2563EB"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="180" cy="88" r="14" fill="#15803D" opacity="0.2" />
              <circle cx="180" cy="88" r="7.5" fill="#15803D" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="268" cy="76" r="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3" />
            </svg>
            <div className="absolute right-3 bottom-3 px-2.5 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant shadow-sm tabular-nums">
              <span
                className="font-label text-label-sm text-light-on-surface"
                data-design-text-token="label-sm"
              >
                Synced 10:48 AM
              </span>
            </div>
          </section>

          {/* Trip Progress Bar */}
          <div
            className="w-full h-2.5 rounded-full bg-light-surface-container-high overflow-hidden"
            role="progressbar"
            aria-valuenow={76}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="h-full w-3/4 rounded-full bg-route-1" />
          </div>

          {/* Minimal 3-Pill Auto-Telemetry Strip */}
          <section aria-label="Auto telemetry" className="grid grid-cols-3 gap-2">
            <a
              href="../driver-gps-status/GpsTrackingStatus.html"
              className="px-2 py-2.5 rounded-md bg-light-active-container text-light-on-active-container flex items-center justify-center gap-1"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                gps_fixed
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                GPS: Good
              </span>
            </a>
            <a
              href="../driver-offline-gps/OfflineGpsTracking.html"
              className="px-2 py-2.5 rounded-md bg-light-active-container text-light-on-active-container flex items-center justify-center gap-1"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                wifi
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                Online
              </span>
            </a>
            <a
              href="../driver-sync-status/SyncStatus.html"
              className="px-2 py-2.5 rounded-md bg-light-surface-container text-light-on-surface flex items-center justify-center gap-1 tabular-nums"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                cloud_done
              </span>
              <span className="font-label text-label-sm" data-design-text-token="label-sm">
                0 Pending
              </span>
            </a>
          </section>

          {/* Prominent Red END TRIP Button */}
          <a
            href="../driver-end-confirm/EndTripConfirm.html"
            className="w-full min-h-[56px] px-5 rounded-md bg-light-error text-light-on-error shadow-md flex items-center justify-center gap-2"
          >
            <span
              className="material-symbols-outlined text-[22px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              stop_circle
            </span>
            <span className="font-title text-title-md" data-design-text-token="title-md">
              END TRIP (When Stopped)
            </span>
          </a>
        </div>

        {/* Bottom Navigation */}
        <nav
          aria-label="Driver navigation"
          className="sticky bottom-0 z-20 bg-light-surface-container-lowest border-t border-light-outline-variant px-2 py-1.5 grid grid-cols-4 items-center"
        >
          <a
            href="../driver-active-trip/ActiveTripDashboard.html"
            aria-current="page"
            className="flex flex-col items-center justify-center min-h-[48px] gap-0.5 text-action-blue"
          >
            <span className="inline-flex items-center justify-center px-3 py-0.5 rounded-full bg-light-primary-container">
              <span
                className="material-symbols-outlined text-[22px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                dashboard
              </span>
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Dashboard
            </span>
          </a>
          <a
            href="../driver-trip-progress/RouteTripProgress.html"
            className="flex flex-col items-center justify-center min-h-[48px] gap-0.5 text-light-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              alt_route
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Route
            </span>
          </a>
          <a
            href="../driver-sync-status/SyncStatus.html"
            className="flex flex-col items-center justify-center min-h-[48px] gap-0.5 text-light-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              sync
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Sync Status
            </span>
          </a>
          <a
            href="../driver-profile/DriverProfile.html"
            className="flex flex-col items-center justify-center min-h-[48px] gap-0.5 text-light-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              person
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Profile
            </span>
          </a>
        </nav>
      </div>
    </div>
  );
}
