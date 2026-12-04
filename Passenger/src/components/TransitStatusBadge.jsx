import React from 'react';

/* Top pill badge showing the active city transit feed */
function TransitStatusBadge({ label }) {
  return (
    <header className="splash-header">
      <span className="status-badge">
        <span className="status-badge-dot" aria-hidden="true" />
        {label}
      </span>
    </header>
  );
}

export default TransitStatusBadge;
