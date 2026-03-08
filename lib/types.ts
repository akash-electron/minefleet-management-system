// Fleet Management Types

export interface Truck {
  id: string;
  name: string;
  registrationNumber: string;
  capacity: number;
  currentLoad: number;
  status: 'active' | 'idle' | 'maintenance' | 'offline';
  driver: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  totalTrips: number;
  efficiency: number;
  fuelConsumption: number;
  lastMaintenance: string;
  nextMaintenance: string;
}

export interface Trip {
  id: string;
  truckId: string;
  truckName: string;
  startLocation: string;
  endLocation: string;
  distance: number;
  duration: number;
  status: 'completed' | 'in-progress' | 'scheduled';
  startTime: string;
  endTime?: string;
  tonnage: number;
  cost: number;
  fuel: number;
}

export interface TollTransaction {
  id: string;
  truckId: string;
  truckName: string;
  tollGate: string;
  date: string;
  amount: number;
  type: 'gate' | 'vignette' | 'special';
  status: 'paid' | 'pending' | 'disputed';
  transactionId: string;
}

export interface Alert {
  id: string;
  truckId: string;
  truckName: string;
  type: 'maintenance' | 'efficiency' | 'fuel' | 'location' | 'safety';
  severity: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: string;
  resolved: boolean;
}

export interface Driver {
  id: string;
  name: string;
  licenseNumber: string;
  totalTrips: number;
  totalDistance: number;
  averageEfficiency: number;
  safetyScore: number;
  yearsExperience: number;
}

export interface CompanyMetrics {
  totalFleetSize: number;
  activeVehicles: number;
  totalDistance: number;
  totalCost: number;
  averageEfficiency: number;
  avgFuelConsumption: number;
  onTimeDeliveryRate: number;
}

export interface AnalyticsData {
  date: string;
  distance: number;
  cost: number;
  efficiency: number;
  fuel: number;
  trips: number;
}

export interface CostBreakdown {
  category: string;
  amount: number;
  percentage: number;
}
