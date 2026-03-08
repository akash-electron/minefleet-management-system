import {
  Truck,
  Trip,
  TollTransaction,
  Alert,
  Driver,
  AnalyticsData,
  CostBreakdown,
} from './types';

// Indian mining regions coordinates
const indianMiningRegions = {
  jharkhand: { name: 'Jharkhand', center: { lat: 23.6, lng: 85.3 }, range: 2 },
  odisha: { name: 'Odisha', center: { lat: 20.9, lng: 85.1 }, range: 2 },
  chhattisgarh: { name: 'Chhattisgarh', center: { lat: 21.9, lng: 81.6 }, range: 2 },
  rajasthan: { name: 'Rajasthan', center: { lat: 27.0, lng: 74.2 }, range: 3 },
};

// Indian vehicle registration numbers by state
const indianRegistrationNumbers = [
  // Jharkhand (JH)
  'JH05AB4521', 'JH07CD8834', 'JH12EF1123', 'JH14GH9001', 'JH03JK5522',
  'JH08LM4411', 'JH09NO6734', 'JH11PQ2298', 'JH06RS5601', 'JH10TU7823',
  // Odisha (OD)
  'OD09CD8834', 'OD12EF1123', 'OD14GH9001', 'OD03JK5522', 'OD08LM4411',
  'OD07NO6734', 'OD11PQ2298', 'OD06RS5601', 'OD10TU7823', 'OD05VW4456',
  // Chhattisgarh (CG)
  'CG12EF1123', 'CG14GH9001', 'CG03JK5522', 'CG08LM4411', 'CG09NO6734',
  'CG11PQ2298', 'CG06RS5601', 'CG10TU7823', 'CG05VW4456', 'CG13XY8912',
  // Rajasthan (RJ)
  'RJ14GH9001', 'RJ03JK5522', 'RJ08LM4411', 'RJ09NO6734', 'RJ11PQ2298',
  'RJ06RS5601', 'RJ10TU7823', 'RJ05VW4456', 'RJ13XY8912', 'RJ02ZA3345',
  // Additional registrations
  'JH15BC7654', 'OD16DE2109', 'CG17FG5678', 'RJ18HI9012', 'JH04IJ3456',
  'OD13KL7890', 'CG01MN2345', 'RJ07OP6789', 'JH19QR0123', 'OD20ST4567',
];

// Indian driver names
const indianDriverNames = [
  'Rajesh Kumar', 'Amit Sharma', 'Ravi Yadav', 'Sunil Patel', 'Manoj Singh',
  'Arjun Verma', 'Deepak Mishra', 'Sanjay Gupta', 'Vikram Reddy', 'Pradeep Rao',
  'Anil Kumar', 'Harish Kumar', 'Rohit Sharma', 'Ashok Verma', 'Karan Singh',
  'Naveen Kumar', 'Sandeep Yadav', 'Rajendra Patel', 'Mahesh Singh', 'Akshay Verma',
  'Dinesh Kumar', 'Ramesh Sharma', 'Vinay Yadav', 'Mukesh Patel', 'Nitin Singh',
  'Pawan Verma', 'Shailesh Mishra', 'Devendra Gupta', 'Yogesh Reddy', 'Jaswant Rao',
  'Surendra Kumar', 'Kamal Kumar', 'Brijesh Sharma', 'Chander Yadav', 'Daljit Patel',
  'Eshwar Singh', 'Faisal Verma', 'Gaurav Mishra', 'Harsh Gupta', 'Imran Reddy',
  'Jaishankar Rao', 'Kailash Kumar', 'Lakshman Sharma', 'Mayank Yadav', 'Neeraj Patel',
  'Omkar Singh', 'Prakash Verma', 'Qudsiya Khan', 'Rajpal Mishra', 'Saurabh Gupta',
];

// Toll plazas in Indian mining regions
const tollPlazas = [
  'Ranchi Toll Plaza',
  'Angul Toll Gate',
  'Sambalpur Toll Plaza',
  'Raipur Toll Gate',
  'Dhanbad Expressway Toll',
  'Jamshedpur Toll Plaza',
  'Visakhapatnam Ring Road Toll',
  'Chhindwara Toll Gate',
  'Jabalpur Toll Plaza',
  'Gwalior Toll Gate',
  'Agra Toll Plaza',
  'Rajasthan State Highway Toll',
  'Bilaspur Toll Gate',
  'Durg Toll Plaza',
  'Bokaro Toll Gate',
];

