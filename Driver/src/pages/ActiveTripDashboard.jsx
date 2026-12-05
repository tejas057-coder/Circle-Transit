import React, { useEffect, useState } from 'react';
import ActiveTripMap from '../components/ActiveTripMap.jsx';
import DriverBottomNav from '../components/DriverBottomNav.jsx';

/* Format total seconds as HH:MM:SS for the trip timer */
function formatElapsedTime(totalSeconds) {
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(
    2,
    '0'
  );
  const seconds = String(totalSeconds % 60).padStart(2, '0');

  return hours + ':' + minutes + ':' + seconds;
}

/* Active Trip Dashboard shown after confirming Start Trip */
function ActiveTripDashboard({ driverSession, onEndTrip, onNavigate }) {
  // Start timer at 00:18:42 (1122s) and tick upward each second
  const [elapsedSeconds, setElapsedSeconds] = useState(1122);

  useEffect(function () {
    const interval = setInterval(function () {
      setElapsedSeconds(function (prev) {
        return prev + 1;
      });
    }, 1000);

    return function () {
      clearInterval(interval);
    };
  }, []);

  const busCode = (driverSession && driverSession.busId) || 'NMC-104';
  const isOnline =
    typeof navigator !== 'undefined' ? navigator.onLine : true;

  return (
    <div className="driver-dashboard-shell">
      <div className="active-trip-body">
        {/* Prominent Trip Active Header */}
        <header className="active-trip-header">
          <div className="active-trip-pill">
            <span className="active-trip-dot" aria-hidden="true" />
            <span>TRIP ACTIVE</span>
          </div>

          <div className="active-trip-meta">
            <span className="active-route-badge">R1 • {busCode}</span>
            <span className="active-trip-timer">
              {formatElapsedTime(elapsedSeconds)}
            </span>
          </div>
        </header>

        {/* Glanceable Next Stop Banner */}
        <section aria-label="Next stop" className="next-stop-banner">
          <div className="next-stop-left">
            <span className="next-stop-eyebrow">
              NEXT STOP • STOP 13 OF 17
            </span>
            <h1 className="next-stop-name">Kasturchand Park</h1>
            <span className="next-stop-corridor">
              Koradi Naka → Morris College T-Pt
            </span>
          </div>

          <div className="next-stop-distance">
            <span className="distance-number">450</span>
            <span className="distance-unit">meters</span>
          </div>
        </section>

        {/* Nagpur Active Trip Map */}
        <ActiveTripMap syncedLabel="Synced 10:48 AM" />

        {/* Trip Progress Bar */}
        <div
          className="active-progress-track"
          role="progressbar"
          aria-valuenow={76}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="active-progress-fill" style={{ width: '75%' }} />
        </div>

        {/* Minimal 3-Pill Auto-Telemetry Strip */}
        <section
          aria-label="Auto telemetry"
          className="telemetry-pills-grid"
        >
          <button
            type="button"
            className="telemetry-pill-btn good"
            onClick={function () {
              onNavigate('gps-status');
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: '15px' }}
              aria-hidden="true"
            >
              gps_fixed
            </span>
            <span>GPS: Good</span>
          </button>

          <button
            type="button"
            className="telemetry-pill-btn good"
            onClick={function () {
              onNavigate('offline-gps');
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: '15px' }}
              aria-hidden="true"
            >
              wifi
            </span>
            <span>{isOnline ? 'Online' : 'Offline'}</span>
          </button>

          <button
            type="button"
            className="telemetry-pill-btn neutral"
            onClick={function () {
              onNavigate('sync');
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: '15px' }}
              aria-hidden="true"
            >
              cloud_done
            </span>
            <span>0 Pending</span>
          </button>
        </section>

        {/* Prominent Red END TRIP Button */}
        <button
          type="button"
          className="end-trip-button"
          onClick={onEndTrip}
        >
          <span
            className="material-symbols-outlined"
            style={{
              fontSize: '22px',
              fontVariationSettings: "'FILL' 1",
            }}
            aria-hidden="true"
          >
            stop_circle
          </span>
          <span>END TRIP (When Stopped)</span>
        </button>
      </div>

      <DriverBottomNav
        activeTab="dashboard"
        onNavigate={function (tabId) {
          if (tabId === 'dashboard') {
            return;
          }
          onNavigate(tabId);
        }}
      />
    </div>
  );
}

export default ActiveTripDashboard;
