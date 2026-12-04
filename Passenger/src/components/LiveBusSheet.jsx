import React, { useState } from 'react';

/* Expandable bottom sheet listing available buses on the selected route */
function LiveBusSheet({
  routeData,
  selectedBusId,
  isTracking,
  fromStop,
  toStop,
  onSelectBus,
  onToggleTrack,
}) {
  const [sheetExpanded, setSheetExpanded] = useState(true);

  const selectedBus =
    routeData.buses.find(function (bus) {
      return bus.id === selectedBusId;
    }) || routeData.buses[0];

  function getStatusColorClass(bus, isSelected) {
    if (bus.status === 'offline') {
      return 'offline';
    }
    if (bus.status === 'delayed') {
      return 'delayed';
    }
    if (isSelected) {
      return 'primary';
    }
    return 'active';
  }

  return (
    <section
      aria-label="Available buses on this route"
      className="live-sheet"
    >
      {/* Drag handle to collapse or expand the bus list */}
      <button
        type="button"
        aria-expanded={sheetExpanded}
        className="sheet-toggle-button"
        onClick={function () {
          setSheetExpanded(!sheetExpanded);
        }}
      >
        <span className="sheet-handle" aria-hidden="true" />
      </button>

      {/* Route title and live bus count pill */}
      <div className="live-sheet-header">
        <div className="live-sheet-title-col">
          <div className="live-sheet-title-row">
            <h1 className="section-title">Select Bus</h1>
            <span className={'route-badge ' + routeData.badgeClass}>
              {routeData.label}
            </span>
          </div>

          <span className="live-sheet-corridor">
            {fromStop && toStop
              ? fromStop + ' → ' + toStop + ' (' + routeData.corridor + ')'
              : routeData.corridor}
          </span>
        </div>

        <span className={'live-count-pill ' + routeData.statusType}>
          <span className="live-count-dot" aria-hidden="true" />
          <span>{routeData.livePillText}</span>
        </span>
      </div>

      {/* List of all available buses on the route + Track button */}
      {sheetExpanded && (
        <div className="bus-options-list">
          <div className="bus-options-scroll">
            {routeData.buses.map(function (bus) {
              const isSelected = bus.id === selectedBus.id;
              const colorClass = getStatusColorClass(bus, isSelected);

              return (
                <button
                  key={bus.id}
                  type="button"
                  className={
                    isSelected ? 'bus-option-card selected' : 'bus-option-card'
                  }
                  onClick={function () {
                    onSelectBus(bus.id);
                  }}
                >
                  <div className="bus-option-left">
                    <span
                      className={
                        'material-symbols-outlined bus-option-icon ' +
                        colorClass
                      }
                      aria-hidden="true"
                    >
                      directions_bus
                    </span>

                    <div className="bus-option-text">
                      <span className="bus-code-title">{bus.code}</span>
                      <span className="live-sheet-corridor">
                        {bus.statusText}
                      </span>
                    </div>
                  </div>

                  <span className={'bus-eta-value ' + colorClass}>
                    {bus.etaMinutes}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className={
              isTracking ? 'track-bus-button tracking' : 'track-bus-button'
            }
            onClick={onToggleTrack}
          >
            <span
              className="material-symbols-outlined button-icon"
              aria-hidden="true"
            >
              my_location
            </span>
            <span>
              {isTracking
                ? 'Tracking ' + selectedBus.code
                : 'Track Bus • ' + selectedBus.code}
            </span>
          </button>
        </div>
      )}
    </section>
  );
}

export default LiveBusSheet;
