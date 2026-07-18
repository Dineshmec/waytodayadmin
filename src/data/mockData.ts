export type KycStatus = 'pending' | 'approved' | 'rejected';
export type EntityType = 'shipper' | 'transporter';
export type ShipmentStatus = 'pending' | 'assigned' | 'in-transit' | 'delivered' | 'cancelled';
export type DisputeType = 'Payment' | 'Delivery' | 'POD' | 'Weight';
export type DisputeStatus = 'open' | 'resolved' | 'escalated';
export type BookingType = 'FTL' | 'LTL' | 'Reefer' | 'Contract';
export type UserRole = 'Super Admin' | 'Ops' | 'Finance' | 'Support';
export type ReplacementStatus = 'requested' | 'assigned' | 'completed' | 'cancelled';

export interface KycRecord {
  id: string;
  name: string;
  type: EntityType;
  phone: string;
  city: string;
  submittedAt: string;
  status: KycStatus;
  docs: string[];
  rejectReason?: string;
}

export interface Load {
  id: string;
  shipper: string;
  origin: string;
  destination: string;
  cargo: string;
  weight: string;
  type: BookingType;
  suggestedTrucks: SuggestedTruck[];
  status: 'open' | 'matched' | 'confirmed';
  aiScore?: number;
}

export interface SuggestedTruck {
  id: string;
  plate: string;
  transporter: string;
  capacity: string;
  distance: string;
  rating: number;
  matchScore: number;
}

export interface Shipment {
  id: string;
  bookingRef: string;
  shipper: string;
  transporter: string;
  origin: string;
  destination: string;
  status: ShipmentStatus;
  type: BookingType;
  eta: string;
  driver: string;
  lat: number;
  lng: number;
}

export interface PriceRoute {
  id: string;
  origin: string;
  destination: string;
  baseRate: number;
  minRate: number;
  maxRate: number;
  demandMultiplier: number;
}

export interface BiddingRules {
  bidWindowHours: number;
  minIncrement: number;
  autoAward: boolean;
  maxBidsPerTruck: number;
}

export interface ContractAccount {
  id: string;
  shipper: string;
  creditLimit: number;
  outstanding: number;
  terms: 15 | 30;
  status: 'active' | 'blocked';
  contact: string;
}

export interface Dispute {
  id: string;
  bookingRef: string;
  type: DisputeType;
  raisedBy: string;
  against: string;
  amount: number;
  description: string;
  status: DisputeStatus;
  createdAt: string;
}

export interface ReportSummary {
  bookingsByType: { type: BookingType; count: number; revenue: number }[];
  routeHeat: { route: string; bookings: number; avgRate: number }[];
  onTimePercent: number;
  totalRevenue: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  permissions: string[];
  lastActive: string;
}

export interface Branch {
  id: string;
  name: string;
  zone: string;
  city: string;
  manager: string;
  phone: string;
  address: string;
  status: 'active' | 'inactive';
}

export interface Replacement {
  id: string;
  originalTruck: string;
  shipmentId: string;
  reason: string;
  status: ReplacementStatus;
  replacementTruck?: string;
  requestedAt: string;
  location: string;
}

export interface ActivityItem {
  id: string;
  text: string;
  time: string;
}

export const dashboardKpis = {
  bookingsToday: 47,
  activeTrips: 128,
  pendingKyc: 14,
  revenueMtd: 4852000,
  onTimePercent: 94.2,
  openDisputes: 6,
};

export const weeklyBookings = [
  { day: 'Mon', value: 42 },
  { day: 'Tue', value: 55 },
  { day: 'Wed', value: 48 },
  { day: 'Thu', value: 61 },
  { day: 'Fri', value: 58 },
  { day: 'Sat', value: 35 },
  { day: 'Sun', value: 28 },
];

