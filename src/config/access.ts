export const webRoles = [
  'admin',
  'office_employee',
  'warehouse_manager',
  'purchasing_officer',
  'branch_manager',
  'driver'
] as const;

export const staffRoles = [
  'admin',
  'office_employee',
  'warehouse_manager',
  'purchasing_officer',
  'branch_manager'
] as const;

export type WebRole = typeof webRoles[number];
export type UserRole = WebRole;

export function isWebRole(role: string): role is WebRole {
  return webRoles.some(r => r === role);
}

export function canAccess(role: UserRole, allowed: readonly WebRole[]): boolean {
  return isWebRole(role) && allowed.includes(role);
}

export const teams = {
  admin: ['admin'],
  office: ['admin', 'office_employee'],
  warehouse: ['admin', 'warehouse_manager'],
  purchasing: ['admin', 'purchasing_officer'],
  branch: ['admin', 'branch_manager'],
  driver: ['driver']
} as const satisfies Record<string, readonly WebRole[]>;