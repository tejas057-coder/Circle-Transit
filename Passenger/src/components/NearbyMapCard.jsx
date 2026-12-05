import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MAP_NEARBY_STOPS } from '../data/transitData.js';

/* Create the HTML string for the user's "You are here" marker */
function createUserMarkerIcon() {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    html:
      '<div class="user-marker-wrapper">' +
      '  <div class="you-are-here-badge">' +
      '    <span class="you-are-here-dot"></span>' +
      '    <span>You are here</span>' +
      '  </div>' +
      '  <div class="user-pin-circle"></div>' +
      '</div>',
  });
}

/* Create the HTML string for each bus stop pin on the map */
function createBusStopIcon(stop) {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    html:
      '<div class="map-stop-pin-wrapper">' +
      '  <span class="map-pin-circle ' + stop.pinColorClass + '">' +
      '    <span class="material-symbols-outlined map-pin-bus-icon">directions_bus</span>' +
      '  </span>' +
      '  <span class="map-pin-label">' + stop.shortLabel + '</span>' +
      '</div>',
  });
}

/* Real Nagpur street map showing only user location and nearby bus stops */
function NearbyMapCard({ userLocation, onSelectPin }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const userMarkerRef = useRef(null);
  const userHaloRef = useRef(null);

  const [isFullScreen, setIsFullScreen] = useState(false);

  // Initialize the Leaflet map once when the component mounts
  useEffect(function () {
    const map = L.map(mapContainerRef.current, {
      center: [userLocation.lat, userLocation.lng],
      zoom: 15,
      zoomControl: false,
      attributionControl: true,
    });

    // Clean Positron tiles show Nagpur roads without noisy shop/POI icons
    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
      {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        maxZoom: 19,
      }
    ).addTo(map);

    // Draw user location radius circle and "You are here" marker
    const halo = L.circle([userLocation.lat, userLocation.lng], {
      radius: 250,
      color: '#1D4ED8',
      weight: 1,
      opacity: 0.35,
      fillColor: '#1D4ED8',
      fillOpacity: 0.1,
    }).addTo(map);

    const userMarker = L.marker([userLocation.lat, userLocation.lng], {
      icon: createUserMarkerIcon(),
      interactive: false,
    }).addTo(map);

    // Add only the Nagpur bus stop markers
    MAP_NEARBY_STOPS.forEach(function (stop) {
      const marker = L.marker([stop.lat, stop.lng], {
        icon: createBusStopIcon(stop),
      }).addTo(map);

      marker.on('click', function (event) {
        L.DomEvent.stopPropagation(event);
        onSelectPin(stop.id);
      });
    });

    // Clicking anywhere on the map opens full-screen mode
    map.on('click', function () {
      setIsFullScreen(true);
    });

    mapRef.current = map;
    userMarkerRef.current = userMarker;
    userHaloRef.current = halo;

    return function () {
      map.remove();
    };
  }, []);

  // Move the user marker and recenter when the selected Nagpur location changes
  useEffect(
    function () {
      if (!mapRef.current || !userMarkerRef.current || !userHaloRef.current) {
        return;
      }

      const nextCoords = [userLocation.lat, userLocation.lng];
      userMarkerRef.current.setLatLng(nextCoords);
      userHaloRef.current.setLatLng(nextCoords);
      mapRef.current.setView(nextCoords, 15);
    },
    [userLocation]
  );

  // Tell Leaflet to resize its canvas whenever full-screen mode toggles
  useEffect(
    function () {
      if (!mapRef.current) {
        return;
      }

      const timer = setTimeout(function () {
        mapRef.current.invalidateSize();
      }, 60);

      return function () {
        clearTimeout(timer);
      };
    },
    [isFullScreen]
  );

  function handleZoomIn(event) {
    event.stopPropagation();
    if (mapRef.current) {
      mapRef.current.zoomIn();
    }
  }

  function handleZoomOut(event) {
    event.stopPropagation();
    if (mapRef.current) {
      mapRef.current.zoomOut();
    }
  }

  function handleRecenter(event) {
    event.stopPropagation();
    if (mapRef.current) {
      mapRef.current.setView([userLocation.lat, userLocation.lng], 15);
    }
    onSelectPin(null);
  }

  function handleExitFullScreen(event) {
    event.stopPropagation();
    setIsFullScreen(false);
  }

  return (
    <section
      aria-label="Map of your location and nearby bus stops"
      className={isFullScreen ? 'map-card fullscreen' : 'map-card'}
    >
      {/* Map sub-header */}
      <div className="map-card-header">
        <div className="map-header-title-row">
          <span
            className="material-symbols-outlined map-radar-icon"
            aria-hidden="true"
          >
            radar
          </span>
          <span className="map-header-title">
            Nearest Bus Stops within 5 km
          </span>
        </div>

        <div className="map-header-actions">
          <button
            type="button"
            aria-label="Refresh nearby stops"
            className="map-refresh-button"
            onClick={handleRecenter}
          >
            <span
              className="material-symbols-outlined map-refresh-icon"
              aria-hidden="true"
            >
              refresh
            </span>
          </button>

          {isFullScreen && (
            <button
              type="button"
              className="map-exit-fullscreen-btn"
              onClick={handleExitFullScreen}
            >
              <span
                className="material-symbols-outlined map-refresh-icon"
                aria-hidden="true"
              >
                close_fullscreen
              </span>
              <span>Exit</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Nagpur Leaflet map */}
      <div className="map-canvas">
        <div ref={mapContainerRef} className="leaflet-map-container" />

        {!isFullScreen && (
          <span className="map-fullscreen-hint">Tap map for full screen</span>
        )}

        {/* Floating zoom and recenter controls */}
        <div className="map-controls">
          <button
            type="button"
            aria-label="Zoom in"
            className="map-control-button"
            onClick={handleZoomIn}
          >
            <span
              className="material-symbols-outlined map-control-icon"
              aria-hidden="true"
            >
              add
            </span>
          </button>

          <button
            type="button"
            aria-label="Zoom out"
            className="map-control-button"
            onClick={handleZoomOut}
          >
            <span
              className="material-symbols-outlined map-control-icon"
              aria-hidden="true"
            >
              remove
            </span>
          </button>

          <button
            type="button"
            aria-label="Center on my location"
            className="map-control-button recenter"
            onClick={handleRecenter}
          >
            <span
              className="material-symbols-outlined map-control-icon"
              aria-hidden="true"
            >
              my_location
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default NearbyMapCard;
