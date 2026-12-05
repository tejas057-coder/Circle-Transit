
import React from "react";
import "./Profile.css";

export default function Profile() {
  return (
    <div className="profile-screen">

      <div className="profile-content">

        <header>
          <h1 className="profile-heading">Driver Profile</h1>
        </header>

        {/* Driver Identity Card */}
        <section className="identity-card">
          <div className="avatar">RK</div>

          <div className="identity-info">
            <h2>Ramesh Kulkarni</h2>
            <span className="driver-id">
              Driver ID: DRV-4082
            </span>
          </div>
        </section>

        {/* Operational Details */}
        <section className="operational-details">

          <div className="detail-row">
            <span className="detail-label">
              Assigned Vehicle
            </span>
            <span className="detail-value">
              Bus 101 (MH-12-PQ-4582)
            </span>
          </div>

          <div className="detail-row">
            <span className="detail-label">
              Assigned Route
            </span>
            <span className="detail-value">
              R-101: Swargate → Shivajinagar
            </span>
          </div>

          <div className="detail-row">
            <span className="detail-label">
              Transport Operator
            </span>
            <span className="detail-value operator">
              PMPML Pune Depot
            </span>
          </div>

        </section>

        {/* Logout */}
        <button className="logout-button" type="button">
          <span className="material-symbols-outlined">
            logout
          </span>
          Log Out
        </button>

      </div>

      {/* Bottom Navigation */}
      <nav className="bottom-navigation">

        <a href="#dashboard" className="nav-link">
          <span className="material-symbols-outlined">
            dashboard
          </span>
          <span>Dashboard</span>
        </a>

        <a href="#route" className="nav-link">
          <span className="material-symbols-outlined">
            alt_route
          </span>
          <span>Route</span>
        </a>

        <a href="#sync" className="nav-link">
          <span className="material-symbols-outlined">
            sync
          </span>
          <span>Sync Status</span>
        </a>

        <a
          href="#profile"
          className="nav-link active"
          aria-current="page"
        >
          <span className="active-icon">
            <span className="material-symbols-outlined">
              person
            </span>
          </span>
          <span>Profile</span>
        </a>

      </nav>
    </div>
  );
}
