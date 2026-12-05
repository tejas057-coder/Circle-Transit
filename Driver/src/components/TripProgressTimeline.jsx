import React from 'react';
import { TRIP_PROGRESS_STOPS } from '../data/driverData.js';

/* Connected vertical timeline showing completed, current, and upcoming stops */
function TripProgressTimeline() {
  return (
    <section aria-label="Trip stop timeline" className="trip-timeline-list">
      {TRIP_PROGRESS_STOPS.map(function (stop, index) {
        const isLast = index === TRIP_PROGRESS_STOPS.length - 1;

        let connectorClass = 'trip-connector';
        if (stop.connectorColor === 'green') {
          connectorClass = 'trip-connector green';
        } else if (stop.connectorColor === 'blue') {
          connectorClass = 'trip-connector blue';
        }

        return (
          <div key={stop.id} className="trip-timeline-row">
            <div className="trip-marker-col">
              {stop.status === 'completed' && (
                <span className="trip-dot-completed">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: '14px' }}
                    aria-hidden="true"
                  >
                    check
                  </span>
                </span>
              )}

              {stop.status === 'current' && (
                <span className="trip-dot-current">
                  <span
                    className="material-symbols-outlined"
                    style={{
                      fontSize: '16px',
                      fontVariationSettings: "'FILL' 1",
                    }}
                    aria-hidden="true"
                  >
                    directions_bus
                  </span>
                </span>
              )}

              {stop.status === 'next' && <span className="trip-dot-next" />}

              {stop.status === 'upcoming' && (
                <span className="trip-dot-upcoming" />
              )}

              {!isLast && <span className={connectorClass} />}
            </div>

            {stop.status === 'current' ? (
              <div className="trip-current-box">
                <span className="trip-current-title">{stop.name}</span>
                <span className="route-metric-label" style={{ color: '#0F2D6B' }}>
                  {stop.time}
                </span>
              </div>
            ) : (
              <div
                className={
                  isLast ? 'trip-row-content last' : 'trip-row-content'
                }
              >
                <span
                  className={
                    stop.status === 'next' ? 'trip-stop-next' : 'trip-stop-muted'
                  }
                >
                  {stop.name}
                </span>

                <span
                  className={
                    stop.status === 'completed'
                      ? 'trip-time-green'
                      : 'trip-time-muted'
                  }
                >
                  {stop.time}
                </span>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}

export default TripProgressTimeline;
