
import { useEffect, useState } from "react";
import "./App.css";
import Splash from "./pages/driver/Splash";
import Login from "./pages/driver/Login";
import PermissionsSetup from "./pages/driver/PermissionsSetup";
import Dashboard from "./pages/driver/Dashboard";
import AssignedRoute from "./pages/driver/AssignedRoute";
import StartTripConfirmation from "./pages/driver/StartTripConfirmation";
import ActiveTripDashboard from "./pages/driver/ActiveTripDashboard";
import RouteProgress from "./pages/driver/RouteProgress";
import EndTripConfirmation from "./pages/driver/EndTripConfirmation";
import CompletionSummary from "./pages/driver/CompletionSummary";
import Profile from "./pages/driver/Profile";

function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [source, setSource] = useState("Liberty Chowk");
  const [destination, setDestination] = useState("");
  const [location, setLocation] = useState("Liberty Chowk, Nagpur");
  const [offline, setOffline] = useState(false);
  

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  if (pathname === "/driver/splash") {
  return <Splash />;
}

if (pathname === "/driver/login") {
  return <Login />;
}
if (pathname === "/driver/permissions") {
  return <PermissionsSetup />;
}
if (pathname === "/driver/dashboard") {
  return <Dashboard />;
}
if (pathname === "/driver/assigned-route") {
  return <AssignedRoute />;
}
if (pathname === "/driver/start-trip") {
  return <StartTripConfirmation />;
}
if (pathname === "/driver/active-trip") {
  return <ActiveTripDashboard />;
}
if (pathname === "/driver/route-progress") {
  return <RouteProgress />;
}
if (pathname === "/driver/end-trip") {
  return <EndTripConfirmation />;
}
if (pathname === "/driver/completion-summary") {
  return <CompletionSummary />;
}
if (pathname === "/driver/profile") {
  return <Profile />;
}
  const popular = [
    "Morris College T-Point",
    "Jamtha",
    "YCCE College",
    "Automotive Chowk",
  ];

  const stops = [
    { name: "Liberty Chowk", distance: "140 m • 2 min walk", route: "R1 • 4 min", status: "active" },
    { name: "Zero Mile Chowk", distance: "290 m • 4 min walk", route: "R1 • 7 min", status: "active" },
    { name: "Morris College T-Point", distance: "420 m • 5 min walk", route: "R4 • 9 min", status: "delayed" },
  ];

  const routes = [
    { number: "1", name: "Koradi → Morris", color: "#2563EB" },
    { number: "2", name: "Liberty → Khaire", color: "#7C3AED" },
    { number: "4", name: "Morris → Jamtha", color: "#C2410C" },
    { number: "5", name: "Jhansi → Hingna", color: "#0F766E" },
  ];

  const changeLocation = () => {
    const locations = [
      "Liberty Chowk, Nagpur",
      "Morris College T-Point, Nagpur",
      "Jhansi Rani Chowk, Nagpur",
      "Ajni Chowk, Nagpur",
    ];
    const next = locations[(locations.indexOf(location) + 1) % locations.length];
    setLocation(next);
    setSource(next.split(",")[0]);
  };

  const swapLocations = () => {
    setSource(destination || "Morris College T-Point");
    setDestination(source);
  };

  return (
    <main className="app">
      <div className="page-content">
        <header className="header">
          <div className="brand">
            <div className="logo">TP</div>
            <div>
              <div className="brand-line">
                <strong>TransitPulse</strong>
                <button
                  className={`connection ${offline ? "offline" : ""}`}
                  onClick={() => setOffline(!offline)}
                >
                  <span className="dot" />
                  {offline ? "Offline" : "Online"}
                </button>
              </div>
              <button className="location" onClick={changeLocation}>
                📍 {location} <span>Change</span>
              </button>
            </div>
          </div>
          <button className="notification" aria-label="Notifications">🔔</button>
        </header>

        <section className="search-card">
          <h1>Where do you want to go?</h1>
          <p>Search Nagpur buses by stop, route, or destination</p>

          <div className="search-row">
            <div className="fields">
              <label>📍
                <input
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  placeholder="Starting stop"
                  list="nagpur-stops"
                />
              </label>
              <label>📍
                <input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Enter destination stop"
                  list="nagpur-stops"
                />
              </label>
            </div>
            <button className="swap" onClick={swapLocations}>⇅</button>
          </div>

          <datalist id="nagpur-stops">
            {["Koradi Naka", "Liberty Chowk", "Zero Mile Chowk", "Morris College T-Point", "Jamtha", "YCCE College", "Automotive Chowk"].map((stop) => (
              <option key={stop} value={stop} />
            ))}
          </datalist>

          <button className="find-button" onClick={() => alert(`Searching buses from ${source} to ${destination}`)}>
            🔍 Find Buses
          </button>

          <div className="popular">
            <span>Popular:</span>
            {popular.map((place) => (
              <button key={place} onClick={() => setDestination(place)}>
                {place}
              </button>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <h2>Nearby Stops</h2>
            <button>See all →</button>
          </div>
          <div className="stops-card">
            {stops.map((stop) => (
              <div className="stop" key={stop.name}>
                <div>
                  <strong>{stop.name}</strong>
                  <small>{stop.distance}</small>
                </div>
                <span className={`arrival ${stop.status}`}>{stop.route}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <p className="route-caption">Or pick a Nagpur route directly:</p>
          <div className="routes">
            {routes.map((route) => (
              <button className="route" key={route.number}>
                <strong style={{ backgroundColor: route.color }}>
                  Route {route.number}
                </strong>
                <span>{route.name}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      <nav className="bottom-nav">
        {[
          ["home", "Home"],
          ["alt_route", "Routes"],
          ["map", "Live Map"],
          ["departure_board", "Nearby Stops"],
        ].map(([icon, label], index) => (
          <button className={index === 0 ? "selected" : ""} key={label}>
            <span className="material-symbols-outlined">{icon}</span>
            <small>{label}</small>
          </button>
        ))}
      </nav>
    </main>
  );
}

export default App;
