import React from 'react';
import AssignedRouteMap from '../components/AssignedRouteMap.jsx';
import DriverBottomNav from '../components/DriverBottomNav.jsx';
import {
  ASSIGNED_ROUTE_STOPS,
  DEFAULT_ASSIGNED_TRIP,
} from '../data/driverData.js';

/* Driver Assigned Bus & Route screen showing locked route summary, map, and stop times */
function DriverAssignedRoute({
  driverSession,
  isTripActive,
  onStartTrip,
  onEndTrip,
  onNavigate,
}) {
  const busLabel =
    (driverSession && driverSession.busId) ||
    DEFAULT_ASSIGNED_TRIP.defaultBusLabel;

  return (
    <div className="driver-dashboard-shell">
      <div className="driver-dashboard-body">
        <header className="assigned-route-header">
          <h1 className="login-heading">Assigned Route</h1>
          <span className="admin-locked-pill">
            <span
              className="material-symbols-outlined"
              style={{ fontSize: '14px' }}
              aria-hidden="true"
            >
              lock
            </span>
            <span>Admin Locked</span>
          </span>
        </header>

        {/* Vehicle & Route Summary Card */}
        <section
          aria-label="Vehicle and route summary"
          className="route-summary-card"
        >
          <div className="route-summary-top">
            <span className="route-summary-badge">
              {busLabel} • {DEFAULT_ASSIGNED_TRIP.routeShortCode}
            </span>
            <span className="route-summary-plate">
              {DEFAULT_ASSIGNED_TRIP.vehicleNumber}
            </span>
          </div>

          <h2 className="route-summary-corridor">
            {DEFAULT_ASSIGNED_TRIP.corridor}
          </h2>

          <div className="route-metrics-grid">
            <div>
              <span className="route-metric-label">Departure</span>
              <p className="route-metric-value">
                {DEFAULT_ASSIGNED_TRIP.departureTime}
              </p>
            </div>

            <div>
              <span className="route-metric-label">Arrival</span>
              <p className="route-metric-value">
                {DEFAULT_ASSIGNED_TRIP.arrivalTime}
              </p>
            </div>

            <div>
              <span className="route-metric-label">Distance</span>
              <p className="route-metric-value">
                {DEFAULT_ASSIGNED_TRIP.distanceText}
              </p>
            </div>
          </div>
        </section>

        {/* Mini Route Map */}
        <AssignedRouteMap />

        {/* Stops Hairline List */}
        <section
          aria-label="Assigned stops"
          className="assigned-stops-section"
        >
          <h2 className="assigned-stops-heading">
            Complete Stop List ({DEFAULT_ASSIGNED_TRIP.totalStops} stops)
          </h2>

          <div className="stop-hairline-list">
            {ASSIGNED_ROUTE_STOPS.map(function (stop) {
              return (
                <div key={stop.id} className="stop-hairline-row">
                  <span className="stop-hairline-name">{stop.name}</span>
                  <span className="stop-hairline-time">{stop.time}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Start Trip button when not started, or End Trip when active */}
        <button
          type="button"
          className={
            isTripActive ? 'route-trip-button active' : 'route-trip-button'
          }
          onClick={isTripActive ? onEndTrip : onStartTrip}
        >
          <span
            className="material-symbols-outlined"
            style={{
              fontSize: '22px',
              fontVariationSettings: "'FILL' 1",
            }}
            aria-hidden="true"
          >
            {isTripActive ? 'stop_circle' : 'play_circle'}
          </span>
          <span>
            {isTripActive ? 'End Active Trip' : 'Start Trip (When Stopped)'}
          </span>
        </button>
      </div>

      <DriverBottomNav
        activeTab="route"
        onNavigate={function (tabId) {
          if (tabId === 'route') {
            return;
          }
          onNavigate(tabId);
        }}
      />
    </div>
  );
}

export default DriverAssignedRoute;
