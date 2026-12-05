import { useState } from 'react';
import './Login.css';
import transitPulseLogo from '../../assets/transitpulse-logo.png';

export default function Login() {
  const [driverId, setDriverId] = useState('DRV-4082');
  const [busId, setBusId] = useState('BUS-101');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div className="driver-login-page bg-light-background text-light-on-background font-body antialiased">
      <main
        className="driver-login-main w-full max-w-[390px] min-h-[884px] mx-auto bg-light-surface flex flex-col justify-between px-gutter-xl py-8"
        data-stitch-vh="min-h-[884px]===min-h-screen"
      >
        {/* Top Brand + Connectivity */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={transitPulseLogo}
              alt="TransitPulse logo"
              className="w-12 h-9 object-contain rounded-sm shrink-0"
            />
            <div className="flex flex-col">
              <span
                className="font-title text-title-md text-light-primary"
                data-design-text-token="title-md"
              >
                TransitPulse
              </span>
              <span
                className="font-label text-label-sm text-light-on-surface-variant"
                data-design-text-token="label-sm"
              >
                Driver Portal
              </span>
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-active-container text-light-on-active-container">
            <span className="w-2 h-2 rounded-full bg-status-active" aria-hidden="true" />
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Online
            </span>
          </div>
        </header>

        {/* Login Form */}
        <section className="flex flex-col gap-gutter-lg my-auto py-6">
          <div className="flex flex-col gap-1">
            <h1
              className="font-headline text-headline-lg text-light-on-surface"
              data-design-text-token="headline-lg"
            >
              Driver Sign In
            </h1>
            <p
              className="font-body text-body-md text-light-on-surface-variant"
              data-design-text-token="body-md"
            >
              Use the Driver ID and Bus ID issued by your transport depot.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="driver-id"
                className="font-label text-label-lg text-light-on-surface"
                data-design-text-token="label-lg"
              >
                Driver ID
              </label>
              <input
                id="driver-id"
                type="text"
                value={driverId}
                onChange={(e) => setDriverId(e.target.value)}
                placeholder="e.g. DRV-4082"
                className="w-full min-h-[52px] px-4 rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-lg text-light-on-surface focus:border-light-primary focus:ring-0"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="bus-id"
                className="font-label text-label-lg text-light-on-surface"
                data-design-text-token="label-lg"
              >
                Bus ID
              </label>
              <input
                id="bus-id"
                type="text"
                value={busId}
                onChange={(e) => setBusId(e.target.value)}
                placeholder="e.g. BUS-101"
                className="w-full min-h-[52px] px-4 rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-lg text-light-on-surface focus:border-light-primary focus:ring-0"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="driver-password"
                className="font-label text-label-lg text-light-on-surface"
                data-design-text-token="label-lg"
              >
                Password
              </label>
              <div className="relative flex items-center">
                <input
                  id="driver-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full min-h-[52px] pl-4 pr-12 rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-lg text-light-on-surface focus:border-light-primary focus:ring-0"
                />
                <button
                  type="button"
                  id="toggle-pw"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-1 w-12 h-12 flex items-center justify-center text-light-on-surface-variant"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* Inline Error State Example */}
            <div
              role="alert"
              className="p-3 rounded-md bg-light-error-container border border-light-error flex items-center gap-2.5"
            >
              <span
                className="material-symbols-outlined text-[18px] text-light-error shrink-0"
                aria-hidden="true"
              >
                error
              </span>
              <span
                className="font-label text-label-sm text-light-on-error-container"
                data-design-text-token="label-sm"
              >
                Invalid Driver ID, Bus ID, or password. Contact depot supervisor.
              </span>
            </div>

            <button
              type="submit"
              className="w-full min-h-[52px] px-5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm mt-1"
              data-design-text-token="label-lg"
            >
              Sign In
            </button>
          </form>
        </section>

        {/* Operator-managed footer note */}
        <footer className="p-3.5 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-start gap-2.5">
          <span
            className="material-symbols-outlined text-[18px] text-light-primary shrink-0 mt-0.5"
            aria-hidden="true"
          >
            admin_panel_settings
          </span>
          <p
            className="font-body text-body-md text-light-on-surface-variant"
            data-design-text-token="body-md"
          >
            Accounts are managed by your transport operator. Self-registration is disabled.
          </p>
        </footer>
      </main>
    </div>
  );
}
