
import React from "react";
import "./CompletionSummary.css";

export default function CompletionSummary() {

  const synced = 384;
  const pending = 28;
  const total = synced + pending;
  const percentage = Math.round((synced / total) * 100);

  const goToDashboard = () => {
    window.location.href = "/driver/dashboard";
  };

  return (
    <main className="completion-screen">

      <div className="completion-content">

        {/* Success Header */}
        <header className="completion-header">

          <div className="success-icon">
            <span className="material-symbols-outlined">
              check_circle
            </span>
          </div>

          <h1>Trip Completed!</h1>

          <p className="completion-subtitle">
            Your journey has been completed successfully.
          </p>

          <div className="completion-route">
            <span className="material-symbols-outlined">
              directions_bus
            </span>
            <span>Bus 101</span>
            <span>•</span>
            <span>Swargate</span>
            <span>→</span>
            <span>Shivajinagar</span>
          </div>

          <span className="completed-badge">
            <span className="green-dot"></span>
            Completed Successfully
          </span>

        </header>

        {/* Main Metrics */}
        <section className="metrics-grid">

          <div className="metric-card">
            <div className="metric-icon blue-icon">
              <span className="material-symbols-outlined">
                schedule
              </span>
            </div>

            <p>Total Duration</p>
            <h2>34 min</h2>
            <span>18 seconds</span>
          </div>

          <div className="metric-card">
            <div className="metric-icon teal-icon">
              <span className="material-symbols-outlined">
                route
              </span>
            </div>

            <p>Distance Travelled</p>
            <h2>8.4 km</h2>
            <span>Total trip distance</span>
          </div>

        </section>

        {/* Trip Details */}
        <section className="details-card">

          <div className="card-heading">
            <div>
              <h2>Trip Details</h2>
              <p>Overview of your journey</p>
            </div>

            <span className="material-symbols-outlined">
              receipt_long
            </span>
          </div>

          <div className="details-row">
            <div className="details-label">
              <span className="material-symbols-outlined">
                schedule
              </span>
              Start / End Time
            </div>
            <strong>10:30 AM – 11:04 AM</strong>
          </div>

          <div className="details-row">
            <div className="details-label">
              <span className="material-symbols-outlined">
                flag
              </span>
              Stops Completed
            </div>
            <strong className="success-text">12 / 12</strong>
          </div>

          <div className="details-row">
            <div className="details-label">
              <span className="material-symbols-outlined">
                location_on
              </span>
              GPS Records Collected
            </div>
            <strong>412 points</strong>
          </div>

        </section>

        {/* Synchronization */}
        <section className="sync-card">

          <div className="sync-heading">

            <div className="sync-icon">
              <span className="material-symbols-outlined">
                cloud_sync
              </span>
            </div>

            <div className="sync-title">
              <h2>Data Synchronization</h2>
              <p>GPS records upload status</p>
            </div>

            <strong>{percentage}%</strong>

          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>

          <div className="sync-legend">
            <span>
              <i className="synced-dot"></i>
              {synced} Synced
            </span>

            <span>
              <i className="pending-dot"></i>
              {pending} Pending
            </span>
          </div>

        </section>

        {/* Pending Upload Warning */}
        <section className="pending-card">

          <span className="material-symbols-outlined pending-icon">
            cloud_upload
          </span>

          <div>
            <h3>Pending Uploads</h3>
            <p>
              28 offline GPS records are queued and will
              upload automatically when signal stabilizes.
            </p>
          </div>

        </section>

      </div>

      {/* Bottom Action */}
      <footer className="completion-footer">

        <button
          className="dashboard-button"
          onClick={goToDashboard}
        >
          Return to Dashboard

          <span className="material-symbols-outlined">
            arrow_forward
          </span>
        </button>

        <p>Your trip summary has been recorded.</p>

      </footer>

    </main>
  );
}
