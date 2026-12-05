import './EndTripConfirmation.css';

export default function EndTripConfirmation() {
  return (
    <div className="driver-end-trip-page bg-light-background text-light-on-background font-body antialiased">
      <main
        className="driver-end-trip-main w-full max-w-[390px] min-h-[884px] mx-auto bg-light-surface-container flex flex-col justify-end p-4"
        data-stitch-vh="min-h-[884px]===min-h-screen"
      >
        <section
          aria-label="Confirm end trip"
          className="w-full p-5 rounded-xl bg-light-surface-container-lowest shadow-lg border border-light-outline-variant flex flex-col gap-4"
        >
          <header className="flex flex-col gap-1">
            <span
              className="font-label text-label-sm text-light-error"
              data-design-text-token="label-sm"
            >
              COMPLETE TRIP
            </span>
            <h1
              className="font-headline text-headline-lg text-light-on-surface"
              data-design-text-token="headline-lg"
            >
              End Active Trip?
            </h1>
            <p
              className="font-body text-body-md text-light-on-surface-variant"
              data-design-text-token="body-md"
            >
              Ending the trip stops active GPS tracking safely. Confirm only when stopped.
            </p>
          </header>

          {/* Trip Telemetry Summary */}
          <div className="grid grid-cols-2 gap-3 p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant tabular-nums">
            <div>
              <span
                className="font-label text-label-sm text-light-on-surface-variant"
                data-design-text-token="label-sm"
              >
                Duration
              </span>
              <p
                className="font-title text-title-md text-light-on-surface"
                data-design-text-token="title-md"
              >
                34 min 18 sec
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
                className="font-title text-title-md text-light-on-surface"
                data-design-text-token="title-md"
              >
                8.4 km
              </p>
            </div>
            <div>
              <span
                className="font-label text-label-sm text-light-on-surface-variant"
                data-design-text-token="label-sm"
              >
                Completed Stops
              </span>
              <p
                className="font-title text-title-md text-light-on-surface"
                data-design-text-token="title-md"
              >
                12 of 12
              </p>
            </div>
            <div>
              <span
                className="font-label text-label-sm text-light-on-surface-variant"
                data-design-text-token="label-sm"
              >
                GPS Collected
              </span>
              <p
                className="font-title text-title-md text-light-on-surface"
                data-design-text-token="title-md"
              >
                412 records
              </p>
            </div>
            <div>
              <span
                className="font-label text-label-sm text-light-active"
                data-design-text-token="label-sm"
              >
                Synchronized
              </span>
              <p
                className="font-title text-title-md text-light-active"
                data-design-text-token="title-md"
              >
                384 records
              </p>
            </div>
            <div>
              <span
                className="font-label text-label-sm text-light-delayed"
                data-design-text-token="label-sm"
              >
                Pending Offline
              </span>
              <p
                className="font-title text-title-md text-light-delayed"
                data-design-text-token="title-md"
              >
                28 records
              </p>
            </div>
          </div>

          {/* Pending Offline Preservation Notice */}
          <div className="p-3 rounded-md bg-light-delayed-container flex items-start gap-2.5">
            <span
              className="material-symbols-outlined text-[18px] text-light-delayed shrink-0 mt-0.5"
              aria-hidden="true"
            >
              info
            </span>
            <p
              className="font-body text-body-md text-light-on-delayed-container"
              data-design-text-token="body-md"
            >
              28 unsynchronized records will remain safely stored on this device and upload automatically later.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              className="w-full min-h-[56px] px-5 rounded-md bg-light-error text-light-on-error font-title text-title-md shadow-sm flex items-center justify-center gap-2"
              data-design-text-token="title-md"
            >
              <span
                className="material-symbols-outlined text-[22px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                stop_circle
              </span>
              Confirm End Trip
            </button>
            <button
              type="button"
              className="w-full min-h-[48px] px-5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg"
              data-design-text-token="label-lg"
            >
              Continue Trip
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
