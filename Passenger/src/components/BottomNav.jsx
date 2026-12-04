import React from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'routes', label: 'Routes', icon: 'alt_route' },
  { id: 'live', label: 'Live Map', icon: 'map' },
];

/* Sticky 3-tab bottom navigation shared across main passenger pages */
function BottomNav({ activeTab, onNavigate }) {
  return (
    <nav aria-label="Primary navigation" className="bottom-nav">
      {NAV_ITEMS.map(function (item) {
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            type="button"
            aria-current={isActive ? 'page' : undefined}
            className={isActive ? 'bottom-nav-item active' : 'bottom-nav-item'}
            onClick={function () {
              onNavigate(item.id);
            }}
          >
            {isActive ? (
              <span className="bottom-nav-pill">
                <span
                  className="material-symbols-outlined bottom-nav-icon"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
              </span>
            ) : (
              <span
                className="material-symbols-outlined bottom-nav-icon"
                aria-hidden="true"
              >
                {item.icon}
              </span>
            )}

            <span className="bottom-nav-label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export default BottomNav;
