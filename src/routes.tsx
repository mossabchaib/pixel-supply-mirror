import { webRoles, teams, type WebRole } from '@/config/access';
// Central route contract; TanStack's generated file routes adapt these definitions.
export const routeDefinitions = {
 dashboard: { path: '/dashboard', title: 'nav.dashboard', roles: webRoles },
 notifications: { path: '/notifications', title: 'nav.notifications', roles: webRoles },
 orderDetails: { path: '/orders/$id', title: 'nav.orderDetails', roles: webRoles },
 users: { path: '/admin/users', title: 'nav.users', roles: teams.admin },
 branches: { path: '/admin/branches', title: 'nav.branches', roles: teams.admin },
 reports: { path: '/admin/reports', title: 'nav.reports', roles: teams.admin },
 officeOrders: { path: '/office/orders', title: 'nav.officeOrders', roles: teams.office },
 newOrder: { path: '/office/orders/new', title: 'nav.newOrder', roles: teams.office },
 incomingOrders: { path: '/warehouse/incoming-orders', title: 'nav.incomingOrders', roles: teams.warehouse },
 inventory: { path: '/warehouse/inventory', title: 'nav.inventory', roles: teams.warehouse },
 deliveryNotes: { path: '/warehouse/delivery-notes', title: 'nav.deliveryNotes', roles: teams.warehouse },
 purchaseRequests: { path: '/purchasing/requests', title: 'nav.purchaseRequests', roles: teams.purchasing },
 purchaseDetails: { path: '/purchasing/requests/$id', title: 'nav.purchaseDetails', roles: teams.purchasing },
 branchDeliveries: { path: '/branch/deliveries', title: 'nav.branchDeliveries', roles: teams.branch },
driverDeliveries: { path: '/driver/deliveries', title: 'nav.driverDeliveries', roles: teams.driver },
driverDeliveryDetails: { path: '/driver/deliveries/$id', title: 'nav.driverDeliveryDetails', roles: teams.driver },
} as const satisfies Record<string,{path:string;title:string;roles:readonly WebRole[]}>;
export type PageKey = keyof typeof routeDefinitions;
