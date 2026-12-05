import React from 'react';

const DRIVER_NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'route', label: 'Route', icon: 'alt_route' },
  { id: 'sync', label: 'Sync Status', icon: 'sync' },
  { id: 'profile', label: 'Profile', icon: 'person' },
];

/* Sticky 4-tab bottom navigation shared across main Driver pages */
function DriverBottomNav({ activeTab, onNavigate }) {
  return (
    <nav aria-label="Driver navigation" className="driver-bottom-nav">
      {DRIVER_NAV_ITEMS.map(function (item) {
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            type="button"
            aria-current={isActive ? 'page' : undefined}
            className={isActive ? 'driver-nav-item active' : 'driver-nav-item'}
            onClick={function () {
              onNavigate(item.id);
            }}
          >
            {isActive ? (
              <span className="driver-nav-pill">
                <span
                  className="material-symbols-outlined driver-nav-icon"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
              </span>
            ) : (
              <span
                className="material-symbols-outlined driver-nav-icon"
                aria-hidden="true"
              >
                {item.icon}
              </span>
            )}

            <span className="driver-nav-label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export default DriverBottomNav;
