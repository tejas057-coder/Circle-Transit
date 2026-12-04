import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

/* Create the HTML icon for a live bus marker on the Nagpur map */
function createBusMarkerIcon(bus, isSelected) {
  const selectedClass = isSelected ? ' selected' : '';
  const directionHtml = bus.directionIcon
    ? '<span class="material-symbols-outlined live-bus-dir-icon">' +
      bus.directionIcon +
      '</span>'
    : '';

  return L.divIcon({
    className: 'custom-leaflet-marker',
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    html:
      '<div class="live-bus-marker ' +
      bus.status +
      selectedClass +
      '">' +
      '  <span class="material-symbols-outlined live-bus-marker-icon">directions_bus</span>' +
      '  <span>' +
      bus.code +
      '</span>' +
      directionHtml +
      '</div>',
  });
}

/* Create a clean circular stop dot along the highlighted route */
function createRouteStopIcon(routeColor) {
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

/* Create the passenger's boarding stop marker */
function createPassengerIcon() {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    html:
      '<div class="user-marker-wrapper">' +
      '  <div class="you-are-here-badge">' +
      '    <span class="you-are-here-dot"></span>' +
      '    <span>Your stop</span>' +
      '  </div>' +
      '  <div class="user-pin-circle"></div>' +
      '</div>',
  });
}

/* Full-bleed Leaflet Nagpur map with highlighted route polyline, bus markers, and controls */
function LiveMapCanvas({
  routeData,
  selectedBusId,
  isTracking,
  fromStop,
  onSelectBus,
  onSelectRoute,
}) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const overlayGroupRef = useRef(null);

  // Initialize Leaflet map once
  useEffect(function () {
    const map = L.map(mapContainerRef.current, {
      center: [21.151, 79.08],
      zoom: 14,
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

    const overlayGroup = L.layerGroup().addTo(map);

    mapRef.current = map;
    overlayGroupRef.current = overlayGroup;

    return function () {
      map.remove();
    };
  }, []);

  // Draw the active route polyline, stops, and buses whenever route or selection changes
  useEffect(
    function () {
      const map = mapRef.current;
      const overlayGroup = overlayGroupRef.current;
      if (!map || !overlayGroup || !routeData) {
        return;
      }

      overlayGroup.clearLayers();

      // Highlighted route line on Nagpur roads
      const routePoints = routeData.stops.map(function (stop) {
        return [stop.lat, stop.lng];
      });

      const polyline = L.polyline(routePoints, {
        color: routeData.color,
        weight: 6,
        opacity: 0.9,
        lineJoin: 'round',
      }).addTo(overlayGroup);

      // Stop dots along the highlighted route
      routeData.stops.forEach(function (stop) {
        const stopMarker = L.marker([stop.lat, stop.lng], {
          icon: createRouteStopIcon(routeData.color),
        }).addTo(overlayGroup);

        stopMarker.bindTooltip(stop.name, { direction: 'top' });
      });

      // Mark the passenger's selected From stop if it exists on this route
      const matchingStop =
        routeData.stops.find(function (stop) {
          return (
            fromStop &&
            stop.name.toLowerCase().includes(fromStop.trim().toLowerCase())
          );
        }) || routeData.stops[0];

      if (matchingStop) {
        L.marker([matchingStop.lat, matchingStop.lng], {
          icon: createPassengerIcon(),
          interactive: false,
        }).addTo(overlayGroup);
      }

      // Live buses available on this route
      routeData.buses.forEach(function (bus) {
        const isSelected = bus.id === selectedBusId;
        const busMarker = L.marker([bus.lat, bus.lng], {
          icon: createBusMarkerIcon(bus, isSelected),
        }).addTo(overlayGroup);

        busMarker.on('click', function () {
          onSelectBus(bus.id);
        });
      });

      // Focus on the tracked bus if tracking is active, otherwise fit the whole route
      if (isTracking) {
        const trackedBus = routeData.buses.find(function (bus) {
          return bus.id === selectedBusId;
        });
        if (trackedBus) {
          map.setView([trackedBus.lat, trackedBus.lng], 15);
          return;
        }
      }

      map.fitBounds(polyline.getBounds(), {
        paddingTopLeft: [40, 100],
        paddingBottomRight: [40, 320],
      });
    },
    [routeData, selectedBusId, isTracking, fromStop]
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

  function handleRecenter() {
    const map = mapRef.current;
    if (!map || !routeData) {
      return;
    }

    const bounds = L.latLngBounds(
      routeData.stops.map(function (stop) {
        return [stop.lat, stop.lng];
      })
    );
    map.fitBounds(bounds, {
      paddingTopLeft: [40, 100],
      paddingBottomRight: [40, 320],
    });
  }

  return (
    <>
      <div className="live-map-layer" aria-label="Nagpur live bus tracking map">
        <div ref={mapContainerRef} className="leaflet-map-container" />
      </div>

      {/* Floating top bar: live route badge, quick route chips, and zoom buttons */}
      <header className="live-top-overlay">
        <div className="live-top-row">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="live-freshness-pill">
              <span
                className={'live-status-dot ' + routeData.statusType}
                aria-hidden="true"
              />
              <span>{routeData.freshnessText}</span>
            </div>

            <div className="live-route-chips">
              {['1', '2', '4', '5'].map(function (routeId) {
                const isSelected = routeData.id === routeId;
                return (
                  <button
                    key={routeId}
                    type="button"
                    className={
                      isSelected
                        ? 'live-route-chip selected'
                        : 'live-route-chip'
                    }
                    onClick={function () {
                      onSelectRoute(routeId);
                    }}
                  >
                    Route {routeId}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="live-map-controls">
            <button
              type="button"
              aria-label="Zoom in"
              className="live-control-btn"
              onClick={handleZoomIn}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                add
              </span>
            </button>

            <button
              type="button"
              aria-label="Zoom out"
              className="live-control-btn"
              onClick={handleZoomOut}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                remove
              </span>
            </button>

            <button
              type="button"
              aria-label="Recenter on route"
              className="live-control-btn recenter"
              onClick={handleRecenter}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                my_location
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default LiveMapCanvas;
