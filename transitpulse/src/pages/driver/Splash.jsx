import './Splash.css';
import transitPulseLogo from '../../assets/transitpulse-logo.png';

export default function Splash() {
  return (
    <div className="driver-splash-page bg-light-background text-light-on-background font-body antialiased">
      <main
        className="w-full max-w-[390px] min-h-[884px] mx-auto bg-light-surface flex flex-col items-center justify-between px-gutter-xl py-section"
        data-stitch-vh="min-h-[884px]===min-h-screen"
      >
        <header className="pt-4">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm"
            data-design-text-token="label-sm"
          >
            DRIVER EDITION
          </span>
        </header>

        <section className="flex flex-col items-center text-center gap-gutter-md">
          <img
            src={transitPulseLogo}
            alt="TransitPulse Driver — Smart Fleet Tracking"
            className="w-68 h-auto object-contain"
          />
          <p
            className="font-title text-title-md text-light-primary"
            data-design-text-token="title-md"
          >
            Driver App • Smart Fleet Tracking
          </p>
        </section>

        <footer className="w-full max-w-[220px] flex flex-col items-center gap-gutter-md pb-4">
          <div
            className="w-full h-1.5 rounded-full bg-light-primary-container overflow-hidden"
            role="progressbar"
            aria-label="Initializing driver telemetry"
          >
            <div className="w-2/5 h-full rounded-full bg-action-blue m3-progress-bar" />
          </div>
          <span
            className="font-label text-label-sm text-light-on-surface-variant"
            data-design-text-token="label-sm"
          >
            Loading vehicle assignment
          </span>
        </footer>
      </main>
    </div>
  );
}
