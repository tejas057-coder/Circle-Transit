import React from 'react';
import { DEFAULT_ASSIGNED_TRIP } from '../data/driverData.js';

/* Pre-trip confirmation sheet shown before starting a trip */
function DriverStartTripConfirm({ driverSession, onConfirmStart, onCancel }) {
  const busLabel =
    (driverSession && driverSession.busId) ||
    DEFAULT_ASSIGNED_TRIP.defaultBusLabel;

  const isOnline =
    typeof navigator !== 'undefined' ? navigator.onLine : false;

  return (
    <main className="confirm-trip-backdrop">
      <section aria-label="Confirm start trip" className="confirm-trip-sheet">
        <header className="setup-header">
          <span className="setup-step-label">PRE-TRIP CHECK</span>
          <h1 className="login-heading">Confirm Start Trip</h1>
          <p className="login-subtitle">
            Start trip only when the bus is safely parked at the depot or first
            stop.
          </p>
        </header>

        {/* Trip Assignment Summary */}
        <div className="confirm-trip-summary">
          <div className="confirm-summary-row">
            <span className="confirm-summary-label">Assigned Bus</span>
            <span className="confirm-summary-value">
              {busLabel} ({DEFAULT_ASSIGNED_TRIP.vehicleNumber})
            </span>
          </div>

          <div className="confirm-summary-row">
            <span className="confirm-summary-label">Route</span>
            <span className="confirm-summary-value">
              {DEFAULT_ASSIGNED_TRIP.corridor}
            </span>
          </div>

          <div className="confirm-summary-row">
            <span className="confirm-summary-label">Start Time</span>
            <span className="confirm-summary-time">
              {DEFAULT_ASSIGNED_TRIP.departureTime}
            </span>
          </div>
        </div>

        {/* Readiness Checklist */}
        <div className="confirm-checklist">
          <div className="confirm-check-row ready">
            <span className="confirm-check-title">GPS Availability</span>
            <span className="confirm-check-status">
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '16px' }}
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>Ready (±4 m)</span>
            </span>
          </div>

          <div className="confirm-check-row ready">
            <span className="confirm-check-title">Background Tracking</span>
            <span className="confirm-check-status">
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '16px' }}
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>Enabled</span>
            </span>
          </div>

          <div className="confirm-check-row ready">
            <span className="confirm-check-title">Local Offline Storage</span>
            <span className="confirm-check-status">
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '16px' }}
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>Ready (Cached)</span>
            </span>
          </div>

          <div
            className={
              isOnline
                ? 'confirm-check-row ready'
                : 'confirm-check-row offline-allowed'
            }
          >
            <span className="confirm-check-title">Internet Connectivity</span>
            <span className="confirm-check-status">
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '16px' }}
                aria-hidden="true"
              >
                {isOnline ? 'check_circle' : 'wifi_off'}
              </span>
              <span>{isOnline ? 'Online' : 'Offline (Allowed)'}</span>
            </span>
          </div>
        </div>

        {/* Confirmation Actions */}
        <div className="confirm-actions">
          <button
            type="button"
            className="confirm-start-button"
            onClick={onConfirmStart}
          >
            <span
              className="material-symbols-outlined"
              style={{
                fontSize: '22px',
                fontVariationSettings: "'FILL' 1",
              }}
              aria-hidden="true"
            >
              play_circle
            </span>
            <span>Confirm Start Trip</span>
          </button>

          <button
            type="button"
            className="confirm-cancel-button"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </section>
    </main>
  );
}

export default DriverStartTripConfirm;