export const recentActivity: ActivityItem[] = [
  { id: 'a1', text: 'KYC approved for Sri Krishna Logistics (transporter)', time: '4 min ago' },
  { id: 'a2', text: 'AI match confirmed: CHN→CBE load assigned to TN-09-AB-4421', time: '12 min ago' },
  { id: 'a3', text: 'Dispute DSP-2041 escalated — POD mismatch', time: '28 min ago' },
  { id: 'a4', text: 'Replacement truck assigned for breakdown on NH-44', time: '45 min ago' },
  { id: 'a5', text: 'Contract credit limit updated for FreshMart Foods', time: '1 hr ago' },
  { id: 'a6', text: 'New booking BK-8842 (Reefer) Chennai → Madurai', time: '1.5 hr ago' },
];

export const initialKyc: KycRecord[] = [
  {
    id: 'KYC-101',
    name: 'Meenakshi Traders',
    type: 'shipper',
    phone: '+91 98765 41001',
    city: 'Madurai',
    submittedAt: '2026-07-17',
    status: 'pending',
    docs: ['GST Certificate', 'PAN', 'Address Proof'],
  },
  {
    id: 'KYC-102',
    name: 'Velan Transport',
    type: 'transporter',
    phone: '+91 98401 22011',
    city: 'Chennai',
    submittedAt: '2026-07-17',
    status: 'pending',
    docs: ['DL', 'RC', 'Insurance', 'Fitness Cert'],
  },
  {
    id: 'KYC-103',
    name: 'Coimbatore Agro Exports',
    type: 'shipper',
    phone: '+91 94432 88100',
    city: 'Coimbatore',
    submittedAt: '2026-07-16',
    status: 'pending',
    docs: ['GST Certificate', 'PAN', 'Bank Statement'],
  },
  {
    id: 'KYC-104',
    name: 'Annamalai Fleet',
    type: 'transporter',
    phone: '+91 97890 33445',
    city: 'Trichy',
    submittedAt: '2026-07-16',
    status: 'pending',
    docs: ['DL', 'RC', 'Insurance'],
  },
  {
    id: 'KYC-105',
    name: 'Pondy Seafood Hub',
    type: 'shipper',
    phone: '+91 98940 11223',
    city: 'Chennai',
    submittedAt: '2026-07-15',
    status: 'approved',
    docs: ['GST Certificate', 'PAN', 'FSSAI'],
  },
  {
    id: 'KYC-106',
    name: 'Salem Steel Movers',
    type: 'transporter',
    phone: '+91 90030 55667',
    city: 'Salem',
    submittedAt: '2026-07-14',
    status: 'rejected',
    docs: ['DL', 'RC'],
    rejectReason: 'Insurance document expired',
  },
];

export const initialLoads: Load[] = [
  {
    id: 'LD-2201',
    shipper: 'FreshMart Foods',
    origin: 'Chennai',
    destination: 'Coimbatore',
    cargo: 'Packaged groceries',
    weight: '12 MT',
    type: 'FTL',
    status: 'open',
    aiScore: 92,
    suggestedTrucks: [
      { id: 'TR-1', plate: 'TN-09-AB-4421', transporter: 'Velan Transport', capacity: '16 MT', distance: '8 km', rating: 4.8, matchScore: 94 },
      { id: 'TR-2', plate: 'TN-37-CD-1190', transporter: 'Annamalai Fleet', capacity: '14 MT', distance: '22 km', rating: 4.5, matchScore: 87 },
    ],
  },
  {
    id: 'LD-2202',
    shipper: 'Pondy Seafood Hub',
    origin: 'Chennai',
    destination: 'Madurai',
    cargo: 'Frozen seafood',
    weight: '8 MT',
    type: 'Reefer',
    status: 'open',
    aiScore: 88,
    suggestedTrucks: [
      { id: 'TR-3', plate: 'TN-02-RF-3301', transporter: 'ColdChain TN', capacity: '10 MT', distance: '5 km', rating: 4.9, matchScore: 96 },
    ],
  },
  {
    id: 'LD-2203',
    shipper: 'Coimbatore Agro Exports',
    origin: 'Coimbatore',
    destination: 'Trichy',
    cargo: 'Textile bales',
    weight: '4 MT',
    type: 'LTL',
    status: 'open',
    aiScore: 79,
    suggestedTrucks: [
      { id: 'TR-4', plate: 'TN-38-EF-7788', transporter: 'WestZone Logistics', capacity: '9 MT', distance: '14 km', rating: 4.3, matchScore: 81 },
      { id: 'TR-5', plate: 'TN-45-GH-2211', transporter: 'Salem Steel Movers', capacity: '12 MT', distance: '45 km', rating: 4.1, matchScore: 72 },
    ],
  },
  {
    id: 'LD-2204',
    shipper: 'Meenakshi Traders',
    origin: 'Madurai',
    destination: 'Chennai',
    cargo: 'Temple artefacts crates',
    weight: '6 MT',
    type: 'Contract',
    status: 'matched',
    suggestedTrucks: [
      { id: 'TR-6', plate: 'TN-58-IJ-9900', transporter: 'Temple City Haulers', capacity: '8 MT', distance: '3 km', rating: 4.7, matchScore: 90 },
    ],
  },
];