// Helper function to generate random location in Indian mining region
function getRandomLocationInRegion(region: typeof indianMiningRegions[keyof typeof indianMiningRegions]) {
  const lat = region.center.lat + (Math.random() - 0.5) * region.range;
  const lng = region.center.lng + (Math.random() - 0.5) * region.range;
  return { lat, lng };
}

// Real-time truck state with simulation data
const truckSimulationState: Record<string, { speed: number; fuel: number; lastUpdate: number }> = {};

// Generate 50 trucks for Indian fleet
function generateIndianTrucks(): Truck[] {
  const regions = Object.values(indianMiningRegions);
  const trucks: Truck[] = [];
  const statuses: Array<'active' | 'idle' | 'maintenance' | 'offline'> = ['active', 'idle', 'maintenance', 'offline'];
  
  for (let i = 0; i < 50; i++) {
    const region = regions[Math.floor(Math.random() * regions.length)];
    const regNum = indianRegistrationNumbers[i % indianRegistrationNumbers.length];
    const driverName = indianDriverNames[i % indianDriverNames.length];
    const status = i < 30 ? 'active' : i < 40 ? 'idle' : i < 47 ? 'maintenance' : 'offline';
    const location = getRandomLocationInRegion(region);
    
    // Initialize simulation state
    truckSimulationState[`truck-${String(i + 1).padStart(3, '0')}`] = {
      speed: status === 'active' ? Math.random() * 80 + 20 : 0,
      fuel: Math.random() * 40 + 30,
      lastUpdate: Date.now(),
    };
    
    trucks.push({
      id: `truck-${String(i + 1).padStart(3, '0')}`,
      name: `Tata LPT 2518`, // Common truck model in India
      registrationNumber: regNum,
      capacity: Math.random() * 10 + 20,
      currentLoad: Math.random() * 15 + 8,
      status: status as 'active' | 'idle' | 'maintenance' | 'offline',
      driver: driverName,
      location: {
        lat: location.lat,
        lng: location.lng,
        address: `${region.name} Mining Area`,
      },
      totalTrips: Math.floor(Math.random() * 150) + 50,
      efficiency: Math.floor(Math.random() * 20) + 80,
      fuelConsumption: parseFloat((Math.random() * 2 + 4).toFixed(1)),
      lastMaintenance: `2025-0${Math.floor(Math.random() * 2) + 1}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
      nextMaintenance: `2025-0${Math.floor(Math.random() * 2) + 4}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
    });
  }
  
  return trucks;
}

export const mockTrucks: Truck[] = generateIndianTrucks();

export const mockTrips: Trip[] = [
  {
    id: 'trip-001',
    truckId: 'truck-001',
    truckName: 'Tata LPT 2518',
    startLocation: 'Ranchi Mining Terminal',
    endLocation: 'Kolkata Port',
    distance: 345,
    duration: 8.5,
    status: 'completed',
    startTime: '2025-02-20T08:00:00',
    endTime: '2025-02-20T16:30:00',
    tonnage: 18,
    cost: 24500,
    fuel: 23.5,
  },
  {
    id: 'trip-002',
    truckId: 'truck-002',
    truckName: 'Tata LPT 2518',
    startLocation: 'Jamshedpur Industrial',
    endLocation: 'Chennai Distribution',
    distance: 1280,
    duration: 20.5,
    status: 'in-progress',
    startTime: '2025-02-19T06:00:00',
    tonnage: 22,
    cost: 54200,
    fuel: 78.3,
  },
  {
    id: 'trip-003',
    truckId: 'truck-003',
    truckName: 'Tata LPT 2518',
    startLocation: 'Dhanbad Mining Area',
    endLocation: 'Ranchi Depot',
    distance: 95,
    duration: 2.2,
    status: 'completed',
    startTime: '2025-02-20T15:00:00',
    endTime: '2025-02-20T17:12:00',
    tonnage: 16,
    cost: 4800,
    fuel: 6.3,
  },
  {
    id: 'trip-004',
    truckId: 'truck-004',
    truckName: 'Tata LPT 2518',
    startLocation: 'Sambalpur Terminal',
    endLocation: 'Bhubaneswar Distribution',
    distance: 287,
    duration: 6.8,
    status: 'scheduled',
    startTime: '2025-02-21T08:00:00',
    tonnage: 15,
    cost: 12800,
    fuel: 18.6,
  },
  {
    id: 'trip-005',
    truckId: 'truck-005',
    truckName: 'Tata LPT 2518',
    startLocation: 'Raipur Mining Hub',
    endLocation: 'Nagpur Industrial',
    distance: 234,
    duration: 5.2,
    status: 'completed',
    startTime: '2025-02-20T07:00:00',
    endTime: '2025-02-20T12:12:00',
    tonnage: 14,
    cost: 9800,
    fuel: 14.1,
  },
];

