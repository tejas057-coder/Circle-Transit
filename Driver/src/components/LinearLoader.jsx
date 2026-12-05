import React from 'react';

/* Bottom progress bar with status text and a Continue button */
function LinearLoader({ statusText, onContinue }) {
  return (
    <footer className="splash-footer">
      <div
        className="progress-track"
        role="progressbar"
        aria-label="Loading TransitPulse Driver"
      >
        <div className="progress-bar" />
      </div>

      <div className="loader-caption-group">
        <span className="loader-status-text">{statusText}</span>

        <button
          type="button"
          className="continue-button"
          onClick={onContinue}
        >
          Continue →
        </button>
      </div>
    </footer>
  );
}

export default LinearLoader;