export const initialShipments: Shipment[] = [
  {
    id: 'SH-501',
    bookingRef: 'BK-8801',
    shipper: 'FreshMart Foods',
    transporter: 'Velan Transport',
    origin: 'Chennai',
    destination: 'Coimbatore',
    status: 'in-transit',
    type: 'FTL',
    eta: 'Today 6:30 PM',
    driver: 'Ravi Kumar',
    lat: 42,
    lng: 28,
  },
  {
    id: 'SH-502',
    bookingRef: 'BK-8802',
    shipper: 'Pondy Seafood Hub',
    transporter: 'ColdChain TN',
    origin: 'Chennai',
    destination: 'Madurai',
    status: 'in-transit',
    type: 'Reefer',
    eta: 'Tomorrow 9:00 AM',
    driver: 'Suresh Balan',
    lat: 58,
    lng: 45,
  },
  {
    id: 'SH-503',
    bookingRef: 'BK-8790',
    shipper: 'Coimbatore Agro',
    transporter: 'WestZone Logistics',
    origin: 'Coimbatore',
    destination: 'Trichy',
    status: 'assigned',
    type: 'LTL',
    eta: 'Tomorrow 2:00 PM',
    driver: 'Murugan P',
    lat: 35,
    lng: 62,
  },
  {
    id: 'SH-504',
    bookingRef: 'BK-8785',
    shipper: 'Meenakshi Traders',
    transporter: 'Temple City Haulers',
    origin: 'Madurai',
    destination: 'Chennai',
    status: 'delivered',
    type: 'Contract',
    eta: 'Delivered',
    driver: 'Karthik S',
    lat: 72,
    lng: 55,
  },
  {
    id: 'SH-505',
    bookingRef: 'BK-8780',
    shipper: 'Salem Steels',
    transporter: 'Annamalai Fleet',
    origin: 'Salem',
    destination: 'Chennai',
    status: 'pending',
    type: 'FTL',
    eta: 'Awaiting pickup',
    driver: '—',
    lat: 48,
    lng: 38,
  },
  {
    id: 'SH-506',
    bookingRef: 'BK-8775',
    shipper: 'Trichy Pharma',
    transporter: 'Velan Transport',
    origin: 'Trichy',
    destination: 'Coimbatore',
    status: 'cancelled',
    type: 'FTL',
    eta: '—',
    driver: '—',
    lat: 55,
    lng: 70,
  },
];

export const initialPricing: PriceRoute[] = [
  { id: 'PR-1', origin: 'Chennai', destination: 'Coimbatore', baseRate: 18500, minRate: 16000, maxRate: 24000, demandMultiplier: 1.15 },
  { id: 'PR-2', origin: 'Chennai', destination: 'Madurai', baseRate: 22000, minRate: 19000, maxRate: 28000, demandMultiplier: 1.1 },
  { id: 'PR-3', origin: 'Coimbatore', destination: 'Trichy', baseRate: 12000, minRate: 10000, maxRate: 16000, demandMultiplier: 1.0 },
  { id: 'PR-4', origin: 'Madurai', destination: 'Chennai', baseRate: 21000, minRate: 18000, maxRate: 27000, demandMultiplier: 1.2 },
  { id: 'PR-5', origin: 'Trichy', destination: 'Coimbatore', baseRate: 11500, minRate: 9500, maxRate: 15000, demandMultiplier: 0.95 },
  { id: 'PR-6', origin: 'Chennai', destination: 'Trichy', baseRate: 16000, minRate: 14000, maxRate: 21000, demandMultiplier: 1.05 },
];

