import { LayoutDashboard, Bell, Users, Building2, ChartNoAxesCombined, ClipboardList, Plus, Warehouse, Package, Truck, ShoppingCart, ClipboardCheck } from 'lucide-react';
import { routeDefinitions } from '@/routes';
import { canAccess, type UserRole } from './access';
export const navigation = [
 { key: 'dashboard', group: 'overview', icon: LayoutDashboard }, { key: 'notifications', group: 'overview', icon: Bell },
 { key: 'officeOrders', group: 'operations', icon: ClipboardList }, { key: 'newOrder', group: 'operations', icon: Plus },
 { key: 'incomingOrders', group: 'operations', icon: ClipboardList }, { key: 'inventory', group: 'operations', icon: Warehouse }, { key: 'deliveryNotes', group: 'operations', icon: Truck },
 { key: 'purchaseRequests', group: 'operations', icon: ShoppingCart }, { key: 'branchDeliveries', group: 'operations', icon: ClipboardCheck },
 { key: 'users', group: 'management', icon: Users }, { key: 'branches', group: 'management', icon: Building2 }, { key: 'reports', group: 'management', icon: ChartNoAxesCombined },
] as const;
export function navigationFor(role: UserRole) { return navigation.filter(item => canAccess(role, routeDefinitions[item.key].roles)); }
export { Package };
