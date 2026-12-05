import React from 'react';
import {
  DEFAULT_ASSIGNED_TRIP,
  END_TRIP_SUMMARY,
} from '../data/driverData.js';

/* Summary screen shown after the driver confirms ending an active trip */
function TripCompletionSummary({ driverSession, onReturnToDashboard }) {
  const busLabel =
    (driverSession && driverSession.busId) ||
    DEFAULT_ASSIGNED_TRIP.defaultBusLabel;

  return (
    <main className="completion-page">
      <div className="completion-top-group">
        {/* Success Header */}
        <header className="completion-header">
          <div className="completion-icon-circle">
            <span
              className="material-symbols-outlined"
              style={{
                fontSize: '34px',
                fontVariationSettings: "'FILL' 1",
              }}
              aria-hidden="true"
            >
              check_circle
            </span>
          </div>

          <h1 className="login-heading">Trip Completed</h1>
          <p className="login-subtitle">
            {busLabel} • {DEFAULT_ASSIGNED_TRIP.corridor}
          </p>
        </header>

        {/* Trip Metrics (Hairline Divided) */}
        <section aria-label="Trip summary" className="completion-metrics-list">
          <div className="completion-metric-row">
            <span className="completion-metric-label">Start / End Time</span>
            <span className="completion-metric-value">
              {END_TRIP_SUMMARY.startEndTime}
            </span>
          </div>

          <div className="completion-metric-row">
            <span className="completion-metric-label">Total Duration</span>
            <span className="completion-metric-value">
              {END_TRIP_SUMMARY.duration}
            </span>
          </div>

          <div className="completion-metric-row">
            <span className="completion-metric-label">Distance Travelled</span>
            <span className="completion-metric-value">
              {END_TRIP_SUMMARY.distance}
            </span>
          </div>

          <div className="completion-metric-row">
            <span className="completion-metric-label">Stops Completed</span>
            <span className="completion-metric-value green">
              {END_TRIP_SUMMARY.stopsFraction}
            </span>
          </div>

          <div className="completion-metric-row">
            <span className="completion-metric-label">
              GPS Records Collected
            </span>
            <span className="completion-metric-value">
              {END_TRIP_SUMMARY.gpsPointsLabel}
            </span>
          </div>

          <div className="completion-metric-row">
            <span className="completion-metric-label">Synchronization</span>
            <span className="completion-metric-value amber">
              {END_TRIP_SUMMARY.syncSummary}
            </span>
          </div>
        </section>

        {/* Pending Upload Warning */}
        <div className="completion-warning-card">
          <span
            className="material-symbols-outlined notice-info-icon"
            aria-hidden="true"
          >
            cloud_upload
          </span>
          <p className="notice-info-text">
            {END_TRIP_SUMMARY.pendingCount} offline GPS records are queued and
            will upload automatically when signal stabilizes.
          </p>
        </div>
      </div>

      <button
        type="button"
        className="return-dashboard-button"
        onClick={onReturnToDashboard}
      >
        Return to Dashboard
      </button>
    </main>
  );
}

export default TripCompletionSummary;
