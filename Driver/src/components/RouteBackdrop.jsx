import React from 'react';

/* Subtle decorative bus route lines and stop markers shown behind the splash screen */
function RouteBackdrop() {
  return (
    <svg
      viewBox="0 0 390 844"
      className="route-backdrop"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Top dashed route path */}
      <path
        d="M -20 210 Q 110 175, 195 250 T 410 200"
        fill="none"
        stroke="#CBD5E1"
        strokeWidth="2.5"
        strokeDasharray="6 6"
      />

      {/* Bottom solid route path */}
      <path
        d="M -20 640 Q 140 590, 230 650 T 410 610"
        fill="none"
        stroke="#CBD5E1"
        strokeWidth="2.5"
      />

      {/* Bus stop markers along the routes */}
      <circle
        cx="88"
        cy="202"
        r="5"
        fill="#FFFFFF"
        stroke="#1D4ED8"
        strokeWidth="2.5"
      />
      <circle
        cx="302"
        cy="236"
        r="5"
        fill="#FFFFFF"
        stroke="#0D9488"
        strokeWidth="2.5"
      />
      <circle
        cx="128"
        cy="616"
        r="5"
        fill="#FFFFFF"
        stroke="#0D9488"
        strokeWidth="2.5"
      />
      <circle
        cx="294"
        cy="636"
        r="5"
        fill="#FFFFFF"
        stroke="#1D4ED8"
        strokeWidth="2.5"
      />
    </svg>
  );
}

export default RouteBackdrop;

