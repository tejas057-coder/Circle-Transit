import React, { useState } from 'react';
import ExpandedRouteMap from './ExpandedRouteMap.jsx';

/* Clickable mini route preview that opens a full-screen Nagpur map when tapped */
function RouteMapPreview({
  routeId,
  routeColor,
  busCode,
  isReversed,
  progressRatio,
  currentStopNumber,
  totalStops,
  currentStopName,
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Interpolate the live bus dot smoothly from start (x=24) to end (x=334)
  const clampedRatio = Math.max(0, Math.min(1, progressRatio));
  const busX = Math.round(24 + clampedRatio * (334 - 24));
  const busY = Math.round(72 + (1 - clampedRatio) * 18 - clampedRatio * 18);

  return (
    <>
      <button
        type="button"
        aria-label="Expand route map to full screen"
        className="route-preview-card"
        onClick={function () {
          setIsExpanded(true);
        }}
      >
        <svg
          viewBox="0 0 358 144"
          className="route-preview-svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="358" height="144" fill="#F4F6F9" />

          {/* City blocks and Kasturchand Park */}
          <rect x="14" y="12" width="88" height="48" rx="4" fill="#EAEEF3" />
          <rect x="122" y="12" width="110" height="48" rx="4" fill="#DCFCE7" />
          <rect x="254" y="12" width="90" height="48" rx="4" fill="#EAEEF3" />
          <rect x="14" y="84" width="88" height="48" rx="4" fill="#EAEEF3" />
          <rect x="122" y="84" width="110" height="48" rx="4" fill="#EAEEF3" />
          <rect x="254" y="84" width="90" height="48" rx="4" fill="#EAEEF3" />

          {/* Road grid */}
          <path
            d="M0 72 H358 M112 0 V144 M244 0 V144"
            stroke="#CBD5E1"
            strokeWidth="11"
          />
          <path
            d="M0 72 H358 M112 0 V144 M244 0 V144"
            stroke="#FFFFFF"
            strokeWidth="8.5"
          />

          {/* Highlighted route path */}
          <path
            d="M 24 108 Q 84 72, 112 72 L 244 72 Q 290 72, 334 36"
            fill="none"
            stroke={routeColor}
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Start and end markers */}
          <circle
            cx="24"
            cy="108"
            r="5"
            fill="#0F2D6B"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <circle
            cx="334"
            cy="36"
            r="5"
            fill="#FFFFFF"
            stroke={routeColor}
            strokeWidth="3"
          />

          {/* Live moving bus marker */}
          <circle cx={busX} cy={busY} r="10" fill="#15803D" opacity="0.22" />
          <circle
            cx={busX}
            cy={busY}
            r="6"
            fill="#15803D"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
        </svg>

        <span className="map-fullscreen-hint">Tap map to see full route</span>
      </button>

      {isExpanded && (
        <ExpandedRouteMap
          routeId={routeId}
          busCode={busCode}
          isReversed={isReversed}
          progressRatio={progressRatio}
          currentStopNumber={currentStopNumber}
          totalStops={totalStops}
          currentStopName={currentStopName}
          onClose={function () {
            setIsExpanded(false);
          }}
        />
      )}
    </>
  );
}

export default RouteMapPreview;
