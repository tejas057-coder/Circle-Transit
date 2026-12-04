import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { LIVE_ROUTES_DATA } from '../data/transitData.js';

/* Find a point along the route coordinates based on trip progress (0 to 1) */
function getBusPositionOnRoute(routeStops, progressRatio) {
  if (routeStops.length === 0) {
    return [21.1498, 79.0806];
  }
  if (routeStops.length === 1) {
    return [routeStops[0].lat, routeStops[0].lng];
  }

  const clamped = Math.max(0, Math.min(1, progressRatio));
  const scaled = clamped * (routeStops.length - 1);
  const startIndex = Math.min(routeStops.length - 2, Math.floor(scaled));
  const segmentFraction = scaled - startIndex;

  const startStop = routeStops[startIndex];
  const endStop = routeStops[startIndex + 1];

  const lat = startStop.lat + (endStop.lat - startStop.lat) * segmentFraction;
  const lng = startStop.lng + (endStop.lng - startStop.lng) * segmentFraction;

  return [lat, lng];
}

/* Create the moving live bus badge shown on the expanded route map */
function createMovingBusIcon(busCode) {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    html:
      '<div class="live-bus-marker active selected">' +
      '  <span class="material-symbols-outlined live-bus-marker-icon">directions_bus</span>' +
      '  <span>' +
      busCode +
      '</span>' +
      '</div>',
  });
}

/* Create a small circular marker for each stop along the route */
function createStopCircleIcon(routeColor) {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    html:
      '<div class="live-stop-dot-marker" style="border: 3px solid ' +
      routeColor +
      ';"></div>',
  });
}

/* Full-screen Nagpur map overlay showing the complete route and moving bus */
function ExpandedRouteMap({
  routeId,
  busCode,
  isReversed,
  progressRatio,
  currentStopNumber,
  totalStops,
  currentStopName,
  onClose,
}) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const busMarkerRef = useRef(null);

  const liveRoute = LIVE_ROUTES_DATA[routeId] || LIVE_ROUTES_DATA['1'];
  const orderedGeoStops = isReversed
    ? liveRoute.stops.slice().reverse()
    : liveRoute.stops.slice();

  // Initialize the full-screen Leaflet map with the entire route line
  useEffect(
    function () {
      const map = L.map(mapContainerRef.current, {
        center: [21.1498, 79.0806],
        zoom: 13,
        zoomControl: false,
        attributionControl: true,
      });

      L.tileLayer(
        'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
        {
          attribution: '&copy; OpenStreetMap &copy; CARTO',
          maxZoom: 19,
        }
      ).addTo(map);

      const routeCoords = orderedGeoStops.map(function (stop) {
        return [stop.lat, stop.lng];
      });

      const polyline = L.polyline(routeCoords, {
        color: liveRoute.color,
        weight: 6,
        opacity: 0.9,
        lineJoin: 'round',
      }).addTo(map);

      orderedGeoStops.forEach(function (stop) {
        L.marker([stop.lat, stop.lng], {
          icon: createStopCircleIcon(liveRoute.color),
        })
          .bindTooltip(stop.name, { direction: 'top' })
          .addTo(map);
      });

      const startBusCoords = getBusPositionOnRoute(
        orderedGeoStops,
        progressRatio
      );
      const busMarker = L.marker(startBusCoords, {
        icon: createMovingBusIcon(busCode),
      }).addTo(map);

      map.fitBounds(polyline.getBounds(), { padding: [48, 48] });

      mapRef.current = map;
      busMarkerRef.current = busMarker;

      return function () {
        map.remove();
      };
    },
    [routeId, isReversed, busCode]
  );

  // Move the bus marker smoothly whenever the bus advances to the next stop
  useEffect(
    function () {
      if (!busMarkerRef.current) {
        return;
      }

      const nextCoords = getBusPositionOnRoute(orderedGeoStops, progressRatio);
      busMarkerRef.current.setLatLng(nextCoords);
    },
    [progressRatio, orderedGeoStops]
  );

  function handleZoomIn() {
    if (mapRef.current) {
      mapRef.current.zoomIn();
    }
  }

  function handleZoomOut() {
    if (mapRef.current) {
      mapRef.current.zoomOut();
    }
  }

  function handleFitFullRoute() {
    if (!mapRef.current) {
      return;
    }

    const bounds = L.latLngBounds(
      orderedGeoStops.map(function (stop) {
        return [stop.lat, stop.lng];
      })
    );
    mapRef.current.fitBounds(bounds, { padding: [48, 48] });
  }

  return (
    <div className="expanded-route-overlay" role="dialog" aria-label="Full route map">
      <div className="map-card-header">
        <div className="map-header-title-row">
          <span className="material-symbols-outlined map-radar-icon" aria-hidden="true">
            directions_bus
          </span>
          <span className="map-header-title">
            Route {routeId} • Bus {busCode}
          </span>
        </div>

        <button
          type="button"
          className="map-exit-fullscreen-btn"
          onClick={onClose}
        >
          <span
            className="material-symbols-outlined map-refresh-icon"
            aria-hidden="true"
          >
            close_fullscreen
          </span>
          <span>Close</span>
        </button>
      </div>

      <div className="expanded-route-body">
        <div ref={mapContainerRef} className="leaflet-map-container" />

        <div className="map-controls">
          <button
            type="button"
            aria-label="Zoom in"
            className="map-control-button"
            onClick={handleZoomIn}
          >
            <span className="material-symbols-outlined map-control-icon" aria-hidden="true">
              add
            </span>
          </button>

          <button
            type="button"
            aria-label="Zoom out"
            className="map-control-button"
            onClick={handleZoomOut}
          >
            <span className="material-symbols-outlined map-control-icon" aria-hidden="true">
              remove
            </span>
          </button>

          <button
            type="button"
            aria-label="Fit entire route"
            className="map-control-button recenter"
            onClick={handleFitFullRoute}
          >
            <span className="material-symbols-outlined map-control-icon" aria-hidden="true">
              fit_screen
            </span>
          </button>
        </div>
      </div>

      <div className="expanded-route-footer">
        <span className="trip-progress-label">
          At: {currentStopName}
        </span>
        <span className="route-meta-text">
          Stop {currentStopNumber} of {totalStops}
        </span>
      </div>
    </div>
  );
}

export default ExpandedRouteMap;
