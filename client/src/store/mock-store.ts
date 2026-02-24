import { create } from 'zustand';
import { type Device, type Sale, type Repair, type User } from '@shared/schema';
import { addDays, subDays } from 'date-fns';

export type CurrentUser = User | null;

interface AppState {
  currentUser: CurrentUser;
  devices: Device[];
  sales: Sale[];
  repairs: Repair[];
  users: User[];
  
  // Actions
  login: (userId: string) => void;
  logout: () => void;
  addDevice: (device: Omit<Device, 'id' | 'addedAt'>) => void;
  updateDevice: (id: number, updates: Partial<Device>) => void;
  deleteDevice: (id: number) => void;
  addSale: (sale: Omit<Sale, 'id' | 'date'>) => void;
  addRepair: (repair: Omit<Repair, 'id' | 'startedAt'>) => void;
  updateRepair: (id: number, updates: Partial<Repair>) => void;
}

const mockUsers: User[] = [
  { id: 1, userId: 'owner', name: 'Rajesh Sharma', password: 'pwd', role: 'owner', status: 'active', lastActive: new Date() },
  { id: 2, userId: 'emp1', name: 'Amit Kumar', password: 'pwd', role: 'employee', status: 'active', lastActive: new Date() },
  { id: 3, userId: 'emp2', name: 'Priya Singh', password: 'pwd', role: 'employee', status: 'active', lastActive: new Date() },
];

const mockDevices: Device[] = [
  { id: 1, imei: '358941012345678', brand: 'Apple', model: 'iPhone 13 Pro', storage: '256GB', color: 'Graphite', grade: 'A', status: 'In Stock', buyPrice: 500, repairCost: 0, sellPrice: 750, daysInStock: 5, condition: { screen: 'Perfect', battery: '92%' }, sellerInfo: { name: 'Customer Walk-in' }, addedAt: subDays(new Date(), 5) },
  { id: 2, imei: '358941012345679', brand: 'Samsung', model: 'Galaxy S22 Ultra', storage: '512GB', color: 'Phantom Black', grade: 'B', status: 'In Stock', buyPrice: 450, repairCost: 50, sellPrice: 650, daysInStock: 12, condition: { screen: 'Light scratch', battery: '88%' }, sellerInfo: { name: 'Trade-in' }, addedAt: subDays(new Date(), 12) },
  { id: 3, imei: '358941012345680', brand: 'Google', model: 'Pixel 7 Pro', storage: '128GB', color: 'Hazel', grade: 'A', status: 'Sold', buyPrice: 300, repairCost: 0, sellPrice: 500, daysInStock: 2, condition: { screen: 'Perfect', battery: '100%' }, sellerInfo: { name: 'Wholesale' }, addedAt: subDays(new Date(), 20) },
  { id: 4, imei: '358941012345681', brand: 'Apple', model: 'iPhone 12', storage: '64GB', color: 'Blue', grade: 'C', status: 'Under Repair', buyPrice: 150, repairCost: 0, sellPrice: null, daysInStock: 3, condition: { screen: 'Cracked', battery: '75%' }, sellerInfo: { name: 'Walk-in' }, addedAt: subDays(new Date(), 3) },
  { id: 5, imei: '358941012345682', brand: 'Samsung', model: 'Galaxy A53', storage: '128GB', color: 'Awesome Black', grade: 'A', status: 'In Stock', buyPrice: 120, repairCost: 0, sellPrice: 250, daysInStock: 45, condition: { screen: 'Perfect', battery: '95%' }, sellerInfo: { name: 'Bulk' }, addedAt: subDays(new Date(), 45) },
  { id: 6, imei: '358941012345683', brand: 'Apple', model: 'MacBook Air M1', storage: '256GB', color: 'Space Gray', grade: 'B', status: 'In Stock', buyPrice: 400, repairCost: 0, sellPrice: 650, daysInStock: 8, condition: { screen: 'Perfect', battery: '85%' }, sellerInfo: { name: 'Trade-in' }, addedAt: subDays(new Date(), 8) },
  { id: 7, imei: '358941012345684', brand: 'OnePlus', model: '11 5G', storage: '256GB', color: 'Titan Black', grade: 'A', status: 'In Stock', buyPrice: 350, repairCost: 0, sellPrice: 550, daysInStock: 1, condition: { screen: 'Perfect', battery: '99%' }, sellerInfo: { name: 'Walk-in' }, addedAt: subDays(new Date(), 1) },
  { id: 8, imei: '358941012345685', brand: 'Apple', model: 'iPad Pro 11"', storage: '128GB', color: 'Silver', grade: 'C', status: 'Under Repair', buyPrice: 200, repairCost: 0, sellPrice: null, daysInStock: 6, condition: { screen: 'Scratched', battery: '80%' }, sellerInfo: { name: 'Trade-in' }, addedAt: subDays(new Date(), 6) },
];

const mockSales: Sale[] = [
  { id: 1, deviceId: 3, buyerName: 'John Doe', buyerPhone: '555-0101', paymentMethod: 'Card', finalPrice: 500, discount: 0, warranty: '30 Days', soldById: 2, date: subDays(new Date(), 18) },
];

const mockRepairs: Repair[] = [
  { id: 1, deviceId: 4, issue: 'Screen Replacement', partsUsed: { screen: 'OEM' }, laborCost: 50, totalCost: 150, status: 'In Progress', assignedToId: 2, startedAt: subDays(new Date(), 1), completedAt: null },
  { id: 2, deviceId: 8, issue: 'Battery Replacement', partsUsed: { battery: 'Aftermarket' }, laborCost: 40, totalCost: 90, status: 'Pending', assignedToId: null, startedAt: null, completedAt: null },
];

export const useStore = create<AppState>((set) => ({
  currentUser: null,
  devices: mockDevices,
  sales: mockSales,
  repairs: mockRepairs,
  users: mockUsers,

  login: (userId) => set((state) => {
    const user = state.users.find(u => u.userId === userId);
    return { currentUser: user || null };
  }),
  
  logout: () => set({ currentUser: null }),
  
  addDevice: (device) => set((state) => ({
    devices: [{ ...device, id: Math.max(0, ...state.devices.map(d => d.id)) + 1, addedAt: new Date() } as Device, ...state.devices]
  })),

  updateDevice: (id, updates) => set((state) => ({
    devices: state.devices.map(d => d.id === id ? { ...d, ...updates } : d)
  })),

  deleteDevice: (id) => set((state) => ({
    devices: state.devices.filter(d => d.id !== id)
  })),

  addSale: (sale) => set((state) => ({
    sales: [{ ...sale, id: Math.max(0, ...state.sales.map(s => s.id)) + 1, date: new Date() } as Sale, ...state.sales]
  })),

  addRepair: (repair) => set((state) => ({
    repairs: [{ ...repair, id: Math.max(0, ...state.repairs.map(r => r.id)) + 1, startedAt: new Date() } as Repair, ...state.repairs]
  })),

  updateRepair: (id, updates) => set((state) => ({
    repairs: state.repairs.map(r => r.id === id ? { ...r, ...updates } : r)
  }))
}));
