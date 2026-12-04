import React, { useState, useEffect } from 'react';
import SplashScreen from './pages/SplashScreen.jsx';
import LocationPermission from './pages/LocationPermission.jsx';
import NearbyMapHome from './pages/NearbyMapHome.jsx';
import HomeScreen from './pages/HomeScreen.jsx';
import LiveBusTracking from './pages/LiveBusTracking.jsx';
import BusRouteDetails from './pages/BusRouteDetails.jsx';
import BottomNav from './components/BottomNav.jsx';
import { findMatchingRouteId } from './data/transitData.js';

// Time in milliseconds before the splash screen automatically opens Location Permission
const SPLASH_DURATION_MS = 2500;

/* Root component that controls which passenger page is currently visible */
function App() {
  const [currentPage, setCurrentPage] = useState('splash');
  const [selectedStop, setSelectedStop] = useState('Nearby Stop (GPS)');
  const [pageInfo, setPageInfo] = useState({});

  // Automatically move from splash screen to location permission after a few seconds
  useEffect(
    function () {
      if (currentPage !== 'splash') {
        return;
      }

      const timer = setTimeout(function () {
        setCurrentPage('permissions');
      }, SPLASH_DURATION_MS);

      return function () {
        clearTimeout(timer);
      };
    },
    [currentPage]
  );

  function handleContinueFromSplash() {
    setCurrentPage('permissions');
  }

  function handleAllowLocation() {
    setSelectedStop('Nearby Stop (GPS)');
    setCurrentPage('nearby-map');
  }

  function handleSelectManualStop(stopName) {
    setSelectedStop(stopName);
    setCurrentPage('nearby-map');
  }

  function handleSelectFromStop(stopName) {
    setSelectedStop(stopName);
    setCurrentPage('home');
  }

  function handleNavigate(pageName, extraInfo) {
    const info = extraInfo || {};

    // When searching From & To or picking a route, open Live Bus Tracking on that route
    if (pageName === 'route-details' && info.routeId) {
      setPageInfo({ routeId: info.routeId });
      setCurrentPage('live');
      return;
    }

    if (pageName === 'live' && (info.from || info.to) && !info.routeId) {
      const matchedRouteId = findMatchingRouteId(info.from, info.to);
      setPageInfo({
        routeId: matchedRouteId,
        from: info.from,
        to: info.to,
      });
      setCurrentPage('live');
      return;
    }

    setPageInfo(info);
    setCurrentPage(pageName);
  }

  function handleTrackBusDetails(routeId, busCode) {
    setPageInfo({ routeId: routeId, busCode: busCode });
    setCurrentPage('bus-details');
  }

  if (currentPage === 'splash') {
    return <SplashScreen onContinue={handleContinueFromSplash} />;
  }

  if (currentPage === 'permissions') {
    return (
      <LocationPermission
        onAllowLocation={handleAllowLocation}
        onSelectManualStop={handleSelectManualStop}
      />
    );
  }

  // Map-based nearby stops screen shown before the From & To Home page
  if (currentPage === 'nearby-map') {
    return (
      <NearbyMapHome
        initialStop={selectedStop}
        onSelectFromStop={handleSelectFromStop}
        onNavigate={handleNavigate}
      />
    );
  }

  if (currentPage === 'home') {
    return (
      <HomeScreen
        initialStop={selectedStop}
        onNavigate={function (target, extraInfo) {
          if (target === 'home') {
            handleNavigate('nearby-map');
            return;
          }
          handleNavigate(target, extraInfo);
        }}
      />
    );
  }

  if (currentPage === 'live') {
    return (
      <LiveBusTracking
        initialRouteId={pageInfo.routeId || '1'}
        fromStop={pageInfo.from}
        toStop={pageInfo.to}
        onTrackBusDetails={handleTrackBusDetails}
        onNavigate={function (target, extraInfo) {
          if (target === 'home') {
            handleNavigate('nearby-map');
            return;
          }
          if (target === 'routes') {
            handleNavigate('home');
            return;
          }
          handleNavigate(target, extraInfo);
        }}
      />
    );
  }

  // Detailed stop-by-stop live view after choosing a particular bus to track
  if (currentPage === 'bus-details') {
    return (
      <BusRouteDetails
        initialRouteId={pageInfo.routeId || '1'}
        initialBusCode={pageInfo.busCode}
        onBack={function (routeId) {
          handleNavigate('live', { routeId: routeId });
        }}
        onOpenLiveMap={function (routeId) {
          handleNavigate('live', { routeId: routeId });
        }}
        onNavigate={function (target, extraInfo) {
          if (target === 'home') {
            handleNavigate('nearby-map');
            return;
          }
          if (target === 'routes') {
            handleNavigate('home');
            return;
          }
          handleNavigate(target, extraInfo);
        }}
      />
    );
  }

  // Temporary screen for remaining sub-pages until their Stitch UI is added
  const activeTab = currentPage === 'nearby' ? 'nearby' : 'routes';

  return (
    <div className="home-page">
      <div className="next-page-placeholder">
        <h1 className="next-page-title">Page: {currentPage}</h1>
        {pageInfo.stopName && (
          <p className="next-page-description">Stop: {pageInfo.stopName}</p>
        )}
        <button
          type="button"
          className="continue-button"
          onClick={function () {
            setCurrentPage('home');
          }}
        >
          ← Back to Search
        </button>
      </div>

      <BottomNav
        activeTab={activeTab}
        onNavigate={function (tabId) {
          if (tabId === 'home') {
            handleNavigate('nearby-map');
            return;
          }
          if (tabId === 'routes') {
            handleNavigate('home');
            return;
          }
          handleNavigate(tabId);
        }}
      />
    </div>
  );
}

export default App;
