export const userRoles = [
  "admin",
  "office_employee",
  "warehouse_manager",
  "purchasing_officer",
  "branch_manager",
  "driver",
] as const;
export type UserRoleValue = (typeof userRoles)[number];
