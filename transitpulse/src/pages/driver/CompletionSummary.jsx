
import React from "react";
import "./CompletionSummary.css";

function CompletionSummary() {
  const metrics = [
    { label: "Start / End Time", value: "10:30 AM – 11:04 AM" },
    { label: "Total Duration", value: "34 min 18 sec" },
    { label: "Distance Travelled", value: "8.4 km" },
    { label: "Stops Completed", value: "12 / 12", success: true },
    { label: "GPS Records Collected", value: "412 points" },
    { label: "Synchronization", value: "384 synced • 28 pending", warning: true },
  ];

  const handleReturn = () => {
    window.location.href = "/driver/dashboard";
  };

  return (
    <main className="completion-page">
      <div className="completion-content">
        <header className="completion-header">
          <div className="completion-success-icon">
            <span
              className="material-symbols-outlined"
              aria-hidden="true"
            >
              check_circle
            </span>
          </div>

          <h1>Trip Completed</h1>

          <p>Bus 101 • Swargate → Shivajinagar</p>
        </header>

        <section
          className="completion-metrics"
          aria-label="Trip summary"
        >
          {metrics.map((metric) => (
            <div className="completion-metric" key={metric.label}>
              <span className="metric-label">
                {metric.label}
              </span>

              <span
                className={`metric-value ${
                  metric.success ? "metric-success" : ""
                } ${metric.warning ? "metric-warning" : ""}`}
              >
                {metric.value}
              </span>
            </div>
          ))}
        </section>

        <div className="completion-warning">
          <span
            className="material-symbols-outlined"
            aria-hidden="true"
          >
            cloud_upload
          </span>

          <p>
            28 offline GPS records are queued and will upload
            automatically when signal stabilizes.
          </p>
        </div>
      </div>

      <button
        type="button"
        className="completion-return-button"
        onClick={handleReturn}
      >
        Return to Dashboard
      </button>
    </main>
  );
}

export default CompletionSummary;
