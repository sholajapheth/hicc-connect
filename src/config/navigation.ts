import { Role } from "@/lib/auth-client";

export interface NavigationItem {
  name: string;
  href: string;
  requiredRole?: Role;
  showWhenSignedOut?: boolean;
  showWhenSignedIn?: boolean;
}

export const mainNav: NavigationItem[] = [
  { name: "Home", href: "/", showWhenSignedOut: true, showWhenSignedIn: true },
  {
    name: "Bulletins",
    href: "/bulletins",
    showWhenSignedOut: true,
    showWhenSignedIn: true,
  },
  {
    name: "Services",
    href: "/services",
    showWhenSignedOut: true,
    showWhenSignedIn: true,
  },
];

export const authNav: NavigationItem[] = [
  {
    name: "Sign In",
    href: "/sign-in",
    showWhenSignedOut: true,
    showWhenSignedIn: false,
  },
  {
    name: "Sign Up",
    href: "/sign-up",
    showWhenSignedOut: true,
    showWhenSignedIn: false,
  },
];

export const adminNav: NavigationItem[] = [
  {
    name: "Admin Dashboard",
    href: "/admin",
    requiredRole: "admin",
    showWhenSignedOut: false,
    showWhenSignedIn: true,
  },
  {
    name: "User Management",
    href: "/admin/users",
    requiredRole: "admin",
    showWhenSignedOut: false,
    showWhenSignedIn: true,
  },
];

export const serviceProviderNav: NavigationItem[] = [
  {
    name: "My Services",
    href: "/dashboard/services",
    requiredRole: "service_provider",
    showWhenSignedOut: false,
    showWhenSignedIn: true,
  },
  {
    name: "Provider Dashboard",
    href: "/dashboard/provider",
    requiredRole: "service_provider",
    showWhenSignedOut: false,
    showWhenSignedIn: true,
  },
];

export const memberNav: NavigationItem[] = [
  {
    name: "Dashboard",
    href: "/dashboard",
    showWhenSignedOut: false,
    showWhenSignedIn: true,
  },
  {
    name: "Profile",
    href: "/profile",
    showWhenSignedOut: false,
    showWhenSignedIn: true,
  },
];
