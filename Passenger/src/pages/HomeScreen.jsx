import React, { useState } from 'react';
import HomeHeader from '../components/HomeHeader.jsx';
import BusSearchCard from '../components/BusSearchCard.jsx';
import PopularRoutesSection from '../components/PopularRoutesSection.jsx';
import BottomNav from '../components/BottomNav.jsx';
import { HEADER_LOCATIONS } from '../data/transitData.js';

/* From & To Destination Home Screen with pre-selected boarding stop and popular routes */
function HomeScreen({ initialStop, onNavigate }) {
  // Default to Liberty Chowk when GPS auto-detect is selected
  const startingStop =
    initialStop && initialStop !== 'Nearby Stop (GPS)'
      ? initialStop
      : 'Liberty Chowk';

  const [locationIndex, setLocationIndex] = useState(0);
  const [currentLocation, setCurrentLocation] = useState(
    startingStop + ', Nagpur'
  );
  const [fromStop, setFromStop] = useState(startingStop);
  const [toStop, setToStop] = useState('');
  const [isOffline, setIsOffline] = useState(false);

  function handleToggleConnection() {
    setIsOffline(!isOffline);
  }

  // Cycle through sample Nagpur stops when clicking "Change"
  function handleChangeLocation() {
    const nextIndex = (locationIndex + 1) % HEADER_LOCATIONS.length;
    const nextLocation = HEADER_LOCATIONS[nextIndex];
    const nextStopName = nextLocation.split(',')[0];

    setLocationIndex(nextIndex);
    setCurrentLocation(nextLocation);
    setFromStop(nextStopName);
  }

  function handleSwapStops() {
    const previousFrom = fromStop;
    setFromStop(toStop || 'Morris College T-Point');
    setToStop(previousFrom);
  }

  function handleSearchSubmit() {
    onNavigate('live', { from: fromStop, to: toStop });
  }

  function handleSelectRoute(routeId) {
    onNavigate('route-details', { routeId: routeId });
  }

  return (
    <div className="home-page">
      <div className="home-main-content">
        <HomeHeader
          currentLocation={currentLocation}
          isOffline={isOffline}
          onToggleConnection={handleToggleConnection}
          onChangeLocation={handleChangeLocation}
          onOpenNotifications={function () {
            onNavigate('notifications');
          }}
        />

        <BusSearchCard
          fromStop={fromStop}
          toStop={toStop}
          onFromChange={setFromStop}
          onToChange={setToStop}
          onSwapStops={handleSwapStops}
          onSearchSubmit={handleSearchSubmit}
        />

        <PopularRoutesSection
          onAllRoutes={function () {
            onNavigate('all-routes');
          }}
          onSelectRoute={handleSelectRoute}
        />
      </div>

      <BottomNav
        activeTab="routes"
        onNavigate={function (tabId) {
          if (tabId === 'routes') {
            return;
          }
          onNavigate(tabId);
        }}
      />
    </div>
  );
}

export default HomeScreen;
