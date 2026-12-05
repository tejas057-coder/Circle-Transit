import './AssignedRoute.css';

const STOPS = [
  { name: '1. Swargate Bus Stand (Start)', time: '10:30 AM' },
  { name: '2. Tilak Road Junction', time: '10:38 AM' },
  { name: '3. Alka Talkies Chowk', time: '10:44 AM' },
  { name: '4. Deccan Gymkhana', time: '10:49 AM' },
  { name: '12. Shivajinagar Station (End)', time: '11:05 AM' },
];

export default function AssignedRoute() {
  return (
    <div className="driver-assigned-route-page bg-light-background text-light-on-background font-body antialiased">
      <div
        className="driver-assigned-route-main w-full max-w-[390px] min-h-[884px] mx-auto bg-light-surface flex flex-col justify-between"
        data-stitch-vh="min-h-[884px]===min-h-screen"
      >
        <div className="flex flex-col gap-4 px-4 pt-4 pb-6">
          <header className="flex items-center justify-between gap-2 min-h-[40px]">
            <h1
              className="font-headline text-headline-lg text-light-on-surface"
              data-design-text-token="headline-lg"
            >
              Assigned Route
            </h1>
            <span
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm"
              data-design-text-token="label-sm"
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                lock
              </span>
              Admin Locked
            </span>
          </header>

          {/* Vehicle & Route Summary */}
          <section
            aria-label="Vehicle and route summary"
            className="p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <span
                className="inline-flex items-center shrink-0 px-2.5 py-0.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums"
                data-design-text-token="label-sm"
              >
                Bus 101 • R-101
              </span>
              <span
                className="font-mono text-mono-sm text-light-on-surface"
                data-design-text-token="mono-sm"
              >
                MH-12-PQ-4582
              </span>
            </div>
            <h2
              className="font-title text-title-md text-light-on-surface"
              data-design-text-token="title-md"
            >
              Swargate → Shivajinagar
            </h2>
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-light-outline-variant tabular-nums">
              <div>
                <span
                  className="font-label text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                >
                  Departure
                </span>
                <p
                  className="font-label text-label-lg text-light-on-surface"
                  data-design-text-token="label-lg"
                >
                  10:30 AM
                </p>
              </div>
              <div>
                <span
                  className="font-label text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                >
                  Arrival
                </span>
                <p
                  className="font-label text-label-lg text-light-on-surface"
                  data-design-text-token="label-lg"
                >
                  11:05 AM
                </p>
              </div>
              <div>
                <span
                  className="font-label text-label-sm text-light-on-surface-variant"
                  data-design-text-token="label-sm"
                >
                  Distance
                </span>
                <p
                  className="font-label text-label-lg text-light-on-surface"
                  data-design-text-token="label-lg"
                >
                  8.4 km
                </p>
              </div>
            </div>
          </section>

          {/* Rapido-Style Route Map */}
          <section
            aria-label="Route map"
            className="h-36 rounded-lg overflow-hidden border border-light-outline-variant"
          >
            <svg
              viewBox="0 0 358 144"
              className="w-full h-full object-cover"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="358" height="144" fill="#F4F6F9" />
              <rect x="14" y="12" width="88" height="48" rx="4" fill="#EAEEF3" />
              <rect x="122" y="12" width="110" height="48" rx="4" fill="#DCFCE7" />
              <rect x="254" y="12" width="90" height="48" rx="4" fill="#EAEEF3" />
              <rect x="14" y="84" width="88" height="48" rx="4" fill="#EAEEF3" />
              <rect x="122" y="84" width="110" height="48" rx="4" fill="#EAEEF3" />
              <rect x="254" y="84" width="90" height="48" rx="4" fill="#EAEEF3" />
              <path d="M0 72 H358 M112 0 V144 M244 0 V144" stroke="#CBD5E1" strokeWidth="11" />
              <path d="M0 72 H358 M112 0 V144 M244 0 V144" stroke="#FFFFFF" strokeWidth="8.5" />
              <path
                d="M 24 108 Q 84 72, 112 72 L 244 72 Q 290 72, 334 36"
                fill="none"
                stroke="#0F2D6B"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 24 108 Q 84 72, 112 72 L 244 72 Q 290 72, 334 36"
                fill="none"
                stroke="#1D4ED8"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="24" cy="108" r="6" fill="#0F2D6B" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="180" cy="72" r="5" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="3" />
              <circle cx="334" cy="36" r="6" fill="#0D9488" stroke="#FFFFFF" strokeWidth="2" />
            </svg>
          </section>

          {/* Stops Hairline List */}
          <section aria-label="Assigned stops" className="flex flex-col gap-2">
            <h2
              className="font-title text-title-md text-light-on-surface"
              data-design-text-token="title-md"
            >
              Complete Stop List (12 stops)
            </h2>
            <div className="divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
              {STOPS.map((stop) => (
                <div key={stop.name} className="py-3 flex items-center justify-between">
                  <span
                    className="font-body text-body-md text-light-on-surface"
                    data-design-text-token="body-md"
                  >
                    {stop.name}
                  </span>
                  <span
                    className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                    data-design-text-token="label-sm"
                  >
                    {stop.time}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <button
            type="button"
            className="w-full min-h-[56px] px-5 rounded-md bg-light-active text-light-on-active font-label text-label-lg shadow-sm flex items-center justify-center gap-2"
            data-design-text-token="label-lg"
          >
            <span
              className="material-symbols-outlined text-[22px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              play_circle
            </span>
            Start Trip (When Stopped)
          </button>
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
