import React from 'react';

/* Compact 3-column hardware & connectivity readiness strip */
function SystemReadinessStrip({ gpsText, networkText, pendingPoints }) {
  return (
    <section aria-label="System readiness" className="readiness-strip">
      <div className="readiness-col">
        <div className="readiness-label-row">
          <span
            className="material-symbols-outlined readiness-icon"
            aria-hidden="true"
          >
            gps_fixed
          </span>
          <span className="readiness-label">GPS</span>
        </div>
        <span className="readiness-value">{gpsText}</span>
      </div>

      <div className="readiness-col">
        <div className="readiness-label-row">
          <span
            className="material-symbols-outlined readiness-icon"
            aria-hidden="true"
          >
            wifi
          </span>
          <span className="readiness-label">Network</span>
        </div>
        <span className="readiness-value">{networkText}</span>
      </div>

      <div className="readiness-col">
        <div className="readiness-label-row">
          <span
            className="material-symbols-outlined readiness-icon"
            aria-hidden="true"
          >
            cloud_done
          </span>
          <span className="readiness-label">Pending</span>
        </div>
        <span className="readiness-value neutral">{pendingPoints} pts</span>
      </div>
    </section>
  );
}

export default SystemReadinessStrip;
