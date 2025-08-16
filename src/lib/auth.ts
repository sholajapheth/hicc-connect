import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export type Role = "admin" | "service_provider" | "member";

export interface UserMetadata {
  role?: Role;
}

// Server-only functions
export async function getUserRole(defaultRole: Role = "member"): Promise<Role> {
  const user = await currentUser();
  const role = (user?.publicMetadata as UserMetadata | undefined)?.role;
  return role ?? defaultRole;
}

export async function requireRole(allowedRoles: Role[]): Promise<Role> {
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }

  const user = await currentUser();
  if (!user) {
    redirect("/sign-in");
  }

  const userRole = (user.publicMetadata as UserMetadata).role;
  if (!userRole || !allowedRoles.includes(userRole)) {
    redirect("/dashboard");
  }

  return userRole;
}

export async function updateUserRole(
  userId: string,
  newRole: Role
): Promise<void> {
  // This function will be implemented when we add admin role management
  // For now, it's a placeholder for future functionality
  console.log(`Updating user ${userId} to role ${newRole}`);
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
