import React from 'react';
import { MANUAL_NAGPUR_STOPS } from '../data/transitData.js';

/* Fallback stop selector shown when the user chooses manual location entry */
function ManualStopSelector({ onSelectStop }) {
  return (
    <div className="info-card">
      <span className="checklist-text">
        Select a Nagpur starting stop manually:
      </span>

      <div className="stop-chips-list">
        {MANUAL_NAGPUR_STOPS.map(function (stopName) {
          return (
            <button
              key={stopName}
              type="button"
              className="stop-chip-button"
              onClick={function () {
                onSelectStop(stopName);
              }}
            >
              {stopName}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default ManualStopSelector;
