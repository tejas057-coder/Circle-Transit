import React, { useState } from 'react';
import RouteBackdrop from '../components/RouteBackdrop.jsx';
import TransitStatusBadge from '../components/TransitStatusBadge.jsx';
import LinearLoader from '../components/LinearLoader.jsx';
import { TRANSIT_LOGO_URL } from '../data/transitData.js';

/* Starting splash screen for the Passenger app */
function SplashScreen({ onContinue }) {
  // Show a text fallback if the remote logo image cannot be loaded offline
  const [imageFailed, setImageFailed] = useState(false);

  function handleImageError() {
    setImageFailed(true);
  }

  return (
    <main className="splash-page">
      <RouteBackdrop />

      <TransitStatusBadge label="NAGPUR CITY LIVE TRANSIT" />

      <section className="brand-section">
        {imageFailed ? (
          <h1 className="brand-fallback-title">TransitPulse</h1>
        ) : (
          <img
            src={TRANSIT_LOGO_URL}
            alt="TransitPulse logo"
            className="brand-logo"
            onError={handleImageError}
          />
        )}

        <p className="brand-tagline">Track Smart. Travel Better.</p>
      </section>

      <LinearLoader
        statusText="Connecting to live bus feed"
        onContinue={onContinue}
      />
    </main>
  );
}

export default SplashScreen;
