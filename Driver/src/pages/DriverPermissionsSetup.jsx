import React, { useEffect, useState } from 'react';
import PermissionCard from '../components/PermissionCard.jsx';

/* Driver Permissions & Tracking Setup screen using real browser/mobile permission prompts */
function DriverPermissionsSetup({ onContinueToDashboard }) {
  const [locationState, setLocationState] = useState('prompt');
  const [backgroundState, setBackgroundState] = useState('prompt');
  const [notificationState, setNotificationState] = useState('prompt');

  const hasGeolocation = 'geolocation' in navigator;

  // Read current browser/mobile permission status when the page opens
  useEffect(function () {
    if ('Notification' in window) {
      if (Notification.permission === 'granted') {
        setNotificationState('granted');
      } else if (Notification.permission === 'denied') {
        setNotificationState('denied');
      }
    }

    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions
        .query({ name: 'geolocation' })
        .then(function (result) {
          setLocationState(result.state);
          if (result.state === 'granted') {
            setBackgroundState('granted');
          }
        })
        .catch(function () {
          // Ignore if Permissions API is not supported on this mobile WebView
        });
    }
  }, []);

  // Trigger the real mobile/browser GPS permission prompt
  function handleRequestLocation() {
    if (!hasGeolocation) {
      setLocationState('denied');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      function () {
        setLocationState('granted');
      },
      function () {
        setLocationState('denied');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  // Trigger location prompt for background tracking (Capacitor handles native "Allow all the time")
  function handleRequestBackgroundLocation() {
    if (!hasGeolocation) {
      setBackgroundState('denied');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      function () {
        setLocationState('granted');
        setBackgroundState('granted');
      },
      function () {
        setBackgroundState('denied');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  // Trigger the real mobile/browser notification permission prompt
  function handleRequestNotifications() {
    if (!('Notification' in window)) {
      setNotificationState('denied');
      return;
    }

    Notification.requestPermission().then(function (result) {
      if (result === 'granted') {
        setNotificationState('granted');
      } else {
        setNotificationState('denied');
      }
    });
  }

  return (
    <main className="driver-setup-page">
      <div className="setup-top-group">
        <header className="setup-header">
          <span className="setup-step-label">STEP 1 OF 1 • REQUIRED SETUP</span>
          <h1 className="login-heading">Permissions &amp; Tracking Setup</h1>
          <p className="login-subtitle">
            Location tracking operates automatically during assigned
            trips—including when the app is minimized or the screen is locked.
          </p>
        </header>

        <section
          aria-label="Required permissions"
          className="permission-cards-list"
        >
          <PermissionCard
            iconName="location_on"
            title="Precise Location"
            subtitle="Captures live bus coordinates"
            statusLabel="Granted"
            permissionState={locationState}
            onEnable={handleRequestLocation}
          />

          <PermissionCard
            iconName="my_location"
            title="Background Location"
            subtitle='Set to "Allow all the time"'
            statusLabel="Granted"
            permissionState={backgroundState}
            onEnable={handleRequestBackgroundLocation}
          />

          <PermissionCard
            iconName="notifications_active"
            title="Notifications"
            subtitle="Shows active trip foreground alert"
            statusLabel="Allowed"
            permissionState={notificationState}
            onEnable={handleRequestNotifications}
          />

          {/* GPS Hardware Availability */}
          <div className="permission-card hardware">
            <div className="permission-card-left">
              <span
                className="material-symbols-outlined hardware-icon"
                aria-hidden="true"
              >
                satellite_alt
              </span>

              <div className="permission-text-group">
                <span className="permission-title">
                  GPS &amp; Background Service
                </span>
                <span className="permission-subtitle">
                  {hasGeolocation
                    ? 'High-accuracy GPS ready'
                    : 'GPS not supported on this device'}
                </span>
              </div>
            </div>

            <span className="ready-status-text">
              {hasGeolocation ? 'Ready' : 'Unavailable'}
            </span>
          </div>
        </section>
      </div>

      <button
        type="button"
        className="driver-primary-button"
        onClick={onContinueToDashboard}
      >
        Continue to Dashboard
      </button>
    </main>
  );
}

export default DriverPermissionsSetup;
