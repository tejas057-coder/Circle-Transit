import React, { useEffect, useRef } from 'react';
import { MAP_NEARBY_STOPS } from '../data/transitData.js';

/* Bottom sheet showing current address and the list of nearest bus stops */
function NearestStopsSheet({ currentAddress, highlightedStopId, onOpenStop }) {
  const rowRefs = useRef({});

  // Scroll the highlighted stop row into view when its pin is tapped on the map
  useEffect(
    function () {
      if (!highlightedStopId) {
        return;
      }

      const targetRow = rowRefs.current[highlightedStopId];
      if (targetRow) {
        targetRow.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    },
    [highlightedStopId]
  );

  return (
    <section aria-label="Nearest Bus Stops" className="nearest-sheet">
      <div className="sheet-handle-row">
        <span className="sheet-handle" aria-hidden="true" />
      </div>

      <div className="sheet-header-row">
        <h1 className="section-title">Nearest Bus Stops</h1>
        <div className="stop-count-pill">
          <span
            className="material-symbols-outlined stop-count-icon"
            aria-hidden="true"
          >
            departure_board
          </span>
          <span>{MAP_NEARBY_STOPS.length}</span>
        </div>
      </div>

      {/* Current location address box */}
      <div className="current-address-card">
        <div className="current-address-header">
          <span
            className="material-symbols-outlined address-radio-icon"
            aria-hidden="true"
          >
            radio_button_checked
          </span>
          <span className="current-address-label">My Current Location</span>
        </div>

        <p className="current-address-text">{currentAddress}</p>
      </div>

      {/* Nearby bus stops list */}
      <div className="sheet-stops-list">
        {MAP_NEARBY_STOPS.map(function (stop) {
          const isHighlighted = highlightedStopId === stop.id;
          const rowClass = isHighlighted
            ? 'sheet-stop-row highlighted'
            : 'sheet-stop-row';

          return (
            <button
              key={stop.id}
              ref={function (element) {
                rowRefs.current[stop.id] = element;
              }}
              type="button"
              className={rowClass}
              onClick={function () {
                onOpenStop(stop.name);
              }}
            >
              <div className="sheet-stop-left">
                <span className="sheet-stop-icon-box">
                  <span
                    className="material-symbols-outlined sheet-stop-icon"
                    aria-hidden="true"
                  >
                    departure_board
                  </span>
                </span>
                <span className="stop-row-name">{stop.name}</span>
              </div>

              <div className="stop-row-right">
                <span className="sheet-stop-distance">{stop.distance}</span>
                <span
                  className="material-symbols-outlined sheet-stop-arrow"
                  aria-hidden="true"
                >
                  north_east
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default NearestStopsSheet;
