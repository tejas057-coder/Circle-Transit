import React from 'react';

/* Card showing the driver's assigned bus, route, schedule, and View Route button */
function AssignedTripCard({
  busLabel,
  routeCode,
  vehicleNumber,
  corridor,
  scheduleSummary,
  onViewRoute,
}) {
  return (
    <section aria-label="Assigned trip" className="assigned-trip-card">
      <div className="assigned-trip-top">
        <div className="assigned-trip-badges">
          <span className="bus-id-badge">{busLabel}</span>
          <span className="route-code-text">{routeCode}</span>
        </div>

        <span className="vehicle-plate-text">{vehicleNumber}</span>
      </div>

      <div className="assigned-corridor-group">
        <h2 className="assigned-corridor-title">{corridor}</h2>
        <p className="assigned-schedule-text">{scheduleSummary}</p>
      </div>

      <button
        type="button"
        className="view-route-button"
        onClick={onViewRoute}
      >
        <span
          className="material-symbols-outlined"
          style={{ fontSize: '18px' }}
          aria-hidden="true"
        >
          alt_route
        </span>
        <span>View Assigned Route</span>
      </button>
    </section>
  );
}

export default AssignedTripCard;