export const mockTollTransactions: TollTransaction[] = [
  {
    id: 'toll-001',
    truckId: 'truck-001',
    truckName: 'Tata LPT 2518',
    tollGate: 'Ranchi Toll Plaza',
    date: '2025-02-20',
    amount: 450,
    type: 'gate',
    status: 'paid',
    transactionId: 'TXN-001-20250220',
  },
  {
    id: 'toll-002',
    truckId: 'truck-002',
    truckName: 'Tata LPT 2518',
    tollGate: 'Angul Toll Gate',
    date: '2025-02-20',
    amount: 350,
    type: 'gate',
    status: 'paid',
    transactionId: 'TXN-002-20250220',
  },
  {
    id: 'toll-003',
    truckId: 'truck-003',
    truckName: 'Tata LPT 2518',
    tollGate: 'Sambalpur Toll Plaza',
    date: '2025-02-20',
    amount: 550,
    type: 'vignette',
    status: 'paid',
    transactionId: 'TXN-003-20250220',
  },
  {
    id: 'toll-004',
    truckId: 'truck-004',
    truckName: 'Tata LPT 2518',
    tollGate: 'Raipur Toll Gate',
    date: '2025-02-20',
    amount: 475,
    type: 'gate',
    status: 'pending',
    transactionId: 'TXN-004-20250220',
  },
  {
    id: 'toll-005',
    truckId: 'truck-005',
    truckName: 'Tata LPT 2518',
    tollGate: 'Dhanbad Expressway Toll',
    date: '2025-02-19',
    amount: 425,
    type: 'gate',
    status: 'paid',
    transactionId: 'TXN-005-20250219',
  },
  {
    id: 'toll-006',
    truckId: 'truck-006',
    truckName: 'Tata LPT 2518',
    tollGate: 'Jamshedpur Toll Plaza',
    date: '2025-02-18',
    amount: 500,
    type: 'gate',
    status: 'disputed',
    transactionId: 'TXN-006-20250218',
  },
];

export const mockAlerts: Alert[] = [
  {
    id: 'alert-001',
    truckId: 'truck-005',
    truckName: 'DAF XF',
    type: 'maintenance',
    severity: 'critical',
    message: 'Scheduled maintenance overdue',
    timestamp: '2025-02-20T10:30:00',
    resolved: false,
  },
  {
    id: 'alert-002',
    truckId: 'truck-003',
    truckName: 'MAN TGX',
    type: 'fuel',
    severity: 'warning',
    message: 'Fuel consumption above average',
    timestamp: '2025-02-20T09:15:00',
    resolved: false,
  },
  {
    id: 'alert-003',
    truckId: 'truck-001',
    truckName: 'Volvo FH16',
    type: 'efficiency',
    severity: 'info',
    message: 'Weekly efficiency report ready',
    timestamp: '2025-02-20T08:00:00',
    resolved: true,
  },
  {
    id: 'alert-004',
    truckId: 'truck-004',
    truckName: 'Iveco Stralis',
    type: 'location',
    severity: 'warning',
    message: 'Vehicle off route',
    timestamp: '2025-02-20T07:45:00',
    resolved: true,
  },
  {
    id: 'alert-005',
    truckId: 'truck-002',
    truckName: 'Scania R440',
    type: 'safety',
    severity: 'critical',
    message: 'Harsh acceleration detected',
    timestamp: '2025-02-20T06:30:00',
    resolved: false,
  },
];

