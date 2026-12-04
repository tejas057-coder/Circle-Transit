
# 🚌 TransitPulse

### Smart Real-Time Public Bus Tracking & ETA System

**Track Smarter. Travel Better. Stay Connected.**

![Status](https://img.shields.io/badge/Status-In%20Development-orange)
![Hackathon](https://img.shields.io/badge/CMR-Hackfest%204.0-blue)
![Team](https://img.shields.io/badge/Team-CirQle-green)

---

## 📌 Overview

TransitPulse is an offline-first public transportation platform designed to provide real-time bus tracking, intelligent ETA prediction, journey planning, and centralized fleet management.

It addresses unreliable bus tracking, network interruptions, inaccurate arrival predictions, and excessive passenger waiting times.

## 🚀 Key Features

### 👤 Passenger App
- Live bus tracking and nearby bus stops.
- Traffic-aware ETA prediction.
- Route information and journey planning.
- Last-known bus location during network interruptions.
- Destination arrival notifications.

### 🚌 Driver App
- Background GPS tracking.
- Offline location storage using SQLite.
- Automatic synchronization upon reconnection.
- Trip and route management.

### 📊 Admin Dashboard
- Centralized fleet monitoring.
- Live and offline bus status.
- Bus, driver, and route management.
- Trip analytics and delay monitoring.

## 💡 Core Innovation

- **Offline-First GPS:** Records location without internet connectivity.
- **Auto-Synchronization:** Uploads stored records when connectivity returns.
- **Last-Known Awareness:** Displays the latest available location with timestamps.
- **Intelligent ETA:** Uses route distance, speed, and available traffic data.
- **Unified Fleet Visibility:** Connects passengers, drivers, and transport authorities.

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Driver App] --> B[GPS Tracking]
    B --> C{Internet Available?}
    C -->|No| D[SQLite Storage]
    C -->|Yes| E[Backend Server]
    D -->|Auto Sync| E
    E --> F[(Database)]
    E --> G[ETA Engine]
    G --> H[Passenger App]
    E --> H
    E --> I[Admin Dashboard]
```

## 🛠️ Proposed Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js, Tailwind CSS |
| Mobile | Capacitor, Android |
| Backend | Node.js, Express.js |
| Database | Supabase, PostgreSQL, PostGIS |
| Offline Storage | SQLite |
| Real-Time Updates | WebSockets |
| Maps & Routing | Leaflet, OpenStreetMap, OSRM |
| Machine Learning | Scikit-learn, XGBoost |

## 🎯 Project Objectives

- Reduce passenger waiting time.
- Improve public transportation reliability.
- Enable connectivity-resilient GPS tracking.
- Improve fleet management efficiency.
- Promote smart and sustainable urban mobility.

## 🏆 Hackathon Details

| Field | Details |
|---|---|
| Project | TransitPulse |
| Team | CirQle |
| Event | CMR Hackfest 4.0 |
| Problem Statement | 37 |
| Domain | Transportation & Logistics |
| Status | Under Development |

---

<div align="center">

### Developed by Team CirQle

**Building smarter, connected, and reliable public transportation.**

⭐ Star this repository if you find this project useful!

</div>
