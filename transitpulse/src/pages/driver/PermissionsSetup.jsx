import { useState } from 'react';
import './PermissionsSetup.css';

export default function PermissionsSetup() {
  const [backgroundGranted, setBackgroundGranted] = useState(false);

  return (
    <div className="driver-permissions-page bg-light-background text-light-on-background font-body antialiased">
      <main
        className="driver-permissions-main w-full max-w-[390px] min-h-[884px] mx-auto bg-light-surface flex flex-col justify-between px-page-margin pt-6 pb-8 gap-gutter-lg"
        data-stitch-vh="min-h-[884px]===min-h-screen"
      >
        <div className="flex flex-col gap-gutter-lg">
          <header className="flex flex-col gap-1.5">
            <span
              className="font-label text-label-sm text-light-primary"
              data-design-text-token="label-sm"
            >
              STEP 1 OF 1 • REQUIRED SETUP
            </span>
            <h1
              className="font-headline text-headline-lg text-light-on-surface"
              data-design-text-token="headline-lg"
            >
              Permissions &amp; Tracking Setup
            </h1>
            <p
              className="font-body text-body-md text-light-on-surface-variant"
              data-design-text-token="body-md"
            >
              Location tracking operates automatically during assigned trips—including when the app is minimized or the screen is locked.
            </p>
          </header>

          {/* Permission Cards */}
          <section aria-label="Required permissions" className="flex flex-col gap-gutter-sm">
            {/* Location */}
            <div className="p-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-md bg-light-active-container text-light-active flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    location_on
                  </span>
                </span>
                <div className="flex flex-col">
                  <span
                    className="font-title text-title-md text-light-on-surface"
                    data-design-text-token="title-md"
                  >
                    Precise Location
                  </span>
                  <span
                    className="font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    Captures live bus coordinates
                  </span>
                </div>
              </div>
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-active-container text-light-on-active-container font-label text-label-sm shrink-0"
                data-design-text-token="label-sm"
              >
                <span
                  className="material-symbols-outlined text-[13px] text-light-active"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                Granted
              </span>
            </div>

            {/* Background Location */}
            <div className="p-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <span
                  className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0 ${
                    backgroundGranted
                      ? 'bg-light-active-container text-light-active'
                      : 'bg-light-delayed-container text-light-delayed'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    my_location
                  </span>
                </span>
                <div className="flex flex-col">
                  <span
                    className="font-title text-title-md text-light-on-surface"
                    data-design-text-token="title-md"
                  >
                    Background Location
                  </span>
                  <span
                    className="font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    Set to &quot;Allow all the time&quot;
                  </span>
                </div>
              </div>
              {backgroundGranted ? (
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-active-container text-light-on-active-container font-label text-label-sm shrink-0"
                  data-design-text-token="label-sm"
                >
                  <span
                    className="material-symbols-outlined text-[13px] text-light-active"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  Granted
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setBackgroundGranted(true)}
                  className="min-h-[40px] px-3.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-sm shrink-0"
                  data-design-text-token="label-sm"
                >
                  Enable
                </button>
              )}
            </div>

            {/* Notifications */}
            <div className="p-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-md bg-light-active-container text-light-active flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    notifications_active
                  </span>
                </span>
                <div className="flex flex-col">
                  <span
                    className="font-title text-title-md text-light-on-surface"
                    data-design-text-token="title-md"
                  >
                    Notifications
                  </span>
                  <span
                    className="font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    Shows active trip foreground alert
                  </span>
                </div>
              </div>
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-active-container text-light-on-active-container font-label text-label-sm shrink-0"
                data-design-text-token="label-sm"
              >
                <span
                  className="material-symbols-outlined text-[13px] text-light-active"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                Allowed
              </span>
            </div>

            {/* GPS Hardware Availability */}
            <div className="p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-[22px] text-light-active"
                  aria-hidden="true"
                >
                  satellite_alt
                </span>
                <div className="flex flex-col">
                  <span
                    className="font-title text-title-md text-light-on-surface"
                    data-design-text-token="title-md"
                  >
                    GPS &amp; Background Service
                  </span>
                  <span
                    className="font-body text-body-md text-light-on-surface-variant"
                    data-design-text-token="body-md"
                  >
                    High-accuracy GPS ready
                  </span>
                </div>
              </div>
              <span
                className="font-label text-label-sm text-light-active"
                data-design-text-token="label-sm"
              >
                Ready
              </span>
            </div>
          </section>
        </div>

        <button
          type="button"
          className="w-full min-h-[52px] px-5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm"
          data-design-text-token="label-lg"
        >
          Continue to Dashboard
        </button>
      </main>
    </div>
  );
}
