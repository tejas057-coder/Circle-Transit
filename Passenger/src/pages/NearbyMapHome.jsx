import React, { useState } from 'react';
import HomeHeader from '../components/HomeHeader.jsx';
import NearbyMapCard from '../components/NearbyMapCard.jsx';
import NearestStopsSheet from '../components/NearestStopsSheet.jsx';
import BottomNav from '../components/BottomNav.jsx';
import { DETAILED_HEADER_LOCATIONS } from '../data/transitData.js';

/* Map-first landing screen shown right after Location Permission */
function NearbyMapHome({ initialStop, onSelectFromStop, onNavigate }) {
  // Match the stop chosen on Location Permission if it is in our list
  const initialIndex = DETAILED_HEADER_LOCATIONS.findIndex(function (loc) {
    return initialStop && loc.short.startsWith(initialStop);
  });

  const [locationIndex, setLocationIndex] = useState(
    initialIndex >= 0 ? initialIndex : 0
  );
  const [isOffline, setIsOffline] = useState(false);
  const [highlightedStopId, setHighlightedStopId] = useState(null);

  const activeLocation = DETAILED_HEADER_LOCATIONS[locationIndex];
  const activeStopName = activeLocation.short.split(',')[0];

  function handleToggleConnection() {
    setIsOffline(!isOffline);
  }

  function handleChangeLocation() {
    const nextIndex = (locationIndex + 1) % DETAILED_HEADER_LOCATIONS.length;
    setLocationIndex(nextIndex);
  }

  return (
    <div className="home-page">
      <div className="home-main-content">
        <HomeHeader
          currentLocation={activeLocation.short}
          isOffline={isOffline}
          onToggleConnection={handleToggleConnection}
          onChangeLocation={handleChangeLocation}
          onOpenNotifications={function () {
            onNavigate('notifications');
          }}
        />

        {/* Compact search trigger that opens the From & To Destination page */}
        <button
          type="button"
          className="compact-search-trigger"
          onClick={function () {
            onSelectFromStop(activeStopName);
          }}
        >
          <span className="compact-search-left">
            <span
              className="material-symbols-outlined compact-search-icon"
              aria-hidden="true"
            >
              search
            </span>
            <span className="compact-search-placeholder">
              Search bus number, stop, or route
            </span>
          </span>

          <span
            className="material-symbols-outlined compact-tune-icon"
            aria-hidden="true"
          >
            tune
          </span>
        </button>

        <NearbyMapCard
          userLocation={activeLocation}
          onSelectPin={setHighlightedStopId}
        />

        <NearestStopsSheet
          currentAddress={activeLocation.full}
          highlightedStopId={highlightedStopId}
          onOpenStop={function (stopName) {
            // Choosing a nearest stop sets it as the "From" stop on the Home screen
            onSelectFromStop(stopName);
          }}
        />
      </div>

      <BottomNav
        activeTab="home"
        onNavigate={function (tabId) {
          if (tabId === 'home') {
            return;
          }
          if (tabId === 'routes') {
            onSelectFromStop(activeStopName);
            return;
          }
          onNavigate(tabId);
        }}
      />
    </div>
  );
}

export default NearbyMapHome;
