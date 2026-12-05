import './StartTripConfirmation.css';

export default function StartTripConfirmation() {
  return (
    <div className="driver-start-trip-page bg-light-background text-light-on-background font-body antialiased">
      <main
        className="driver-start-trip-main w-full max-w-[390px] min-h-[884px] mx-auto bg-light-surface-container flex flex-col justify-end p-page-margin"
        data-stitch-vh="min-h-[884px]===min-h-screen"
      >
        <section
          aria-label="Confirm start trip"
          className="w-full p-5 rounded-xl bg-light-surface-container-lowest shadow-lg border border-light-outline-variant flex flex-col gap-gutter-lg"
        >
          <header className="flex flex-col gap-1">
            <span
              className="font-label text-label-sm text-light-primary"
              data-design-text-token="label-sm"
            >
              PRE-TRIP CHECK
            </span>
            <h1
              className="font-headline text-headline-lg text-light-on-surface"
              data-design-text-token="headline-lg"
            >
              Confirm Start Trip
            </h1>
            <p
              className="font-body text-body-md text-light-on-surface-variant"
              data-design-text-token="body-md"
            >
              Start trip only when the bus is safely parked at the depot or first stop.
            </p>
          </header>

          {/* Trip Assignment Summary */}
          <div className="p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span
                className="font-label text-label-sm text-light-on-surface-variant"
                data-design-text-token="label-sm"
              >
                Assigned Bus
              </span>
              <span
                className="font-title text-title-md text-light-on-surface tabular-nums"
                data-design-text-token="title-md"
              >
                Bus 101 (MH-12-PQ-4582)
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span
                className="font-label text-label-sm text-light-on-surface-variant"
                data-design-text-token="label-sm"
              >
                Route
              </span>
              <span
                className="font-title text-title-md text-light-on-surface"
                data-design-text-token="title-md"
              >
                Swargate → Shivajinagar
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span
                className="font-label text-label-sm text-light-on-surface-variant"
                data-design-text-token="label-sm"
              >
                Start Time
              </span>
              <span
                className="font-label text-label-lg text-light-primary tabular-nums"
                data-design-text-token="label-lg"
              >
                10:30 AM
              </span>
            </div>
          </div>

          {/* Readiness Checklist */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-3 py-2.5 rounded-md bg-light-active-container">
              <span
                className="font-label text-label-lg text-light-on-active-container"
                data-design-text-token="label-lg"
              >
                GPS Availability
              </span>
              <span
                className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-active-container"
                data-design-text-token="label-sm"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  check_circle
                </span>
                Ready (±4 m)
              </span>
            </div>
            <div className="flex items-center justify-between px-3 py-2.5 rounded-md bg-light-active-container">
              <span
                className="font-label text-label-lg text-light-on-active-container"
                data-design-text-token="label-lg"
              >
                Background Tracking
              </span>
              <span
                className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-active-container"
                data-design-text-token="label-sm"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  check_circle
                </span>
                Enabled
              </span>
            </div>
            <div className="flex items-center justify-between px-3 py-2.5 rounded-md bg-light-active-container">
              <span
                className="font-label text-label-lg text-light-on-active-container"
                data-design-text-token="label-lg"
              >
                Local Offline Storage
              </span>
              <span
                className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-active-container"
                data-design-text-token="label-sm"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  check_circle
                </span>
                Ready (Cached)
              </span>
            </div>
            <div className="flex items-center justify-between px-3 py-2.5 rounded-md bg-light-delayed-container">
              <span
                className="font-label text-label-lg text-light-on-delayed-container"
                data-design-text-token="label-lg"
              >
                Internet Connectivity
              </span>
              <span
                className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-delayed-container"
                data-design-text-token="label-sm"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  wifi_off
                </span>
                Offline (Allowed)
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              className="w-full min-h-[56px] px-5 rounded-md bg-light-active text-light-on-active font-title text-title-md shadow-sm flex items-center justify-center gap-2"
              data-design-text-token="title-md"
            >
              <span
                className="material-symbols-outlined text-[22px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                play_circle
              </span>
              Confirm Start Trip
            </button>
            <button
              type="button"
              className="w-full min-h-[48px] px-5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg"
              data-design-text-token="label-lg"
            >
              Cancel
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
