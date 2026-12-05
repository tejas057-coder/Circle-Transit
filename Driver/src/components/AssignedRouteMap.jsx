import React from 'react';

/* Mini Rapido-style route map preview for the Assigned Route screen */
function AssignedRouteMap() {
  return (
    <section aria-label="Route map" className="route-map-preview">
      <svg
        viewBox="0 0 358 144"
        className="route-map-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="358" height="144" fill="#F4F6F9" />

        {/* City blocks and green park */}
        <rect x="14" y="12" width="88" height="48" rx="4" fill="#EAEEF3" />
        <rect x="122" y="12" width="110" height="48" rx="4" fill="#DCFCE7" />
        <rect x="254" y="12" width="90" height="48" rx="4" fill="#EAEEF3" />
        <rect x="14" y="84" width="88" height="48" rx="4" fill="#EAEEF3" />
        <rect x="122" y="84" width="110" height="48" rx="4" fill="#EAEEF3" />
        <rect x="254" y="84" width="90" height="48" rx="4" fill="#EAEEF3" />

        {/* Roads */}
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

        {/* Highlighted assigned route line */}
        <path
          d="M 24 108 Q 84 72, 112 72 L 244 72 Q 290 72, 334 36"
          fill="none"
          stroke="#0F2D6B"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 24 108 Q 84 72, 112 72 L 244 72 Q 290 72, 334 36"
          fill="none"
          stroke="#1D4ED8"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Start, midpoint, and destination markers */}
        <circle
          cx="24"
          cy="108"
          r="6"
          fill="#0F2D6B"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <circle
          cx="180"
          cy="72"
          r="5"
          fill="#FFFFFF"
          stroke="#1D4ED8"
          strokeWidth="3"
        />
        <circle
          cx="334"
          cy="36"
          r="6"
          fill="#0D9488"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
      </svg>
    </section>
  );
}

export default AssignedRouteMap;
