import './RouteProgress.css';

export default function RouteProgress() {
  return (
    <div className="driver-route-progress-page bg-light-background text-light-on-background font-body antialiased">
      <div
        className="driver-route-progress-main w-full max-w-[390px] min-h-[884px] mx-auto bg-light-surface flex flex-col justify-between"
        data-stitch-vh="min-h-[884px]===min-h-screen"
      >
        <div className="flex flex-col gap-4 px-4 pt-4 pb-6">
          {/* Header with Completion % & ETA */}
          <header className="p-4 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-between gap-3">
            <div className="flex flex-col">
              <span
                className="font-label text-label-sm opacity-90"
                data-design-text-token="label-sm"
              >
                BUS 101 • R-101
              </span>
              <h1 className="font-title text-title-lg" data-design-text-token="title-lg">
                42% Complete
              </h1>
              <span
                className="font-label text-label-sm opacity-90 tabular-nums"
                data-design-text-token="label-sm"
              >
                4.9 km left • Dest. ETA 11:04 AM
              </span>
            </div>
            <div className="w-14 h-14 rounded-full border-4 border-light-on-primary/30 border-t-light-on-primary flex items-center justify-center shrink-0 tabular-nums">
              <span className="font-label text-label-lg" data-design-text-token="label-lg">
                5/12
              </span>
            </div>
          </header>

          {/* Rapido-Style Route Map */}
          <section
            aria-label="Route map with current position"
            className="h-32 rounded-lg overflow-hidden border border-light-outline-variant"
          >
            <svg
              viewBox="0 0 358 128"
              className="w-full h-full object-cover"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="358" height="128" fill="#F4F6F9" />
              <rect x="14" y="10" width="88" height="44" rx="4" fill="#EAEEF3" />
              <rect x="122" y="10" width="110" height="44" rx="4" fill="#DCFCE7" />
              <rect x="254" y="10" width="90" height="44" rx="4" fill="#EAEEF3" />
              <rect x="14" y="74" width="88" height="44" rx="4" fill="#EAEEF3" />
              <rect x="122" y="74" width="110" height="44" rx="4" fill="#EAEEF3" />
              <rect x="254" y="74" width="90" height="44" rx="4" fill="#EAEEF3" />
              <path d="M0 64 H358 M112 0 V128 M244 0 V128" stroke="#CBD5E1" strokeWidth="11" />
              <path d="M0 64 H358 M112 0 V128 M244 0 V128" stroke="#FFFFFF" strokeWidth="8.5" />
              <path
                d="M 24 96 Q 84 64, 112 64 L 244 64 Q 290 64, 334 32"
                fill="none"
                stroke="#0F2D6B"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 24 96 Q 84 64, 112 64 L 244 64 Q 290 64, 334 32"
                fill="none"
                stroke="#1D4ED8"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="180" cy="64" r="12" fill="#15803D" opacity="0.2" />
              <circle cx="180" cy="64" r="7" fill="#15803D" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="268" cy="56" r="5" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="3" />
            </svg>
          </section>

          {/* Connected Vertical Route Timeline */}
          <section aria-label="Trip stop timeline" className="flex flex-col">
            {/* Completed (Green) */}
            <div className="flex items-stretch gap-3">
              <div className="flex flex-col items-center w-7 shrink-0">
                <span className="w-6 h-6 rounded-full bg-light-active text-light-on-active flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    check
                  </span>
                </span>
                <span className="w-0.5 flex-1 min-h-[24px] bg-light-active" />
              </div>
              <div className="flex-1 flex items-center justify-between pb-4 pt-0.5">
                <span
                  className="font-body text-body-md text-light-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  Swargate Bus Stand
                </span>
                <span
                  className="font-label text-label-sm text-light-active tabular-nums"
                  data-design-text-token="label-sm"
                >
                  10:30 AM
                </span>
              </div>
            </div>

            <div className="flex items-stretch gap-3">
              <div className="flex flex-col items-center w-7 shrink-0">
                <span className="w-6 h-6 rounded-full bg-light-active text-light-on-active flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    check
                  </span>
                </span>
                <span className="w-0.5 flex-1 min-h-[24px] bg-action-blue" />
              </div>
              <div className="flex-1 flex items-center justify-between pb-4 pt-0.5">
                <span
                  className="font-body text-body-md text-light-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  Tilak Road Junction
                </span>
                <span
                  className="font-label text-label-sm text-light-active tabular-nums"
                  data-design-text-token="label-sm"
                >
                  10:39 AM
                </span>
              </div>
            </div>

            {/* Current Stop (Blue) */}
            <div className="flex items-stretch gap-3">
              <div className="flex flex-col items-center w-7 shrink-0">
                <span className="w-7 h-7 rounded-full bg-action-blue text-light-on-primary flex items-center justify-center shadow-sm shrink-0">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    directions_bus
                  </span>
                </span>
                <span className="w-0.5 flex-1 min-h-[24px] bg-light-outline-variant" />
              </div>
              <div className="flex-1 mb-4 p-3 rounded-md bg-light-primary-container flex items-center justify-between">
                <span
                  className="font-title text-title-md text-light-on-primary-container"
                  data-design-text-token="title-md"
                >
                  Alka Talkies Chowk
                </span>
                <span
                  className="font-label text-label-sm text-light-on-primary-container"
                  data-design-text-token="label-sm"
                >
                  Current
                </span>
              </div>
            </div>

            {/* Upcoming (Grey) */}
            <div className="flex items-stretch gap-3">
              <div className="flex flex-col items-center w-7 shrink-0">
                <span className="w-5 h-5 mt-0.5 rounded-full bg-light-surface border-2 border-action-blue shrink-0" />
                <span className="w-0.5 flex-1 min-h-[24px] bg-light-outline-variant" />
              </div>
              <div className="flex-1 flex items-center justify-between pb-4 pt-0.5">
                <span
                  className="font-title text-title-md text-light-on-surface"
                  data-design-text-token="title-md"
                >
                  Next: Deccan Gymkhana
                </span>
                <span
                  className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                  data-design-text-token="label-sm"
                >
                  10:52 AM
                </span>
              </div>
            </div>

            <div className="flex items-stretch gap-3">
              <div className="flex flex-col items-center w-7 shrink-0">
                <span className="w-5 h-5 mt-0.5 rounded-full bg-light-surface border-2 border-light-outline shrink-0" />
              </div>
              <div className="flex-1 flex items-center justify-between pt-0.5">
                <span
                  className="font-body text-body-md text-light-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  Shivajinagar Station
                </span>
                <span
                  className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                  data-design-text-token="label-sm"
                >
                  11:04 AM
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Bottom Navigation */}
        <nav
          aria-label="Driver navigation"
          className="sticky bottom-0 z-20 bg-light-surface-container-lowest border-t border-light-outline-variant px-2 py-1.5 grid grid-cols-4 items-center"
        >
          <a
            href="#dashboard"
            className="flex flex-col items-center justify-center min-h-[48px] gap-0.5 text-light-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              dashboard
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Dashboard
            </span>
          </a>
          <a
            href="#route"
            aria-current="page"
            className="flex flex-col items-center justify-center min-h-[48px] gap-0.5 text-action-blue"
          >
            <span className="inline-flex items-center justify-center px-3 py-0.5 rounded-full bg-light-primary-container">
              <span
                className="material-symbols-outlined text-[22px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                alt_route
              </span>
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
