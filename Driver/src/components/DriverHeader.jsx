import React, { useState } from 'react';
import { TRANSIT_LOGO_URL } from '../data/driverData.js';

/* Top header for Driver screens with TransitPulse brand and Online status pill */
function DriverHeader({ isOffline, onToggleConnection }) {
  const [imageFailed, setImageFailed] = useState(false);

  function handleImageError() {
    setImageFailed(true);
  }

  return (
    <header className="driver-header">
      <div className="driver-header-brand">
        {imageFailed ? (
          <span className="driver-header-fallback">TP</span>
        ) : (
          <img
            src={TRANSIT_LOGO_URL}
            alt="TransitPulse logo"
            className="driver-header-logo"
            onError={handleImageError}
          />
        )}

        <div className="driver-header-titles">
          <span className="driver-header-title">TransitPulse</span>
          <span className="driver-header-subtitle">Driver Portal</span>
        </div>
      </div>

      <button
        type="button"
        className={
          isOffline ? 'driver-status-pill offline' : 'driver-status-pill'
        }
        onClick={onToggleConnection}
      >
        <span className="driver-status-dot" aria-hidden="true" />
        <span>{isOffline ? 'Offline' : 'Online'}</span>
      </button>
    </header>
  );
}

export default DriverHeader;
