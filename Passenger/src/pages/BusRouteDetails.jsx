import React, { useEffect, useState } from 'react';
import RouteMapPreview from '../components/RouteMapPreview.jsx';
import RouteStopTimeline from '../components/RouteStopTimeline.jsx';
import BottomNav from '../components/BottomNav.jsx';
import { ROUTE_DETAILS_DATA } from '../data/transitData.js';

const ROUTE_IDS = ['1', '2', '4', '5'];

/* Detailed view for a selected bus showing live movement and stops covered */
function BusRouteDetails({
  initialRouteId,
  initialBusCode,
  onBack,
  onOpenLiveMap,
  onNavigate,
}) {
  const startRouteId = ROUTE_DETAILS_DATA[initialRouteId]
    ? initialRouteId
    : '1';
  const startRoute = ROUTE_DETAILS_DATA[startRouteId];
  const startBusCode =
    initialBusCode && startRoute.busPositions[initialBusCode]
      ? initialBusCode
      : startRoute.defaultBusId;

  const [routeId, setRouteId] = useState(startRouteId);
  const [busCode, setBusCode] = useState(startBusCode);
  const [isReversed, setIsReversed] = useState(false);
  const [stepOffset, setStepOffset] = useState(0);
  const [selectedStopMessage, setSelectedStopMessage] = useState(
    'Tap any stop below to view arriving buses at that stop.'
  );

  const route = ROUTE_DETAILS_DATA[routeId];
  const busInfo =
    route.busPositions[busCode] || route.busPositions[route.defaultBusId];

  const orderedStops = isReversed
    ? route.stops.slice().reverse()
    : route.stops.slice();

  const baseIndex = isReversed
    ? orderedStops.length - 1 - busInfo.index
    : busInfo.index;

  const currentBusIndex = Math.min(
    orderedStops.length - 1,
    baseIndex + stepOffset
  );

  // Move the live bus forward by 1 stop every 4 seconds unless it is offline
  useEffect(
    function () {
      if (busInfo.status === 'Offline') {
        return;
      }

      const interval = setInterval(function () {
        setStepOffset(function (prev) {
          if (baseIndex + prev >= orderedStops.length - 1) {
            return 0;
          }
          return prev + 1;
        });
      }, 4000);

      return function () {
        clearInterval(interval);
      };
    },
    [routeId, busCode, isReversed, baseIndex, orderedStops.length, busInfo.status]
  );

  function handleSwitchRoute(nextRouteId) {
    const nextRoute = ROUTE_DETAILS_DATA[nextRouteId];
    setRouteId(nextRouteId);
    setBusCode(nextRoute.defaultBusId);
    setIsReversed(false);
    setStepOffset(0);
    setSelectedStopMessage(
      'Tap any stop below to view arriving buses at that stop.'
    );
  }

  function handleReverseDirection() {
    setIsReversed(!isReversed);
    setStepOffset(0);
    setSelectedStopMessage(
      'Tap any stop below to view arriving buses at that stop.'
    );
  }

  function handleSelectStop(stopName, index) {
    const isCurrent = index === currentBusIndex;
    const isPast = index < currentBusIndex;

    let arrivalInfo = (index - currentBusIndex) * 3 + ' min';
    if (isCurrent) {
      arrivalInfo = 'Arriving now';
    } else if (isPast) {
      arrivalInfo = 'Next bus in ~18 min';
    }

    setSelectedStopMessage(
      'Selected: ' +
        stopName +
        ' — Next Route ' +
        routeId +
        ' arrival: ' +
        arrivalInfo
    );
  }

  const progressPercent = Math.round(
    ((currentBusIndex + 1) / orderedStops.length) * 100
  );
  const progressRatio =
    orderedStops.length > 1 ? currentBusIndex / (orderedStops.length - 1) : 0;

  let statusClass = 'trip-status-pill live';
  if (busInfo.status.startsWith('Delayed')) {
    statusClass = 'trip-status-pill delayed';
  } else if (busInfo.status === 'Offline') {
    statusClass = 'trip-status-pill offline';
  }

  return (
    <div className="home-page">
      <div className="route-details-content">
        {/* Contextual Back Header */}
        <header className="route-details-header">
          <button
            type="button"
            aria-label="Back to live map"
            className="back-circle-button"
            onClick={function () {
              onBack(routeId);
            }}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_back
            </span>
          </button>

          <div className="route-details-title-group">
            <div className="route-details-meta-row">
              <span className={'route-badge ' + route.badgeClass}>
                Route {routeId}
              </span>
              <span className="route-meta-text">
                {orderedStops.length} stops • {route.duration}
              </span>
            </div>

            <h1 className="route-details-title">
              {orderedStops[0]} → {orderedStops[orderedStops.length - 1]}
            </h1>
          </div>
        </header>

        {/* Route Switcher & Reverse Toggle */}
        <div className="route-switcher-bar">
          <div
            className="route-pills-group"
            role="group"
            aria-label="Select Nagpur route"
          >
            {ROUTE_IDS.map(function (id) {
              const isSelected = routeId === id;
              const pillClass = isSelected
                ? 'route-pill-btn active-' + id
                : 'route-pill-btn';

              return (
                <button
                  key={id}
                  type="button"
                  className={pillClass}
                  onClick={function () {
                    handleSwitchRoute(id);
                  }}
                >
                  R{id}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="reverse-button"
            onClick={handleReverseDirection}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: '15px' }}
              aria-hidden="true"
            >
              swap_horiz
            </span>
            Reverse
          </button>
        </div>

        {/* Clickable Mini Map Preview (Expands to Full Route Map) */}
        <RouteMapPreview
          routeId={routeId}
          routeColor={route.color}
          busCode={busCode}
          isReversed={isReversed}
          progressRatio={progressRatio}
          currentStopNumber={currentBusIndex + 1}
          totalStops={orderedStops.length}
          currentStopName={orderedStops[currentBusIndex]}
        />

        {/* Trip Progress & Selected Stop Arrival Card */}
        <section aria-label="Trip progress" className="trip-progress-card">
          <div className="trip-progress-top">
            <span className="trip-progress-label">
              Bus {busCode} • Stop {currentBusIndex + 1} of{' '}
              {orderedStops.length}
            </span>
            <span className={statusClass}>{busInfo.status}</span>
          </div>

          <div className="trip-progress-track">
            <div
              className="trip-progress-fill"
              style={{
                width: progressPercent + '%',
                backgroundColor: route.color,
              }}
            />
          </div>

          <div className="trip-stop-detail">{selectedStopMessage}</div>
        </section>

        {/* Ordered Stop Timeline */}
        <RouteStopTimeline
          stops={orderedStops}
          busIndex={currentBusIndex}
          onSelectStop={handleSelectStop}
        />

        {/* Live Tracking CTA */}
        <button
          type="button"
          className="primary-action-button"
          onClick={function () {
            onOpenLiveMap(routeId);
          }}
        >
          <span
            className="material-symbols-outlined button-icon"
            aria-hidden="true"
          >
            my_location
          </span>
          <span>Open Live Map</span>
        </button>
      </div>

      <BottomNav
        activeTab="live"
        onNavigate={function (tabId) {
          if (tabId === 'live') {
            onOpenLiveMap(routeId);
            return;
          }
          onNavigate(tabId);
        }}
      />
    </div>
  );
}

export default BusRouteDetails;
