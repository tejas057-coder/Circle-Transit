import React from 'react';

/* Ordered list of every stop on the route showing passed, current, and upcoming stops */
function RouteStopTimeline({ stops, busIndex, onSelectStop }) {
  return (
    <section aria-label="Complete ordered stop list" className="timeline-list">
      {stops.map(function (stopName, index) {
        const isPast = index < busIndex;
        const isCurrent = index === busIndex;
        const isNext = index === busIndex + 1;
        const isLast = index === stops.length - 1;

        let etaText = '~' + (index - busIndex) * 3 + ' min';
        if (isCurrent) {
          etaText = 'At stop now';
        } else if (isPast) {
          etaText = 'Passed';
        }

        let nameClass = 'timeline-stop-name';
        if (isCurrent) {
          nameClass = 'timeline-stop-name current';
        } else if (isPast) {
          nameClass = 'timeline-stop-name past';
        }

        return (
          <button
            key={stopName + '-' + index}
            type="button"
            className="timeline-row"
            onClick={function () {
              onSelectStop(stopName, index);
            }}
          >
            <div className="timeline-marker-col">
              {isCurrent && (
                <span className="timeline-dot-current">
                  <span
                    className="material-symbols-outlined"
                    style={{
                      fontSize: '15px',
                      fontVariationSettings: "'FILL' 1",
                    }}
                    aria-hidden="true"
                  >
                    directions_bus
                  </span>
                </span>
              )}

              {isPast && (
                <span className="timeline-dot-past">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: '13px' }}
                    aria-hidden="true"
                  >
                    check
                  </span>
                </span>
              )}

              {!isCurrent && !isPast && (
                <span
                  className={
                    isNext
                      ? 'timeline-dot-upcoming next'
                      : 'timeline-dot-upcoming'
                  }
                />
              )}

              {!isLast && (
                <span
                  className={
                    isPast ? 'timeline-connector past' : 'timeline-connector'
                  }
                />
              )}
            </div>

            <div className="timeline-row-body">
              <span className={nameClass}>
                {index + 1}. {stopName}
              </span>
              <span
                className={
                  isCurrent ? 'timeline-eta-text current' : 'timeline-eta-text'
                }
              >
                {etaText}
              </span>
            </div>
          </button>
        );
      })}
    </section>
  );
}

export default RouteStopTimeline;
