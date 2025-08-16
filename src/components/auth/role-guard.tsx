"use client";

import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { hasRole, Role } from "@/lib/auth-client";

interface RoleGuardProps {
  allowedRoles: Role[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
  redirectTo?: string;
}

export function RoleGuard({
  allowedRoles,
  children,
  fallback = null,
  redirectTo,
}: RoleGuardProps) {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isLoaded) return;

    if (!user && redirectTo) {
      router.replace(redirectTo);
      return;
    }

    if (user) {
      const userRole = user.publicMetadata?.role as Role | null;
      if (!hasRole(userRole, allowedRoles) && redirectTo) {
        router.replace(redirectTo);
        return;
      }
    }
  }, [user, isLoaded, allowedRoles, redirectTo, router]);

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return fallback;
  }

  const userRole = user.publicMetadata?.role as Role | null;

  if (!hasRole(userRole, allowedRoles)) {
    return fallback;
  }

  return <>{children}</>;
}

// Convenience components for specific roles
export function AdminOnly({
  children,
  fallback,
  redirectTo,
}: Omit<RoleGuardProps, "allowedRoles">) {
  return (
    <RoleGuard
      allowedRoles={["admin"]}
      fallback={fallback}
      redirectTo={redirectTo}
    >
      {children}
    </RoleGuard>
  );
}

export function ServiceProviderOnly({
  children,
  fallback,
  redirectTo,
}: Omit<RoleGuardProps, "allowedRoles">) {
  return (
    <RoleGuard
      allowedRoles={["service_provider"]}
      fallback={fallback}
      redirectTo={redirectTo}
    >
      {children}
    </RoleGuard>
  );
}

export function MemberOnly({
  children,
  fallback,
  redirectTo,
}: Omit<RoleGuardProps, "allowedRoles">) {
  return (
    <RoleGuard
      allowedRoles={["member"]}
      fallback={fallback}
      redirectTo={redirectTo}
    >
      {children}
    </RoleGuard>
  );
}
