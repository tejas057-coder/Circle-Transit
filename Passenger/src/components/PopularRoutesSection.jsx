import React from 'react';
import { POPULAR_ROUTES } from '../data/transitData.js';

/* Vertical list of popular Nagpur bus routes with All routes link */
function PopularRoutesSection({ onAllRoutes, onSelectRoute }) {
  return (
    <section aria-label="Popular routes" className="home-section">
      <div className="section-header-row">
        <h2 className="section-title">Popular Routes</h2>
        <button
          type="button"
          className="see-all-button"
          onClick={onAllRoutes}
        >
          All routes →
        </button>
      </div>

      <div className="popular-routes-list">
        {POPULAR_ROUTES.map(function (route) {
          return (
            <button
              key={route.id}
              type="button"
              className="popular-route-row"
              onClick={function () {
                onSelectRoute(route.id);
              }}
            >
              <div className="popular-route-left">
                <span className={'route-badge ' + route.badgeClass}>
                  {route.label}
                </span>
                <span className="popular-route-name">{route.pathText}</span>
              </div>

              <span
                className="material-symbols-outlined chevron-icon"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default PopularRoutesSection;
