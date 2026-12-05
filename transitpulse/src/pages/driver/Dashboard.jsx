import { useState } from 'react';
import './Dashboard.css';
import transitPulseLogo from '../../assets/transitpulse-logo.png';

export default function Dashboard() {
  const [showEmpty, setShowEmpty] = useState(false);

  return (
    <div className="driver-dashboard-page bg-light-background text-light-on-background font-body antialiased">
      <div
        className="driver-dashboard-main w-full max-w-[390px] min-h-[884px] mx-auto bg-light-surface flex flex-col justify-between"
        data-stitch-vh="min-h-[884px]===min-h-screen"
      >
        <div className="flex flex-col gap-4 px-4 pt-4 pb-6">
          {/* Driver Identity Header */}
          <header className="flex items-center justify-between gap-2 min-h-[48px]">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={transitPulseLogo}
                alt="TransitPulse logo"
                className="w-10 h-8 object-contain rounded-sm shrink-0"
              />
              <div className="flex flex-col min-w-0">
                <span
                  className="font-label text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                >
                  PMPML • DRV-4082
                </span>
                <h1
                  className="font-title text-title-lg text-light-on-surface truncate"
                  data-design-text-token="title-lg"
                >
                  Ramesh Kulkarni
                </h1>
              </div>
            </div>
            <span
              id="trip-badge"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm shrink-0"
              data-design-text-token="label-sm"
            >
              <span className="w-2 h-2 rounded-full bg-light-outline" aria-hidden="true" />
              Not Started
            </span>
          </header>

          {!showEmpty ? (
            <>
              {/* Assigned Bus & Route Card */}
              <section
                id="assigned-card"
                aria-label="Assigned trip"
                className="p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex items-center shrink-0 px-2.5 py-1 rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg tabular-nums"
                      data-design-text-token="label-lg"
                    >
                      Bus 101
                    </span>
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant"
                      data-design-text-token="label-sm"
                    >
                      Route R-101
                    </span>
                  </div>
                  <span
                    className="font-mono text-mono-sm text-light-on-surface-variant"
                    data-design-text-token="mono-sm"
                  >
                    MH-12-PQ-4582
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <h2
                    className="font-headline text-headline-lg text-light-on-surface"
                    data-design-text-token="headline-lg"
                  >
                    Swargate → Shivajinagar
                  </h2>
                  <p
                    className="font-body text-body-md text-light-on-surface-variant tabular-nums"
                    data-design-text-token="body-md"
                  >
                    Departs 10:30 AM • 12 stops • 8.4 km
                  </p>
                </div>

                <button
                  type="button"
                  className="w-full min-h-[48px] px-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-action-blue font-label text-label-lg flex items-center justify-center gap-2"
                  data-design-text-token="label-lg"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    alt_route
                  </span>
                  View Assigned Route
                </button>
              </section>

              {/* Prominent Green START TRIP CTA */}
              <button
                type="button"
                id="start-trip-btn"
                className="w-full min-h-[64px] px-5 rounded-md bg-light-active text-light-on-active shadow-md flex items-center justify-center gap-2.5"
              >
                <span
                  className="material-symbols-outlined text-[26px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  play_circle
                </span>
                <span className="font-title text-title-lg" data-design-text-token="title-lg">
                  START TRIP
                </span>
              </button>
            </>
          ) : (
            /* No Assigned Trip Empty State (Toggled) */
            <section
              id="no-trip-card"
              aria-label="No assigned trip"
              className="p-6 rounded-lg bg-light-surface-container-low border border-dashed border-light-outline-variant flex flex-col items-center text-center gap-2"
            >
              <span
                className="material-symbols-outlined text-[32px] text-light-outline"
                aria-hidden="true"
              >
                directions_bus_filled
              </span>
              <h2
                className="font-title text-title-md text-light-on-surface"
                data-design-text-token="title-md"
              >
                No Assigned Trip
              </h2>
              <p
                className="font-body text-body-md text-light-on-surface-variant"
                data-design-text-token="body-md"
              >
                Contact your PMPML depot dispatcher for your next route assignment.
              </p>
            </section>
          )}

          {/* Compact 3-Column Readiness Strip */}
          <section
            aria-label="System readiness"
            className="grid grid-cols-3 gap-2 p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant"
          >
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1">
                <span
                  className="material-symbols-outlined text-[15px] text-light-active"
                  aria-hidden="true"
                >
                  gps_fixed
                </span>
                <span
                  className="font-label text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                >
                  GPS
                </span>
              </div>
              <span
                className="font-label text-label-lg text-light-active tabular-nums"
                data-design-text-token="label-lg"
              >
                Good (±4m)
              </span>
            </div>

            <div className="flex flex-col gap-0.5 border-l border-light-outline-variant pl-2.5">
              <div className="flex items-center gap-1">
                <span
                  className="material-symbols-outlined text-[15px] text-light-active"
                  aria-hidden="true"
                >
                  wifi
                </span>
                <span
                  className="font-label text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                >
                  Network
                </span>
              </div>
              <span
                className="font-label text-label-lg text-light-active"
                data-design-text-token="label-lg"
              >
                Online
              </span>
            </div>

            <div className="flex flex-col gap-0.5 border-l border-light-outline-variant pl-2.5">
              <div className="flex items-center gap-1">
                <span
                  className="material-symbols-outlined text-[15px] text-light-active"
                  aria-hidden="true"
                >
                  cloud_done
                </span>
                <span
                  className="font-label text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                >
                  Pending
                </span>
              </div>
              <span
                className="font-label text-label-lg text-light-on-surface tabular-nums"
                data-design-text-token="label-lg"
              >
                0 pts
              </span>
            </div>
          </section>

          {/* Safety Note & Empty-State Preview Toggle */}
          <div className="flex flex-col items-center gap-2">
            <p
              className="text-center font-label text-label-sm text-light-on-surface-variant"
              data-design-text-token="label-sm"
            >
              Start trip only when vehicle is safely stopped
            </p>
            <button
              type="button"
              id="toggle-empty"
              onClick={() => setShowEmpty((prev) => !prev)}
              className="min-h-[36px] px-3 rounded-full bg-light-surface-container text-action-blue font-label text-label-sm"
              data-design-text-token="label-sm"
            >
              {showEmpty ? 'Show assigned trip' : 'Preview no-assignment state'}
            </button>
          </div>
        </div>

        {/* Bottom Navigation */}
        <nav
          aria-label="Driver navigation"
          className="sticky bottom-0 z-20 bg-light-surface-container-lowest border-t border-light-outline-variant px-2 py-1.5 grid grid-cols-4 items-center"
        >
          <a
            href="#dashboard"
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
            href="#route"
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
            href="#sync"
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
            href="#profile"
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
