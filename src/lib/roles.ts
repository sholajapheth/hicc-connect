export type Role = "admin" | "service_provider" | "member";

export const hasRole = (role: Role | null, allowed: Role[]) =>
  role ? allowed.includes(role) : false;

export const isAdmin = (r: Role | null) => r === "admin";

export const isServiceProvider = (r: Role | null) => r === "service_provider";

export const isMember = (r: Role | null) => r === "member";