export const initialBiddingRules: BiddingRules = {
  bidWindowHours: 4,
  minIncrement: 500,
  autoAward: true,
  maxBidsPerTruck: 3,
};

export const initialContracts: ContractAccount[] = [
  {
    id: 'CT-01',
    shipper: 'FreshMart Foods',
    creditLimit: 500000,
    outstanding: 312000,
    terms: 30,
    status: 'active',
    contact: 'ops@freshmart.in',
  },
  {
    id: 'CT-02',
    shipper: 'Pondy Seafood Hub',
    creditLimit: 250000,
    outstanding: 248000,
    terms: 15,
    status: 'active',
    contact: 'accounts@pondyseafood.com',
  },
  {
    id: 'CT-03',
    shipper: 'Coimbatore Agro Exports',
    creditLimit: 400000,
    outstanding: 415000,
    terms: 30,
    status: 'blocked',
    contact: 'finance@cbeagro.in',
  },
  {
    id: 'CT-04',
    shipper: 'Meenakshi Traders',
    creditLimit: 150000,
    outstanding: 42000,
    terms: 15,
    status: 'active',
    contact: 'admin@meenakshi.co',
  },
];

export const initialDisputes: Dispute[] = [
  {
    id: 'DSP-2041',
    bookingRef: 'BK-8760',
    type: 'POD',
    raisedBy: 'FreshMart Foods',
    against: 'Velan Transport',
    amount: 0,
    description: 'POD photo does not match delivery location stamp',
    status: 'open',
    createdAt: '2026-07-17',
  },
  {
    id: 'DSP-2040',
    bookingRef: 'BK-8755',
    type: 'Weight',
    raisedBy: 'Annamalai Fleet',
    against: 'Coimbatore Agro Exports',
    amount: 8500,
    description: 'Declared 8 MT, weighbridge showed 9.2 MT — detention claimed',
    status: 'open',
    createdAt: '2026-07-16',
  },
  {
    id: 'DSP-2038',
    bookingRef: 'BK-8740',
    type: 'Payment',
    raisedBy: 'ColdChain TN',
    against: 'Pondy Seafood Hub',
    amount: 22000,
    description: 'Invoice overdue beyond contract terms',
    status: 'escalated',
    createdAt: '2026-07-15',
  },
  {
    id: 'DSP-2035',
    bookingRef: 'BK-8720',
    type: 'Delivery',
    raisedBy: 'Meenakshi Traders',
    against: 'Temple City Haulers',
    amount: 5000,
    description: 'Goods damaged — packaging torn on arrival',
    status: 'resolved',
    createdAt: '2026-07-12',
  },
  {
    id: 'DSP-2032',
    bookingRef: 'BK-8701',
    type: 'Payment',
    raisedBy: 'WestZone Logistics',
    against: 'Salem Steels',
    amount: 14500,
    description: 'Partial payment received; balance disputed',
    status: 'open',
    createdAt: '2026-07-11',
  },
];

export const reportData: ReportSummary = {
  bookingsByType: [
    { type: 'FTL', count: 312, revenue: 2850000 },
    { type: 'LTL', count: 198, revenue: 920000 },
    { type: 'Reefer', count: 64, revenue: 680000 },
    { type: 'Contract', count: 87, revenue: 402000 },
  ],
  routeHeat: [
    { route: 'Chennai → Coimbatore', bookings: 89, avgRate: 19200 },
    { route: 'Chennai → Madurai', bookings: 72, avgRate: 22800 },
    { route: 'Madurai → Chennai', bookings: 61, avgRate: 21500 },
    { route: 'Coimbatore → Trichy', bookings: 48, avgRate: 11800 },
    { route: 'Trichy → Chennai', bookings: 44, avgRate: 16500 },
    { route: 'Chennai → Trichy', bookings: 38, avgRate: 15800 },
  ],
  onTimePercent: 94.2,
  totalRevenue: 4852000,
};

