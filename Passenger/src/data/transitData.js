/* Shared constants and simple mock data for the Passenger app */

export const TRANSIT_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDLYTTU3XZvg8IcNa2EWELV9RtMw6ETAyvItcUgr4R3rS4_AzQ7uOwa_yxXuyiMa21OZjvhwQZcOg5ov_5xGc4i-RdBAPEpEAAtGCVjM1KMxRLlaZnX_HPZrF9yW0Lw8wDWRmQAiClZt-K5IRNuNnQj1yGtZgxEG4LgdjvdRpFUlhznvIklSoYYMnSOhyfgoC_5udK3H190NcN9eprtjPRJCQv7NIgPeu2bXoCvXs-arU_CAWT5A4WW5qo';

export const MANUAL_NAGPUR_STOPS = [
  'Liberty Chowk',
  'Morris College T-Point',
  'Jhansi Rani Chowk',
  'Ajni Chowk',
];

export const HEADER_LOCATIONS = [
  'Liberty Chowk, Nagpur',
  'Morris College T-Point, Nagpur',
  'Jhansi Rani Chowk, Nagpur',
  'Ajni Chowk, Nagpur',
];

export const DETAILED_HEADER_LOCATIONS = [
  {
    short: 'Liberty Chowk, Nagpur',
    full: 'Liberty Chowk, Civil Lines, Nagpur, Maharashtra. Pin-440001 (India)',
    lat: 21.1498,
    lng: 79.0806,
  },
  {
    short: 'Morris College T-Point, Nagpur',
    full: 'Morris College T-Point, Sitabuldi, Nagpur, Maharashtra. Pin-440012 (India)',
    lat: 21.1462,
    lng: 79.0812,
  },
  {
    short: 'Jhansi Rani Chowk, Nagpur',
    full: 'Jhansi Rani Chowk, Sitabuldi, Nagpur, Maharashtra. Pin-440012 (India)',
    lat: 21.1436,
    lng: 79.0793,
  },
  {
    short: 'Ajni Chowk, Nagpur',
    full: 'Ajni Chowk, Wardha Road, Nagpur, Maharashtra. Pin-440015 (India)',
    lat: 21.1235,
    lng: 79.0748,
  },
];

export const MAP_NEARBY_STOPS = [
  {
    id: 'liberty',
    shortLabel: 'Liberty',
    name: 'Liberty Chowk',
    distance: '0.14 km',
    pinColorClass: 'teal',
    lat: 21.1505,
    lng: 79.0789,
  },
  {
    id: 'zeromile',
    shortLabel: 'Zero Mile',
    name: 'Zero Mile Chowk',
    distance: '0.29 km',
    pinColorClass: 'blue',
    lat: 21.1497,
    lng: 79.0825,
  },
  {
    id: 'morris',
    shortLabel: 'Morris',
    name: 'Morris College T-Point',
    distance: '0.42 km',
    pinColorClass: 'blue',
    lat: 21.1462,
    lng: 79.0812,
  },
  {
    id: 'kasturchand',
    shortLabel: 'Kasturchand',
    name: 'Kasturchand Park',
    distance: '0.68 km',
    pinColorClass: 'teal',
    lat: 21.1536,
    lng: 79.0835,
  },
];

export const NAGPUR_STOPS_LIST = [
  'Koradi Naka',
  'Liberty Chowk',
  'Zero Mile Chowk',
  'Morris College T-Point',
  'Kasturchand Park',
  'Liberty Square',
  'Indora Chowk',
  'Automotive Chowk',
  'Khaire Village',
  'Ajni Chowk',
  'Airport Metro Station',
  'Jamtha',
  'Jhansi Rani Chowk',
  'Dharampeth',
  'YCCE College',
  'Hingna Gaon',
];

export const POPULAR_DESTINATIONS = [
  'Morris College T-Point',
  'Jamtha',
  'YCCE College',
  'Automotive Chowk',
];

export const NEARBY_STOPS_HOME = [
  {
    id: 'liberty',
    name: 'Liberty Chowk',
    distanceText: '140 m • 2 min walk',
    routeBadge: 'R1 • 4 min',
    badgeStatus: 'active',
  },
  {
    id: 'zero-mile',
    name: 'Zero Mile Chowk',
    distanceText: '290 m • 4 min walk',
    routeBadge: 'R1 • 7 min',
    badgeStatus: 'active',
  },
  {
    id: 'morris',
    name: 'Morris College T-Point',
    distanceText: '420 m • 5 min walk',
    routeBadge: 'R4 • 9 min',
    badgeStatus: 'delayed',
  },
];

