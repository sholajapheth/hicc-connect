export type Role = "admin" | "service_provider" | "member";

export interface UserMetadata {
  role?: Role;
}

// Client-safe functions
export function hasRole(userRole: Role | null, allowedRoles: Role[]): boolean {
  return userRole ? allowedRoles.includes(userRole) : false;
}

export function isAdmin(userRole: Role | null): boolean {
  return userRole === "admin";
}

export function isServiceProvider(userRole: Role | null): boolean {
  return userRole === "service_provider";
}

export function isMember(userRole: Role | null): boolean {
  return userRole === "member";
}
