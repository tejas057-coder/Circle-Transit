import React, { useState } from 'react';
import ManualStopSelector from '../components/ManualStopSelector.jsx';
import { TRANSIT_LOGO_URL } from '../data/transitData.js';

/* Second onboarding screen asking for passenger location or manual Nagpur stop */
function LocationPermission({ onAllowLocation, onSelectManualStop }) {
  const [showManualStops, setShowManualStops] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  function handleShowManualStops() {
    setShowManualStops(true);
  }

  function handleImageError() {
    setImageFailed(true);
  }

  return (
    <main className="splash-page">
      {/* Top header with small logo and No Login pill */}
      <header className="permission-header">
        {imageFailed ? (
          <span className="header-logo-fallback">TransitPulse</span>
        ) : (
          <img
            src={TRANSIT_LOGO_URL}
            alt="TransitPulse logo"
            className="header-logo"
            onError={handleImageError}
          />
        )}

        <span className="permission-pill">No Login Required</span>
      </header>

      {/* Center explanation, benefits card, and optional manual stop picker */}
      <section className="permission-content">
        <div className="location-icon-circle">
          <span
            className="material-symbols-outlined location-pin-icon"
            aria-hidden="true"
          >
            location_on
          </span>
        </div>

        <h1 className="permission-heading">Find Nearby Nagpur Buses</h1>

        <p className="permission-description">
          TransitPulse uses your location to detect the nearest Nagpur bus
          stops, walking times, and live arrivals on Routes 1, 2, 4, and 5.
        </p>

        <div className="info-card">
          <div className="checklist-row">
            <span
              className="material-symbols-outlined checklist-icon"
              aria-hidden="true"
            >
              check_circle
            </span>
            <span className="checklist-text">
              Auto-detect nearest boarding stop
            </span>
          </div>

          <div className="checklist-row">
            <span
              className="material-symbols-outlined checklist-icon"
              aria-hidden="true"
            >
              check_circle
            </span>
            <span className="checklist-text">
              Show walking distance &amp; approaching bus alerts
            </span>
          </div>
        </div>

        {/* Shown only after clicking "Enter Nagpur Location Manually" */}
        {showManualStops && (
          <ManualStopSelector onSelectStop={onSelectManualStop} />
        )}
      </section>

      {/* Bottom primary and secondary action buttons */}
      <footer className="permission-footer">
        <button
          type="button"
          className="primary-action-button"
          onClick={onAllowLocation}
        >
          <span
            className="material-symbols-outlined button-icon"
            aria-hidden="true"
          >
            my_location
          </span>
          Allow Location &amp; Open Map
        </button>

        <button
          type="button"
          className="secondary-action-button"
          onClick={handleShowManualStops}
        >
          Enter Nagpur Location Manually
        </button>
      </footer>
    </main>
  );
}

export default LocationPermission;