export const POPULAR_ROUTES = [
  {
    id: '1',
    label: 'Route 1',
    pathText: 'Koradi Naka → Morris College',
    badgeClass: 'route-badge-1',
  },
  {
    id: '2',
    label: 'Route 2',
    pathText: 'Liberty Square → Khaire Village',
    badgeClass: 'route-badge-2',
  },
  {
    id: '4',
    label: 'Route 4',
    pathText: 'Morris College → Jamtha',
    badgeClass: 'route-badge-4',
  },
  {
    id: '5',
    label: 'Route 5',
    pathText: 'Jhansi Rani → Hingna Gaon',
    badgeClass: 'route-badge-5',
  },
];

/* Detailed route lines, stops, and live buses for the Live Bus Tracking page */
export const LIVE_ROUTES_DATA = {
  '1': {
    id: '1',
    label: 'Route 1',
    corridor: 'Koradi Naka → Morris College T-Point',
    color: '#2563EB',
    badgeClass: 'route-badge-1',
    freshnessText: 'Route 1 Live • 3 buses',
    livePillText: '3 Live',
    statusType: 'active',
    stops: [
      { name: 'Koradi Naka', lat: 21.182, lng: 79.076 },
      { name: 'Nelson Chowk', lat: 21.164, lng: 79.078 },
      { name: 'Kasturchand Park', lat: 21.1536, lng: 79.0835 },
      { name: 'Liberty Chowk', lat: 21.1505, lng: 79.0789 },
      { name: 'Morris College T-Point', lat: 21.1462, lng: 79.0812 },
    ],
    buses: [
      {
        id: '1a',
        code: 'NMC-104',
        statusText: 'At Liberty Chowk • Next: Kasturchand Park',
        etaMinutes: '4 min',
        status: 'active',
        directionIcon: 'south',
        lat: 21.1518,
        lng: 79.0802,
      },
      {
        id: '1b',
        code: 'NMC-108',
        statusText: 'At Mankapur Ring Rd • Next: Nelson Chowk',
        etaMinutes: '11 min',
        status: 'active',
        directionIcon: 'south',
        lat: 21.1695,
        lng: 79.0772,
      },
      {
        id: '1c',
        code: 'NMC-112',
        statusText: 'At Koradi Naka • Next: Mankapur',
        etaMinutes: '18 min',
        status: 'active',
        directionIcon: 'south',
        lat: 21.1795,
        lng: 79.0764,
      },
    ],
  },
  '2': {
    id: '2',
    label: 'Route 2',
    corridor: 'Liberty Square → Khaire Village',
    color: '#7C3AED',
    badgeClass: 'route-badge-2',
    freshnessText: 'Route 2 Live • 3 buses',
    livePillText: '2 Live • 1 Off',
    statusType: 'active',
    stops: [
      { name: 'Liberty Square', lat: 21.1505, lng: 79.0789 },
      { name: 'Kasturchand Park', lat: 21.1536, lng: 79.0835 },
      { name: 'Indora Chowk', lat: 21.168, lng: 79.101 },
      { name: 'Automotive Chowk', lat: 21.178, lng: 79.118 },
      { name: 'Khaire Village', lat: 21.189, lng: 79.132 },
    ],
    buses: [
      {
        id: '2a',
        code: 'NMC-201',
        statusText: 'At Kasturchand Park • Next: Indora Chowk',
        etaMinutes: '5 min',
        status: 'active',
        directionIcon: 'north_east',
        lat: 21.1545,
        lng: 79.085,
      },
      {
        id: '2b',
        code: 'NMC-203',
        statusText: 'Last known: Indora Chowk • Signal lost',
        etaMinutes: '--',
        status: 'offline',
        directionIcon: '',
        lat: 21.168,
        lng: 79.101,
      },
      {
        id: '2c',
        code: 'NMC-209',
        statusText: 'At Automotive Chowk • Next: Khaire Village',
        etaMinutes: '14 min',
        status: 'active',
        directionIcon: 'north_east',
        lat: 21.1785,
        lng: 79.1188,
      },
    ],
  },
  '4': {
    id: '4',
    label: 'Route 4',
    corridor: 'Morris College T-Point → Jamtha',
    color: '#EA580C',
    badgeClass: 'route-badge-4',
    freshnessText: 'Route 4 Live • 3 buses',
    livePillText: '3 Available',
    statusType: 'delayed',
    stops: [
      { name: 'Morris College T-Point', lat: 21.1462, lng: 79.0812 },
      { name: 'Lokmat Chowk', lat: 21.1375, lng: 79.0785 },
      { name: 'Ajni Chowk', lat: 21.1235, lng: 79.0748 },
      { name: 'Airport Metro Station', lat: 21.092, lng: 79.062 },
      { name: 'Jamtha', lat: 21.052, lng: 79.048 },
    ],
    buses: [
      {
        id: '4a',
        code: 'NMC-402',
        statusText: 'At Morris College • Next: Lokmat Chowk',
        etaMinutes: '3 min',
        status: 'active',
        directionIcon: 'south',
        lat: 21.1435,
        lng: 79.0804,
      },
      {
        id: '4b',
        code: 'NMC-408',
        statusText: 'At Lokmat Chowk (+3m) • Next: Ajni Chowk',
        etaMinutes: '9 min',
        status: 'delayed',
        directionIcon: 'south',
        lat: 21.132,
        lng: 79.077,
      },
      {
        id: '4c',
        code: 'NMC-415',
        statusText: 'At Airport Metro • Next: Jamtha',
        etaMinutes: '16 min',
        status: 'active',
        directionIcon: 'south',
        lat: 21.092,
        lng: 79.062,
      },
    ],
  },
  '5': {
    id: '5',
    label: 'Route 5',
    corridor: 'Jhansi Rani Chowk → Hingna Gaon',
    color: '#0D9488',
    badgeClass: 'route-badge-5',
    freshnessText: 'Route 5 Live • 3 buses',
    livePillText: '3 Live',
    statusType: 'active',
    stops: [
      { name: 'Jhansi Rani Chowk', lat: 21.1436, lng: 79.0793 },
      { name: 'Shankar Nagar Square', lat: 21.138, lng: 79.065 },
      { name: 'Dharampeth', lat: 21.1415, lng: 79.059 },
      { name: 'YCCE College', lat: 21.106, lng: 79.004 },
      { name: 'Hingna Gaon', lat: 21.095, lng: 78.985 },
    ],
    buses: [
      {
        id: '5a',
        code: 'NMC-504',
        statusText: 'At Jhansi Rani Chowk • Next: Shankar Nagar',
        etaMinutes: '2 min',
        status: 'teal',
        directionIcon: 'south_west',
        lat: 21.1415,
        lng: 79.073,
      },
      {
        id: '5b',
        code: 'NMC-512',
        statusText: 'At Shankar Nagar Square • Next: Dharampeth',
        etaMinutes: '6 min',
        status: 'teal',
        directionIcon: 'south_west',
        lat: 21.138,
        lng: 79.065,
      },
      {
        id: '5c',
        code: 'NMC-519',
        statusText: 'At YCCE College • Next: Hingna Gaon',
        etaMinutes: '15 min',
        status: 'teal',
        directionIcon: 'south_west',
        lat: 21.106,
        lng: 79.004,
      },
    ],
  },
};

