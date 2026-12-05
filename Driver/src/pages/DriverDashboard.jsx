import React, { useState } from 'react';
import AssignedTripCard from '../components/AssignedTripCard.jsx';
import SystemReadinessStrip from '../components/SystemReadinessStrip.jsx';
import DriverBottomNav from '../components/DriverBottomNav.jsx';
import {
  DEFAULT_ASSIGNED_TRIP,
  TRANSIT_LOGO_URL,
} from '../data/driverData.js';

/* Main Driver Dashboard showing assigned bus/route, Start Trip CTA, and readiness */
function DriverDashboard({
  driverSession,
  isTripActive,
  onStartTrip,
  onEndTrip,
  onNavigate,
}) {
  const [showNoTrip, setShowNoTrip] = useState(false);

  const driverId =
    (driverSession && driverSession.driverId) ||
    DEFAULT_ASSIGNED_TRIP.defaultDriverId;
  const busLabel =
    (driverSession && driverSession.busId) ||
    DEFAULT_ASSIGNED_TRIP.defaultBusLabel;

  const networkText =
    typeof navigator !== 'undefined' && navigator.onLine
      ? 'Online'
      : 'Offline';

  function handleTripButtonClick() {
    if (isTripActive) {
      onEndTrip();
      return;
    }

    onStartTrip();
  }

  function handleToggleEmptyPreview() {
    setShowNoTrip(!showNoTrip);
  }

  return (
    <div className="driver-dashboard-shell">
      <div className="driver-dashboard-body">
        {/* Driver Identity Header */}
        <header className="dashboard-header">
          <div className="dashboard-header-left">
            <img
              src={TRANSIT_LOGO_URL}
              alt="TransitPulse logo"
              className="dashboard-logo"
            />

            <div className="dashboard-driver-info">
              <span className="dashboard-driver-id">
                {DEFAULT_ASSIGNED_TRIP.operatorName} • {driverId}
              </span>
              <h1 className="dashboard-driver-name">
                {DEFAULT_ASSIGNED_TRIP.driverName}
              </h1>
            </div>
          </div>

          <span
            className={
              isTripActive ? 'trip-status-badge active' : 'trip-status-badge'
            }
          >
            <span className="trip-status-dot" aria-hidden="true" />
            <span>{isTripActive ? 'Trip Active' : 'Not Started'}</span>
          </span>
        </header>

        {/* Assigned Bus & Route Card OR Empty State */}
        {showNoTrip ? (
          <section aria-label="No assigned trip" className="no-trip-card">
            <span
              className="material-symbols-outlined no-trip-icon"
              aria-hidden="true"
            >
              directions_bus_filled
            </span>
            <h2 className="no-trip-title">No Assigned Trip</h2>
            <p className="no-trip-text">
              Contact your PMPML depot dispatcher for your next route
              assignment.
            </p>
          </section>
        ) : (
          <>
            <AssignedTripCard
              busLabel={busLabel}
              routeCode={DEFAULT_ASSIGNED_TRIP.routeCode}
              vehicleNumber={DEFAULT_ASSIGNED_TRIP.vehicleNumber}
              corridor={DEFAULT_ASSIGNED_TRIP.corridor}
              scheduleSummary={DEFAULT_ASSIGNED_TRIP.scheduleSummary}
              onViewRoute={function () {
                onNavigate('route');
              }}
            />

            {/* Prominent Start / End Trip CTA */}
            <button
              type="button"
              className={
                isTripActive ? 'start-trip-button active' : 'start-trip-button'
              }
              onClick={handleTripButtonClick}
            >
              <span
                className="material-symbols-outlined start-trip-icon"
                aria-hidden="true"
              >
                {isTripActive ? 'stop_circle' : 'play_circle'}
              </span>
              <span className="start-trip-label">
                {isTripActive ? 'END TRIP' : 'START TRIP'}
              </span>
            </button>
          </>
        )}

        {/* Compact 3-Column Readiness Strip */}
        <SystemReadinessStrip
          gpsText="Good (±4m)"
          networkText={networkText}
          pendingPoints={0}
        />

        {/* Safety Note & Empty-State Preview Toggle */}
        <div className="safety-note-group">
          <p className="safety-note-text">
            Start trip only when vehicle is safely stopped
          </p>

          <button
            type="button"
            className="preview-toggle-pill"
            onClick={handleToggleEmptyPreview}
          >
            {showNoTrip ? 'Show assigned trip' : 'Preview no-assignment state'}
          </button>
        </div>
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

export default DriverDashboard;
