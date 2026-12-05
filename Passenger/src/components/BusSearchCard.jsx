import React from 'react';
import {
  NAGPUR_STOPS_LIST,
  POPULAR_DESTINATIONS,
} from '../data/transitData.js';

/* Bus search card with From/To inputs, Swap button, Find Buses button, and popular chips */
function BusSearchCard({
  fromStop,
  toStop,
  onFromChange,
  onToChange,
  onSwapStops,
  onSearchSubmit,
}) {
  function handleFormSubmit(event) {
    event.preventDefault();
    onSearchSubmit();
  }

  return (
    <section aria-label="Search buses" className="search-card">
      <div className="search-card-header">
        <h1 className="search-heading">Where do you want to go?</h1>
        <span className="search-subtitle">
          Search Nagpur buses by stop, route, or destination
        </span>
      </div>

      <form onSubmit={handleFormSubmit} className="search-form">
        <div className="search-inputs-row">
          <div className="search-inputs-box">
            <div className="search-input-field">
              <span
                className="material-symbols-outlined input-icon-from"
                aria-hidden="true"
              >
                trip_origin
              </span>
              <input
                list="nagpur-stops"
                type="text"
                value={fromStop}
                onChange={function (event) {
                  onFromChange(event.target.value);
                }}
                aria-label="From bus stop"
                className="search-text-input"
              />
              {fromStop.trim() !== '' && (
                <span className="from-selected-badge">Selected</span>
              )}
            </div>

            <div className="search-input-field">
              <span
                className="material-symbols-outlined input-icon-to"
                aria-hidden="true"
              >
                location_on
              </span>
              <input
                list="nagpur-stops"
                type="search"
                value={toStop}
                onChange={function (event) {
                  onToChange(event.target.value);
                }}
                placeholder="Enter destination stop"
                aria-label="Destination stop"
                className="search-text-input"
              />
            </div>
          </div>

          <button
            type="button"
            aria-label="Swap starting stop and destination"
            className="swap-button"
            onClick={onSwapStops}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              swap_vert
            </span>
          </button>
        </div>

        <button type="submit" className="find-buses-button">
          <span className="material-symbols-outlined button-icon" aria-hidden="true">
            search
          </span>
          Find Buses
        </button>
      </form>

      {/* Quick-fill popular Nagpur destination chips */}
      <div className="popular-row" aria-label="Popular Nagpur destinations">
        <span className="popular-label">Popular:</span>
        {POPULAR_DESTINATIONS.map(function (destination) {
          return (
            <button
              key={destination}
              type="button"
              className="popular-chip"
              onClick={function () {
                onToChange(destination);
              }}
            >
              {destination}
            </button>
          );
        })}
      </div>

      {/* Autocomplete stop suggestions for the From and To inputs */}
      <datalist id="nagpur-stops">
        {NAGPUR_STOPS_LIST.map(function (stopName) {
          return <option key={stopName} value={stopName} />;
        })}
      </datalist>
    </section>
  );
}

export default BusSearchCard;
