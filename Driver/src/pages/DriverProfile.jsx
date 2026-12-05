import React from 'react';
import DriverBottomNav from '../components/DriverBottomNav.jsx';
import { DEFAULT_ASSIGNED_TRIP } from '../data/driverData.js';

/* Driver Profile screen showing driver identity, vehicle/route assignment, and Log Out */
function DriverProfile({ driverSession, onLogout, onNavigate }) {
  const driverName = DEFAULT_ASSIGNED_TRIP.driverName;
  const driverId =
    (driverSession && driverSession.driverId) ||
    DEFAULT_ASSIGNED_TRIP.defaultDriverId;
  const busLabel =
    (driverSession && driverSession.busId) ||
    DEFAULT_ASSIGNED_TRIP.defaultBusLabel;

  return (
    <div className="driver-dashboard-shell">
      <div className="driver-dashboard-body">
        <header>
          <h1 className="login-heading">Driver Profile</h1>
        </header>

        {/* Driver Identity Card */}
        <section aria-label="Driver identity" className="profile-identity-card">
          <div className="profile-avatar-circle">RK</div>

          <div className="profile-name-group">
            <h2 className="profile-driver-name">{driverName}</h2>
            <span className="profile-driver-id">Driver ID: {driverId}</span>
          </div>
        </section>

        {/* Operational Assignment Details */}
        <section
          aria-label="Operational details"
          className="completion-metrics-list"
        >
          <div className="completion-metric-row">
            <span className="completion-metric-label">Assigned Vehicle</span>
            <span className="completion-metric-value">
              {busLabel} ({DEFAULT_ASSIGNED_TRIP.vehicleNumber})
            </span>
          </div>

          <div className="completion-metric-row">
            <span className="completion-metric-label">Assigned Route</span>
            <span className="completion-metric-value">
              {DEFAULT_ASSIGNED_TRIP.routeShortCode}:{' '}
              {DEFAULT_ASSIGNED_TRIP.corridor}
            </span>
          </div>

          <div className="completion-metric-row">
            <span className="completion-metric-label">Transport Operator</span>
            <span className="profile-operator-value">PMPML Pune Depot</span>
          </div>
        </section>

        {/* Logout Button */}
        <button type="button" className="logout-button" onClick={onLogout}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: '20px' }}
            aria-hidden="true"
          >
            logout
          </span>
          <span>Log Out</span>
        </button>
      </div>

      <DriverBottomNav
        activeTab="profile"
        onNavigate={function (tabId) {
          if (tabId === 'profile') {
            return;
          }
          onNavigate(tabId);
        }}
      />
    </div>
  );
}

export default DriverProfile;
