import React from 'react';
import { END_TRIP_SUMMARY } from '../data/driverData.js';

/* Confirmation sheet shown when the driver taps End Trip */
function DriverEndTripConfirm({ onConfirmEnd, onContinueTrip }) {
  return (
    <main className="confirm-trip-backdrop">
      <section aria-label="Confirm end trip" className="confirm-trip-sheet">
        <header className="setup-header">
          <span className="end-eyebrow-label">COMPLETE TRIP</span>
          <h1 className="login-heading">End Active Trip?</h1>
          <p className="login-subtitle">
            Ending the trip stops active GPS tracking safely. Confirm only when
            stopped.
          </p>
        </header>

        {/* Trip Telemetry Summary */}
        <div className="end-summary-grid">
          <div>
            <span className="end-stat-label">Duration</span>
            <p className="end-stat-value">{END_TRIP_SUMMARY.duration}</p>
          </div>

          <div>
            <span className="end-stat-label">Distance</span>
            <p className="end-stat-value">{END_TRIP_SUMMARY.distance}</p>
          </div>

          <div>
            <span className="end-stat-label">Completed Stops</span>
            <p className="end-stat-value">{END_TRIP_SUMMARY.completedStops}</p>
          </div>

          <div>
            <span className="end-stat-label">GPS Collected</span>
            <p className="end-stat-value">{END_TRIP_SUMMARY.gpsCollected}</p>
          </div>

          <div>
            <span className="end-stat-label green">Synchronized</span>
            <p className="end-stat-value green">
              {END_TRIP_SUMMARY.synchronized}
            </p>
          </div>

          <div>
            <span className="end-stat-label amber">Pending Offline</span>
            <p className="end-stat-value amber">
              {END_TRIP_SUMMARY.pendingOffline}
            </p>
          </div>
        </div>

        {/* Pending Offline Preservation Notice */}
        <div className="offline-preservation-notice">
          <span
            className="material-symbols-outlined notice-info-icon"
            aria-hidden="true"
          >
            info
          </span>
          <p className="notice-info-text">
            {END_TRIP_SUMMARY.pendingCount} unsynchronized records will remain
            safely stored on this device and upload automatically later.
          </p>
        </div>

        {/* Actions */}
        <div className="confirm-actions">
          <button
            type="button"
            className="confirm-end-button"
            onClick={onConfirmEnd}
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
            <span>Confirm End Trip</span>
          </button>

          <button
            type="button"
            className="confirm-cancel-button"
            onClick={onContinueTrip}
          >
            Continue Trip
          </button>
        </div>
      </section>
    </main>
  );
}

export default DriverEndTripConfirm;
