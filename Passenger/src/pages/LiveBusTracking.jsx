import React, { useState } from 'react';
import LiveMapCanvas from '../components/LiveMapCanvas.jsx';
import LiveBusSheet from '../components/LiveBusSheet.jsx';
import BottomNav from '../components/BottomNav.jsx';
import { LIVE_ROUTES_DATA } from '../data/transitData.js';

/* Live Bus Tracking page showing highlighted route on Nagpur map and available buses */
function LiveBusTracking({
  initialRouteId,
  fromStop,
  toStop,
  onTrackBusDetails,
  onNavigate,
}) {
  const defaultRouteId = LIVE_ROUTES_DATA[initialRouteId]
    ? initialRouteId
    : '1';

  const [routeId, setRouteId] = useState(defaultRouteId);
  const routeData = LIVE_ROUTES_DATA[routeId];

  const [selectedBusId, setSelectedBusId] = useState(routeData.buses[0].id);
  const [isTracking, setIsTracking] = useState(false);

  function handleSelectRoute(nextRouteId) {
    const nextRoute = LIVE_ROUTES_DATA[nextRouteId];
    if (!nextRoute) {
      return;
    }

    setRouteId(nextRouteId);
    setSelectedBusId(nextRoute.buses[0].id);
    setIsTracking(false);
  }

  function handleSelectBus(busId) {
    setSelectedBusId(busId);
    setIsTracking(false);
  }

  function handleToggleTrack() {
    const selectedBus =
      routeData.buses.find(function (bus) {
        return bus.id === selectedBusId;
      }) || routeData.buses[0];

    setIsTracking(true);
    onTrackBusDetails(routeId, selectedBus.code);
  }

  return (
    <div className="live-tracking-page">
      <LiveMapCanvas
        routeData={routeData}
        selectedBusId={selectedBusId}
        isTracking={isTracking}
        fromStop={fromStop}
        onSelectBus={handleSelectBus}
        onSelectRoute={handleSelectRoute}
      />

      <div className="live-bottom-container">
        <LiveBusSheet
          routeData={routeData}
          selectedBusId={selectedBusId}
          isTracking={isTracking}
          fromStop={fromStop}
          toStop={toStop}
          onSelectBus={handleSelectBus}
          onToggleTrack={handleToggleTrack}
        />

        <BottomNav
          activeTab="live"
          onNavigate={function (tabId) {
            if (tabId === 'live') {
              return;
            }
            onNavigate(tabId);
          }}
        />
      </div>
    </div>
  );
}

export default LiveBusTracking;
