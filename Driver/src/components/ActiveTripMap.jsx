import React from 'react';

/* Active trip map showing live bus position along the Nagpur corridor */
function ActiveTripMap({ syncedLabel }) {
  return (
    <section aria-label="Active trip map" className="active-map-card">
      <svg
        viewBox="0 0 358 176"
        className="route-map-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="358" height="176" fill="#F4F6F9" />

        {/* City blocks and Kasturchand Park */}
        <rect x="14" y="14" width="88" height="62" rx="4" fill="#EAEEF3" />
        <rect x="122" y="14" width="110" height="62" rx="4" fill="#DCFCE7" />
        <rect x="254" y="14" width="90" height="62" rx="4" fill="#EAEEF3" />
        <rect x="14" y="100" width="88" height="62" rx="4" fill="#EAEEF3" />
        <rect x="122" y="100" width="110" height="62" rx="4" fill="#EAEEF3" />
        <rect x="254" y="100" width="90" height="62" rx="4" fill="#EAEEF3" />

        {/* Secondary streets and main roads */}
        <path
          d="M0 44 H358 M64 0 V176 M178 0 V176 M298 0 V176"
          stroke="#FFFFFF"
          strokeWidth="4"
        />
        <path
          d="M0 88 H358 M112 0 V176 M244 0 V176"
          stroke="#CBD5E1"
          strokeWidth="12"
        />
        <path
          d="M0 88 H358 M112 0 V176 M244 0 V176"
          stroke="#FFFFFF"
          strokeWidth="9.5"
        />
        <circle
          cx="112"
          cy="88"
          r="10"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />

        {/* Map labels */}
        <text
          x="134"
          y="50"
          fill="#15803D"
          fontFamily="Inter, sans-serif"
          fontSize="8.5"
          fontWeight="600"
        >
          Kasturchand Park
        </text>
        <text
          x="142"
          y="91"
          fill="#64748B"
          fontFamily="Inter, sans-serif"
          fontSize="8.5"
          fontWeight="600"
        >
          Kamptee Rd
        </text>

        {/* Highlighted route path */}
        <path
          d="M 24 132 Q 84 88, 112 88 L 244 88 Q 290 88, 334 44"
          fill="none"
          stroke="#0F2D6B"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 24 132 Q 84 88, 112 88 L 244 88 Q 290 88, 334 44"
          fill="none"
          stroke="#2563EB"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Current live bus dot and upcoming stop marker */}
        <circle cx="180" cy="88" r="14" fill="#15803D" opacity="0.2" />
        <circle
          cx="180"
          cy="88"
          r="7.5"
          fill="#15803D"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <circle
          cx="268"
          cy="76"
          r="6"
          fill="#FFFFFF"
          stroke="#2563EB"
          strokeWidth="3"
        />
      </svg>

      <div className="synced-time-pill">{syncedLabel}</div>
    </section>
  );
}

export default ActiveTripMap;
