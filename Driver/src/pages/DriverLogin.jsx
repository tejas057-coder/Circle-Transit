import React, { useState } from 'react';
import DriverHeader from '../components/DriverHeader.jsx';

/* Driver sign-in page shown right after the Splash Screen */
function DriverLogin({ onLoginSuccess }) {
  const [driverId, setDriverId] = useState('');
  const [busId, setBusId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [hasError, setHasError] = useState(false);

  function handleTogglePassword() {
    setShowPassword(!showPassword);
  }

  function handleToggleConnection() {
    setIsOffline(!isOffline);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const cleanDriverId = driverId.trim().toUpperCase();
    const cleanBusId = busId.trim().toUpperCase();

    // Basic frontend validation until Backend authentication is connected
    if (!cleanDriverId || !cleanBusId || !password.trim()) {
      setHasError(true);
      return;
    }

    setHasError(false);
    onLoginSuccess({
      driverId: cleanDriverId,
      busId: cleanBusId,
    });
  }

  return (
    <main className="driver-page-shell">
      <DriverHeader
        isOffline={isOffline}
        onToggleConnection={handleToggleConnection}
      />

      <section className="login-section">
        <div className="login-heading-group">
          <h1 className="login-heading">Driver Sign In</h1>
          <p className="login-subtitle">
            Use the Driver ID and Bus ID issued by your transport depot.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-field-group">
            <label htmlFor="driver-id" className="form-label">
              Driver ID
            </label>
            <input
              id="driver-id"
              type="text"
              value={driverId}
              onChange={function (event) {
                setDriverId(event.target.value);
                setHasError(false);
              }}
              placeholder="e.g. DRV-4082"
              className="form-input"
            />
          </div>

          <div className="form-field-group">
            <label htmlFor="bus-id" className="form-label">
              Bus ID
            </label>
            <input
              id="bus-id"
              type="text"
              value={busId}
              onChange={function (event) {
                setBusId(event.target.value);
                setHasError(false);
              }}
              placeholder="e.g. BUS-101"
              className="form-input"
            />
          </div>

          <div className="form-field-group">
            <label htmlFor="driver-password" className="form-label">
              Password
            </label>
            <div className="password-input-wrapper">
              <input
                id="driver-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={function (event) {
                  setPassword(event.target.value);
                  setHasError(false);
                }}
                placeholder="Enter password"
                className="form-input password-input"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="password-toggle-button"
                onClick={handleTogglePassword}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          {/* Shown when any required login field is left blank */}
          {hasError && (
            <div role="alert" className="login-error-box">
              <span
                className="material-symbols-outlined login-error-icon"
                aria-hidden="true"
              >
                error
              </span>
              <span className="login-error-text">
                Invalid Driver ID, Bus ID, or password. Contact depot
                supervisor.
              </span>
            </div>
          )}

          <button type="submit" className="driver-primary-button">
            Sign In
          </button>
        </form>
      </section>

      <footer className="driver-footer-note">
        <span
          className="material-symbols-outlined footer-note-icon"
          aria-hidden="true"
        >
          admin_panel_settings
        </span>
        <p className="footer-note-text">
          Accounts are managed by your transport operator. Self-registration is
          disabled.
        </p>
      </footer>
    </main>
  );
}

export default DriverLogin;