// Generate drivers using Indian names
function generateIndianDrivers(): Driver[] {
  const drivers: Driver[] = [];
  
  for (let i = 0; i < indianDriverNames.length; i++) {
    drivers.push({
      id: `driver-${String(i + 1).padStart(3, '0')}`,
      name: indianDriverNames[i],
      licenseNumber: `DL-${String(i + 1).padStart(3, '0')}-IND`,
      totalTrips: Math.floor(Math.random() * 150) + 50,
      totalDistance: Math.floor(Math.random() * 150000) + 30000,
      averageEfficiency: Math.floor(Math.random() * 20) + 80,
      safetyScore: Math.floor(Math.random() * 15) + 85,
      yearsExperience: Math.floor(Math.random() * 20) + 3,
    });
  }
  
  return drivers;
}

export const mockDrivers: Driver[] = generateIndianDrivers();

export const mockAnalyticsData: AnalyticsData[] = [
  { date: '2025-02-14', distance: 4520, cost: 89000, efficiency: 86, fuel: 278, trips: 8 },
  { date: '2025-02-15', distance: 5210, cost: 102000, efficiency: 88, fuel: 305, trips: 9 },
  { date: '2025-02-16', distance: 4890, cost: 95600, efficiency: 87, fuel: 290, trips: 8 },
  { date: '2025-02-17', distance: 5640, cost: 111000, efficiency: 89, fuel: 325, trips: 10 },
  { date: '2025-02-18', distance: 4230, cost: 83400, efficiency: 85, fuel: 260, trips: 7 },
  { date: '2025-02-19', distance: 5890, cost: 115600, efficiency: 90, fuel: 340, trips: 11 },
  { date: '2025-02-20', distance: 5120, cost: 100500, efficiency: 88, fuel: 310, trips: 9 },
];

export const mockCostBreakdown: CostBreakdown[] = [
  { category: 'Fuel', amount: 4500000, percentage: 38 },
  { category: 'Tolls', amount: 1800000, percentage: 15 },
  { category: 'Maintenance', amount: 2200000, percentage: 19 },
  { category: 'Drivers', amount: 2800000, percentage: 24 },
  { category: 'Insurance', amount: 500000, percentage: 4 },
];

export function getCompanyMetrics() {
  return {
    totalFleetSize: mockTrucks.length,
    activeVehicles: mockTrucks.filter((t) => t.status === 'active').length,
    totalDistance: mockTrips.reduce((sum, trip) => sum + trip.distance, 0),
    totalCost: mockTrips.reduce((sum, trip) => sum + trip.cost, 0),
    averageEfficiency: Math.round(
      mockTrucks.reduce((sum, truck) => sum + truck.efficiency, 0) / mockTrucks.length
    ),
    avgFuelConsumption: parseFloat(
      (
        mockTrucks.reduce((sum, truck) => sum + truck.fuelConsumption, 0) /
        mockTrucks.length
      ).toFixed(2)
    ),
    onTimeDeliveryRate: 94,
  };
}

// Real-time simulation: Updates truck location, speed, and fuel every 5 seconds
export function simulateRealTimeUpdates() {
  setInterval(() => {
    mockTrucks.forEach((truck) => {
      if (truck.status === 'active') {
        const state = truckSimulationState[truck.id] || {
          speed: Math.random() * 80 + 20,
          fuel: Math.random() * 40 + 30,
          lastUpdate: Date.now(),
        };

        // Update location based on speed (simulate movement)
        const speedKmPerSec = (state.speed / 3600);
        const latChange = (Math.random() - 0.5) * 0.01 * speedKmPerSec;
        const lngChange = (Math.random() - 0.5) * 0.01 * speedKmPerSec;

        truck.location.lat += latChange;
        truck.location.lng += lngChange;

        // Simulate speed variations
        state.speed = Math.max(0, Math.min(100, state.speed + (Math.random() - 0.5) * 10));

        // Simulate fuel consumption (0.2 liters per km at average speed)
        state.fuel = Math.max(0, state.fuel - (state.speed / 100) * 0.1);

        // Refuel if below 20 liters
        if (state.fuel < 20) {
          state.fuel = 100;
        }

        truckSimulationState[truck.id] = state;
      }
    });
  }, 5000);
}

// Get simulated truck data with live updates
export function getLivetruckData(truckId: string) {
  const truck = mockTrucks.find((t) => t.id === truckId);
  if (!truck) return null;

  const state = truckSimulationState[truckId];
  return {
    ...truck,
    liveSpeed: state?.speed || 0,
    liveFuel: state?.fuel || truck.fuelConsumption * 10,
  };
}
