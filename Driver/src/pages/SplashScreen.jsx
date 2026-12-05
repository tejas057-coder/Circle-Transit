import React, { useState } from 'react';
import RouteBackdrop from '../components/RouteBackdrop.jsx';
import TransitStatusBadge from '../components/TransitStatusBadge.jsx';
import LinearLoader from '../components/LinearLoader.jsx';
import { TRANSIT_LOGO_URL } from '../data/driverData.js';

/* Starting splash screen for the Driver app (matches Passenger splash screen) */
function SplashScreen({ onContinue }) {
  // Show a text fallback if the remote logo image cannot be loaded offline
  const [imageFailed, setImageFailed] = useState(false);

  function handleImageError() {
    setImageFailed(true);
  }

  return (
    <main className="splash-page">
      <RouteBackdrop />

      <TransitStatusBadge label="DRIVER EDITION • NAGPUR TRANSIT" />

      <section className="brand-section">
        {imageFailed ? (
          <h1 className="brand-fallback-title">TransitPulse</h1>
        ) : (
          <img
            src={TRANSIT_LOGO_URL}
            alt="TransitPulse Driver logo"
            className="brand-logo"
            onError={handleImageError}
          />
        )}

        <p className="brand-tagline">Driver App • Smart Fleet Tracking</p>
      </section>

      <LinearLoader
        statusText="Loading vehicle assignment"
        onContinue={onContinue}
      />
    </main>
  );
}

export default SplashScreen;
