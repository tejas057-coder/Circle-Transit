import transitLogo from '../assets/transitpulse-logo.png';

/* Shared constants and mock trip data for the Driver app */
export const TRANSIT_LOGO_URL = transitLogo;

// Sample assigned trip shown on the Driver Dashboard (replace with backend API later)
export const DEFAULT_ASSIGNED_TRIP = {
  operatorName: 'PMPML',
  driverName: 'Ramesh Kulkarni',
  defaultDriverId: 'DRV-4082',
  defaultBusLabel: 'Bus 101',
  routeShortCode: 'R-101',
  routeCode: 'Route R-101',
  vehicleNumber: 'MH-12-PQ-4582',
  corridor: 'Swargate → Shivajinagar',
  departureTime: '10:30 AM',
  arrivalTime: '11:05 AM',
  distanceText: '8.4 km',
  totalStops: 12,
  scheduleSummary: 'Departs 10:30 AM • 12 stops • 8.4 km',
};

// Ordered stop list shown on the Assigned Route screen
export const ASSIGNED_ROUTE_STOPS = [
  { id: '1', name: '1. Swargate Bus Stand (Start)', time: '10:30 AM' },
  { id: '2', name: '2. Tilak Road Junction', time: '10:38 AM' },
  { id: '3', name: '3. Alka Talkies Chowk', time: '10:44 AM' },
  { id: '4', name: '4. Deccan Gymkhana', time: '10:49 AM' },
  { id: '12', name: '12. Shivajinagar Station (End)', time: '11:05 AM' },
];

// Active trip timeline stops shown on the Route & Trip Progress screen
export const TRIP_PROGRESS_STOPS = [
  {
    id: '1',
    name: 'Swargate Bus Stand',
    time: '10:30 AM',
    status: 'completed',
    connectorColor: 'green',
  },
  {
    id: '2',
    name: 'Tilak Road Junction',
    time: '10:39 AM',
    status: 'completed',
    connectorColor: 'blue',
  },
  {
    id: '3',
    name: 'Alka Talkies Chowk',
    time: 'Current',
    status: 'current',
    connectorColor: 'gray',
  },
  {
    id: '4',
    name: 'Next: Deccan Gymkhana',
    time: '10:52 AM',
    status: 'next',
    connectorColor: 'gray',
  },
  {
    id: '5',
    name: 'Shivajinagar Station',
    time: '11:04 AM',
    status: 'upcoming',
    connectorColor: 'none',
  },
];

// Trip telemetry summary shown on the End Trip Confirmation & Completion screens
export const END_TRIP_SUMMARY = {
  startEndTime: '10:30 AM – 11:04 AM',
  duration: '34 min 18 sec',
  distance: '8.4 km',
  completedStops: '12 of 12',
  stopsFraction: '12 / 12',
  gpsCollected: '412 records',
  gpsPointsLabel: '412 points',
  synchronized: '384 records',
  pendingOffline: '28 records',
  syncSummary: '384 synced • 28 pending',
  pendingCount: 28,
};
