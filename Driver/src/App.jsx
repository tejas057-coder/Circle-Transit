import React, { useEffect, useState } from 'react';
import SplashScreen from './pages/SplashScreen.jsx';
import DriverLogin from './pages/DriverLogin.jsx';
import DriverPermissionsSetup from './pages/DriverPermissionsSetup.jsx';
import DriverDashboard from './pages/DriverDashboard.jsx';
import ActiveTripDashboard from './pages/ActiveTripDashboard.jsx';
import DriverAssignedRoute from './pages/DriverAssignedRoute.jsx';
import RouteTripProgress from './pages/RouteTripProgress.jsx';
import DriverStartTripConfirm from './pages/DriverStartTripConfirm.jsx';
import DriverEndTripConfirm from './pages/DriverEndTripConfirm.jsx';
import TripCompletionSummary from './pages/TripCompletionSummary.jsx';
import DriverProfile from './pages/DriverProfile.jsx';
import DriverBottomNav from './components/DriverBottomNav.jsx';

// Time in milliseconds before the splash screen moves to the Driver Login page
const SPLASH_DURATION_MS = 2500;

/* Root component controlling which Driver page is currently displayed */
function App() {
  const [currentPage, setCurrentPage] = useState('splash');
  const [returnPage, setReturnPage] = useState('dashboard');
  const [driverSession, setDriverSession] = useState(null);
  const [isTripActive, setIsTripActive] = useState(false);

  // Automatically leave the splash screen after a few seconds
  useEffect(
    function () {
      if (currentPage !== 'splash') {
        return;
      }

      const timer = setTimeout(function () {
        setCurrentPage('login');
      }, SPLASH_DURATION_MS);

      return function () {
        clearTimeout(timer);
      };
    },
    [currentPage]
  );

  function handleContinueFromSplash() {
    setCurrentPage('login');
  }

  function handleLoginSuccess(sessionInfo) {
    setDriverSession(sessionInfo);
    setCurrentPage('setup');
  }

  function handleContinueToDashboard() {
    setCurrentPage('dashboard');
  }

  function handleOpenStartTripConfirm(fromPage) {
    setReturnPage(fromPage);
    setCurrentPage('confirm-trip');
  }

  function handleConfirmStartTrip() {
    setIsTripActive(true);
    setCurrentPage('dashboard');
  }

  function handleRequestEndTrip(fromPage) {
    setReturnPage(fromPage || 'dashboard');
    setCurrentPage('end-trip');
  }

  function handleConfirmEndTrip() {
    setIsTripActive(false);
    setCurrentPage('trip-summary');
  }

  function handleNavigate(pageName) {
    setCurrentPage(pageName);
  }

  function handleLogout() {
    setDriverSession(null);
    setIsTripActive(false);
    setCurrentPage('login');
  }

  if (currentPage === 'splash') {
    return <SplashScreen onContinue={handleContinueFromSplash} />;
  }

  if (currentPage === 'login') {
    return <DriverLogin onLoginSuccess={handleLoginSuccess} />;
  }

  if (currentPage === 'setup') {
    return (
      <DriverPermissionsSetup
        onContinueToDashboard={handleContinueToDashboard}
      />
    );
  }

  if (currentPage === 'confirm-trip') {
    return (
      <DriverStartTripConfirm
        driverSession={driverSession}
        onConfirmStart={handleConfirmStartTrip}
        onCancel={function () {
          setCurrentPage(returnPage);
        }}
      />
    );
  }

  if (currentPage === 'end-trip') {
    return (
      <DriverEndTripConfirm
        onConfirmEnd={handleConfirmEndTrip}
        onContinueTrip={function () {
          setCurrentPage(returnPage);
        }}
      />
    );
  }

  if (currentPage === 'trip-summary') {
    return (
      <TripCompletionSummary
        driverSession={driverSession}
        onReturnToDashboard={function () {
          setCurrentPage('dashboard');
        }}
      />
    );
  }

  // Show Active Trip Dashboard whenever a trip is running
  if (currentPage === 'dashboard') {
    if (isTripActive) {
      return (
        <ActiveTripDashboard
          driverSession={driverSession}
          onEndTrip={function () {
            handleRequestEndTrip('dashboard');
          }}
          onNavigate={handleNavigate}
        />
      );
    }

    return (
      <DriverDashboard
        driverSession={driverSession}
        isTripActive={isTripActive}
        onStartTrip={function () {
          handleOpenStartTripConfirm('dashboard');
        }}
        onEndTrip={function () {
          handleRequestEndTrip('dashboard');
        }}
        onNavigate={handleNavigate}
      />
    );
  }

  if (currentPage === 'route') {
    if (isTripActive) {
      return (
        <RouteTripProgress
          driverSession={driverSession}
          onNavigate={handleNavigate}
        />
      );
    }

    return (
      <DriverAssignedRoute
        driverSession={driverSession}
        isTripActive={isTripActive}
        onStartTrip={function () {
          handleOpenStartTripConfirm('route');
        }}
        onEndTrip={function () {
          handleRequestEndTrip('route');
        }}
        onNavigate={handleNavigate}
      />
    );
  }

  if (currentPage === 'profile') {
    return (
      <DriverProfile
        driverSession={driverSession}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
      />
    );
  }

  // Temporary screen for remaining bottom nav tabs until their Stitch UI is shared
  const activeTab =
    currentPage === 'sync' || currentPage === 'profile'
      ? currentPage
      : 'dashboard';

  return (
    <div className="driver-dashboard-shell">
      <div className="next-page-placeholder">
        <h1 className="next-page-title">Driver Page: {currentPage}</h1>
        <p className="next-page-description">
          Ready for the {currentPage} Stitch UI screen.
        </p>
        <button
          type="button"
          className="continue-button"
          onClick={function () {
            setCurrentPage('dashboard');
          }}
        >
          ← Back to Dashboard
        </button>
      </div>

      <DriverBottomNav
        activeTab={activeTab}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default App;
