import React, { useState } from 'react';
import { TRANSIT_LOGO_URL } from '../data/transitData.js';

/* Compact top bar showing brand name, Online/Offline toggle, location, and alerts button */
function HomeHeader({
  currentLocation,
  isOffline,
  onToggleConnection,
  onChangeLocation,
  onOpenNotifications,
}) {
  const [imageFailed, setImageFailed] = useState(false);

  function handleImageError() {
    setImageFailed(true);
  }

  return (
    <header className="home-header">
      <div className="home-header-left">
        {imageFailed ? (
          <span className="header-logo-fallback">TP</span>
        ) : (
          <img
            src={TRANSIT_LOGO_URL}
            alt="TransitPulse logo"
            className="home-logo"
            onError={handleImageError}
          />
        )}

        <div className="home-header-meta">
          <div className="home-brand-row">
            <span className="home-brand-title">TransitPulse</span>

            <button
              type="button"
              className={
                isOffline ? 'connection-pill offline' : 'connection-pill online'
              }
              onClick={onToggleConnection}
            >
              <span className="connection-dot" aria-hidden="true" />
              <span>{isOffline ? 'Offline' : 'Online'}</span>
            </button>
          </div>

          <button
            type="button"
            className="location-switcher-btn"
            onClick={onChangeLocation}
          >
            <span
              className="material-symbols-outlined location-pin-small"
              aria-hidden="true"
            >
              location_on
            </span>
            <span className="current-location-text">{currentLocation}</span>
            <span className="change-link-text">Change</span>
          </button>
        </div>
      </div>

      <button
        type="button"
        aria-label="Notifications and Settings"
        className="icon-circle-button"
        onClick={onOpenNotifications}
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          notifications
        </span>
      </button>
    </header>
  );
}

export default HomeHeader;
