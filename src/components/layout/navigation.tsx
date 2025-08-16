"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { SignedIn, SignedOut, UserButton, useUser } from "@clerk/nextjs";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  mainNav,
  authNav,
  adminNav,
  serviceProviderNav,
  memberNav,
} from "@/config/navigation";
import { hasRole } from "@/lib/auth-client";
import type { Role } from "@/lib/auth-client";

export function Navigation() {
  const pathname = usePathname();
  const { user } = useUser();
  const userRole = (user?.publicMetadata?.role as Role | undefined) ?? null;

  // Helper function to check if a link is active, treating nested routes as active
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  // Filter navigation items based on authentication state and user role
  const getFilteredNav = (navItems: typeof mainNav) => {
    return navItems.filter((item) => {
      // Check required role first before evaluating showWhenSignedIn/showWhenSignedOut
      if (item.requiredRole && !hasRole(userRole, [item.requiredRole])) {
        return false;
      }
      if (item.showWhenSignedOut !== undefined && !user) {
        return item.showWhenSignedOut;
      }
      if (item.showWhenSignedIn !== undefined && user) {
        return item.showWhenSignedIn;
      }
      return true;
    });
  };

  return (
    <nav className="flex items-center space-x-6">
      {/* Desktop Navigation */}
      <div className="hidden md:flex md:items-center md:space-x-6">
        {getFilteredNav(mainNav).map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`text-sm font-medium transition-colors hover:text-primary ${
              isActive(item.href) ? "text-foreground" : "text-muted-foreground"
            }`}
            aria-current={isActive(item.href) ? "page" : undefined}
          >
            {item.name}
          </Link>
        ))}

        {/* Role-based navigation items */}
        {user && (
          <>
            {getFilteredNav(memberNav).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive(item.href)
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.name}
              </Link>
            ))}
            {getFilteredNav(adminNav).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive(item.href)
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.name}
              </Link>
            ))}
            {getFilteredNav(serviceProviderNav).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive(item.href)
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.name}
              </Link>
            ))}
          </>
        )}
      </div>

      {/* Authentication Controls */}
      <div className="hidden md:flex md:items-center md:space-x-4">
        <SignedOut>
          {getFilteredNav(authNav).map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium transition-colors hover:text-primary text-muted-foreground"
            >
              {item.name}
            </Link>
          ))}
        </SignedOut>
        <SignedIn>
          <UserButton
            appearance={{
              variables: {
                colorPrimary: "hsl(var(--primary))",
                colorText: "hsl(var(--foreground))",
                colorBackground: "hsl(var(--background))",
              },
            }}
          />
        </SignedIn>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <SheetHeader>
              <SheetTitle>Navigation</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col space-y-4 mt-6">
              {/* Main Navigation */}
              {getFilteredNav(mainNav).map((item) => (
                <SheetClose asChild key={item.name}>
                  <Link
                    href={item.href}
                    className={`text-lg font-medium transition-colors hover:text-primary ${
                      isActive(item.href)
                        ? "text-foreground"
                        : "text-muted-foreground"
                    }`}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.name}
                  </Link>
                </SheetClose>
              ))}

              {/* Authentication Links */}
              <SignedOut>
                {getFilteredNav(authNav).map((item) => (
                  <SheetClose asChild key={item.name}>
                    <Link
                      href={item.href}
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      {item.name}
                    </Link>
                  </SheetClose>
                ))}
              </SignedOut>

              {/* Role-based Navigation */}
              <SignedIn>
                {getFilteredNav(memberNav).map((item) => (
                  <SheetClose asChild key={item.name}>
                    <Link
                      href={item.href}
                      className={`text-lg font-medium transition-colors hover:text-primary ${
                        isActive(item.href)
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }`}
                      aria-current={isActive(item.href) ? "page" : undefined}
                    >
                      {item.name}
                    </Link>
                  </SheetClose>
                ))}

                {getFilteredNav(adminNav).map((item) => (
                  <SheetClose asChild key={item.name}>
                    <Link
                      href={item.href}
                      className={`text-lg font-medium transition-colors hover:text-primary ${
                        isActive(item.href)
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }`}
                      aria-current={isActive(item.href) ? "page" : undefined}
                    >
                      {item.name}
                    </Link>
                  </SheetClose>
                ))}

                {getFilteredNav(serviceProviderNav).map((item) => (
                  <SheetClose asChild key={item.name}>
                    <Link
                      href={item.href}
                      className={`text-lg font-medium transition-colors hover:text-primary ${
                        isActive(item.href)
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }`}
                      aria-current={isActive(item.href) ? "page" : undefined}
                    >
                      {item.name}
                    </Link>
                  </SheetClose>
                ))}

                {/* User Profile Section */}
                <div className="pt-4 border-t">
                  <UserButton
                    appearance={{
                      variables: {
                        colorPrimary: "hsl(var(--primary))",
                        colorText: "hsl(var(--foreground))",
                        colorBackground: "hsl(var(--background))",
                      },
                    }}
                  />
                </div>
              </SignedIn>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