/* Match a From/To search query to one of our Nagpur routes */
export function findMatchingRouteId(fromStop, toStop) {
  const combined = ((fromStop || '') + ' ' + (toStop || '')).toLowerCase();

  if (
    combined.includes('jamtha') ||
    combined.includes('ajni') ||
    combined.includes('airport')
  ) {
    return '4';
  }

  if (
    combined.includes('hingna') ||
    combined.includes('ycce') ||
    combined.includes('dharampeth') ||
    combined.includes('jhansi')
  ) {
    return '5';
  }

  if (
    combined.includes('khaire') ||
    combined.includes('automotive') ||
    combined.includes('indora') ||
    combined.includes('liberty square')
  ) {
    return '2';
  }

  return '1';
}

/* Complete ordered stop lists and bus positions for the Bus Route Details page */
export const ROUTE_DETAILS_DATA = {
  '1': {
    id: '1',
    color: '#2563EB',
    badgeClass: 'route-badge-1',
    duration: '~42 min',
    defaultBusId: 'NMC-104',
    defaultStatus: 'Live',
    stops: [
      'Koradi Naka',
      'Wox Cooler',
      'Farid Nagar',
      'Railway Crossing 1',
      'Faras Chowk',
      'Mankapur Ring Road',
      'Indoor Stadium Mankapur',
      'Nelson Chowk',
      'Pagal Khana Chowk',
      'Sardar Chhaoni Chowk',
      'Sadar Anjuman',
      'Moti Mahal',
      'Liberty Chowk',
      'Kasturchand Park',
      'RBI Chowk',
      'Zero Mile Chowk',
      'Morris College T-Point',
    ],
    busPositions: {
      'NMC-104': { index: 12, status: 'Live' },
      'NMC-108': { index: 5, status: 'Live' },
      'NMC-112': { index: 0, status: 'Live' },
    },
  },
  '2': {
    id: '2',
    color: '#7C3AED',
    badgeClass: 'route-badge-2',
    duration: '~50 min',
    defaultBusId: 'NMC-201',
    defaultStatus: 'Live',
    stops: [
      'Liberty Square',
      'LIC Chowk',
      'Gaddigodam',
      'Gurudwara, Kamptee Road',
      'Sai Mandir, Clark Town',
      'Kadvi Chowk',
      'Bezonbagh',
      '10 No. Puliya',
      'Indora Chowk',
      'Lal Godam',
      'Teka Naka',
      'Automotive Chowk',
      'Pioli Nadi',
      'Uppalwadi',
      'Khasara Naka No. 2',
      'Bhilgaon',
      'Naglok',
      'Suman Vihar, Bhilgaon',
      'Kapilansh Chowk',
      'Khaire Village',
    ],
    busPositions: {
      'NMC-201': { index: 2, status: 'Live' },
      'NMC-203': { index: 8, status: 'Offline' },
      'NMC-209': { index: 11, status: 'Live' },
    },
  },
  '4': {
    id: '4',
    color: '#EA580C',
    badgeClass: 'route-badge-4',
    duration: '~65 min',
    defaultBusId: 'NMC-408',
    defaultStatus: 'Delayed (+3m)',
    stops: [
      'Morris College T-Point',
      'Moonlight',
      'Panchasheel Chowk',
      'Dhantoli',
      'Lokmat Chowk',
      'The Hitavada',
      'Rahate Colony',
      'Central Jail Quarters',
      'Ajni Chowk',
      'Ajni Metro Station',
      'Sai Mandir',
      'Chhatrapati Shivaji Maharaj Chowk',
      'Snehnagar',
      'Jaiprakash Nagar',
      'Rajiv Nagar',
      'Somalwada Chowk',
      'Ujjwal Nagar',
      'Sonegaon Police Station',
      'Airport Metro Station',
      'Babulkheda',
      'Shivangaon Phata',
      'Chinchbhavan Chowk',
      'New Airport Metro Station',
      'Khapri Naka',
      'Tirupati Hotel',
      'Khapri Phata',
      'Parsodi',
      'Empress Palace',
      'Gavshimanapur',
      'Sahara City',
      'Jamtha',
    ],
    busPositions: {
      'NMC-402': { index: 0, status: 'Live' },
      'NMC-408': { index: 4, status: 'Delayed (+3m)' },
      'NMC-415': { index: 18, status: 'Live' },
    },
  },
  '5': {
    id: '5',
    color: '#0D9488',
    badgeClass: 'route-badge-5',
    duration: '~55 min',
    defaultBusId: 'NMC-512',
    defaultStatus: 'Live',
    stops: [
      'Jhansi Rani Chowk',
      'University Library',
      'Institute of Engineers',
      'Dharampeth',
      'Shankar Nagar Square',
      'LAD College',
      'NIT Swimming Pool',
      'Ambazari T-Point',
      'Dharampeth College',
      'Subhash Nagar',
      'Hingna T-Point',
      'Yashoda Nagar',
      'Vasudev Nagar',
      'Hingna Naka',
      'Balaji Nagar',
      'Mahindra Colony',
      'Lokmanya Nagar',
      'IC Chowk',
      'Electronic Zone Chowk',
      'Rajiv Nagar',
      'YCCE College',
      'Wanadongri',
      'Mahajan Wadi',
      'Ginning Press',
      'Hingna Raipur',
      'Hingna Gaon',
    ],
    busPositions: {
      'NMC-504': { index: 0, status: 'Live' },
      'NMC-512': { index: 4, status: 'Live' },
      'NMC-519': { index: 20, status: 'Live' },
    },
  },
};
