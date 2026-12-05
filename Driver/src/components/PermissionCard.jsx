import React from 'react';

/* Reusable permission row card showing icon, description, and Granted/Enable action */
function PermissionCard({
  iconName,
  title,
  subtitle,
  statusLabel,
  permissionState,
  onEnable,
}) {
  const isGranted = permissionState === 'granted';
  const isDenied = permissionState === 'denied';

  let iconBoxClass = 'permission-icon-box pending';
  if (isGranted) {
    iconBoxClass = 'permission-icon-box granted';
  } else if (isDenied) {
    iconBoxClass = 'permission-icon-box denied';
  }

  return (
    <div className="permission-card">
      <div className="permission-card-left">
        <span className={iconBoxClass}>
          <span
            className="material-symbols-outlined permission-icon"
            aria-hidden="true"
          >
            {iconName}
          </span>
        </span>

        <div className="permission-text-group">
          <span className="permission-title">{title}</span>
          <span className="permission-subtitle">
            {isDenied
              ? 'Blocked — allow in browser or phone settings'
              : subtitle}
          </span>
        </div>
      </div>

      {isGranted ? (
        <span className="granted-pill">
          <span
            className="material-symbols-outlined granted-check-icon"
            aria-hidden="true"
          >
            check_circle
          </span>
          <span>{statusLabel}</span>
        </span>
      ) : (
        <button
          type="button"
          className="enable-permission-btn"
          onClick={onEnable}
        >
          {isDenied ? 'Retry' : 'Enable'}
        </button>
      )}
    </div>
  );
}

export default PermissionCard;
