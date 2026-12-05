import React from 'react';
import TripProgressTimeline from '../components/TripProgressTimeline.jsx';
import DriverBottomNav from '../components/DriverBottomNav.jsx';
import { DEFAULT_ASSIGNED_TRIP } from '../data/driverData.js';

/* Active route progress view shown on the Route tab while a trip is running */
function RouteTripProgress({ driverSession, onNavigate }) {
  const busLabel =
    (driverSession && driverSession.busId) || 'BUS 101';

  return (
    <div className="driver-dashboard-shell">
      <div className="driver-dashboard-body">
        {/* Header with Completion % & ETA */}
        <header className="progress-header-card">
          <div className="progress-header-info">
            <span className="next-stop-eyebrow">
              {busLabel.toUpperCase()} • {DEFAULT_ASSIGNED_TRIP.routeShortCode}
            </span>
            <h1 className="progress-header-title">42% Complete</h1>
            <span className="next-stop-corridor">
              4.9 km left • Dest. ETA 11:04 AM
            </span>
          </div>

          <div className="progress-ring-badge">5/12</div>
        </header>

        {/* Rapido-Style Route Map */}
        <section
          aria-label="Route map with current position"
          className="progress-map-preview"
        >
          <svg
            viewBox="0 0 358 128"
            className="route-map-svg"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="358" height="128" fill="#F4F6F9" />
            <rect x="14" y="10" width="88" height="44" rx="4" fill="#EAEEF3" />
            <rect x="122" y="10" width="110" height="44" rx="4" fill="#DCFCE7" />
            <rect x="254" y="10" width="90" height="44" rx="4" fill="#EAEEF3" />
            <rect x="14" y="74" width="88" height="44" rx="4" fill="#EAEEF3" />
            <rect x="122" y="74" width="110" height="44" rx="4" fill="#EAEEF3" />
            <rect x="254" y="74" width="90" height="44" rx="4" fill="#EAEEF3" />

            <path
              d="M0 64 H358 M112 0 V128 M244 0 V128"
              stroke="#CBD5E1"
              strokeWidth="11"
            />
            <path
              d="M0 64 H358 M112 0 V128 M244 0 V128"
              stroke="#FFFFFF"
              strokeWidth="8.5"
            />

            <path
              d="M 24 96 Q 84 64, 112 64 L 244 64 Q 290 64, 334 32"
              fill="none"
              stroke="#0F2D6B"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 24 96 Q 84 64, 112 64 L 244 64 Q 290 64, 334 32"
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <circle cx="180" cy="64" r="12" fill="#15803D" opacity="0.2" />
            <circle
              cx="180"
              cy="64"
              r="7"
              fill="#15803D"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <circle
              cx="268"
              cy="56"
              r="5"
              fill="#FFFFFF"
              stroke="#1D4ED8"
              strokeWidth="3"
            />
          </svg>
        </section>

        {/* Connected Vertical Route Timeline */}
        <TripProgressTimeline />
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

export default RouteTripProgress;