export const initialUsers: AdminUser[] = [
  {
    id: 'U-1',
    name: 'Arun Kumar',
    email: 'arun@way2day.com',
    role: 'Super Admin',
    permissions: ['All modules', 'User management', 'Pricing config', 'Billing'],
    lastActive: 'Just now',
  },
  {
    id: 'U-2',
    name: 'Priya Selvan',
    email: 'priya@way2day.com',
    role: 'Ops',
    permissions: ['KYC', 'Matching', 'Shipments', 'Replacements', 'Branches'],
    lastActive: '12 min ago',
  },
  {
    id: 'U-3',
    name: 'Deepak Nair',
    email: 'deepak@way2day.com',
    role: 'Finance',
    permissions: ['Contracts', 'Pricing', 'Disputes (Payment)', 'Reports'],
    lastActive: '1 hr ago',
  },
  {
    id: 'U-4',
    name: 'Lakshmi R',
    email: 'lakshmi@way2day.com',
    role: 'Support',
    permissions: ['Disputes', 'Shipments (view)', 'KYC (view)', 'Reports (view)'],
    lastActive: '3 hr ago',
  },
];

export const rolePermissions: Record<UserRole, string[]> = {
  'Super Admin': ['Full access to all modules', 'Manage users & roles', 'System configuration'],
  Ops: ['KYC verification', 'Load matching', 'Live shipments', 'Replacement trucks', 'Branch management'],
  Finance: ['Contract accounts', 'Dynamic pricing', 'Payment disputes', 'Revenue reports'],
  Support: ['Dispute console', 'View shipments', 'View KYC status', 'Export reports'],
};

export const initialBranches: Branch[] = [
  {
    id: 'BR-CHN',
    name: 'Chennai HQ',
    zone: 'North TN',
    city: 'Chennai',
    manager: 'Vignesh M',
    phone: '+91 44 4001 2200',
    address: 'Guindy Industrial Estate, Chennai 600032',
    status: 'active',
  },
  {
    id: 'BR-CBE',
    name: 'Coimbatore Hub',
    zone: 'West TN',
    city: 'Coimbatore',
    manager: 'Anitha K',
    phone: '+91 422 2501 880',
    address: 'Avinashi Road, Coimbatore 641014',
    status: 'active',
  },
  {
    id: 'BR-MDU',
    name: 'Madurai Branch',
    zone: 'South TN',
    city: 'Madurai',
    manager: 'Senthil R',
    phone: '+91 452 2601 440',
    address: 'Bypass Road, Madurai 625016',
    status: 'active',
  },
  {
    id: 'BR-TRY',
    name: 'Trichy Branch',
    zone: 'Central TN',
    city: 'Trichy',
    manager: 'Nandhini P',
    phone: '+91 431 2401 660',
    address: 'Thillai Nagar, Trichy 620018',
    status: 'active',
  },
];

export const initialReplacements: Replacement[] = [
  {
    id: 'RP-301',
    originalTruck: 'TN-09-AB-4421',
    shipmentId: 'SH-501',
    reason: 'Engine overheating on NH-44 near Krishnagiri',
    status: 'requested',
    requestedAt: '2026-07-18 06:15',
    location: 'Krishnagiri, NH-44',
  },
  {
    id: 'RP-300',
    originalTruck: 'TN-02-RF-3301',
    shipmentId: 'SH-502',
    reason: 'Reefer unit failure',
    status: 'assigned',
    replacementTruck: 'TN-02-RF-4412',
    requestedAt: '2026-07-17 22:40',
    location: 'Near Villupuram',
  },
  {
    id: 'RP-298',
    originalTruck: 'TN-38-EF-7788',
    shipmentId: 'SH-490',
    reason: 'Tyre blowout',
    status: 'completed',
    replacementTruck: 'TN-38-EF-8810',
    requestedAt: '2026-07-16 14:20',
    location: 'Karur bypass',
  },
];

export function formatINR(n: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n);
}
