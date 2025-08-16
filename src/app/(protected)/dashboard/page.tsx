import { currentUser } from "@clerk/nextjs/server";
import Link from "next/link";
import { getUserRole, isAdmin, isServiceProvider, isMember } from "@/lib/auth";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your HICC Connect dashboard",
};

export default async function DashboardPage() {
  const user = await currentUser();
  const userRole = await getUserRole();

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            Welcome, {user.firstName || user.username || "Member"}!
          </h1>
          <p className="text-muted-foreground text-lg">
            Your role:{" "}
            <span className="font-semibold capitalize">{userRole}</span>
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                href="/profile"
                className="block w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors"
              >
                View Profile
              </Link>
              <Link
                href="/bulletins"
                className="block w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors"
              >
                Browse Bulletins
              </Link>
              <Link
                href="/services"
                className="block w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors"
              >
                View Services
              </Link>
            </div>
          </div>

          {/* Role-specific Actions */}
          {isAdmin(userRole) && (
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">Admin Tools</h3>
              <div className="space-y-3">
                <Link
                  href="/admin"
                  className="block w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors"
                >
                  Admin Dashboard
                </Link>
                <Link
                  href="/admin/users"
                  className="block w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors"
                >
                  User Management
                </Link>
              </div>
            </div>
          )}

          {isServiceProvider(userRole) && (
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">Service Provider</h3>
              <div className="space-y-3">
                <Link
                  href="/dashboard/services"
                  className="block w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors"
                >
                  My Services
                </Link>
                <Link
                  href="/dashboard/provider"
                  className="block w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors"
                >
                  Provider Dashboard
                </Link>
              </div>
            </div>
          )}

          {isMember(userRole) && (
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">Member Benefits</h3>
              <div className="space-y-3">
                <Link
                  href="/bulletins"
                  className="block w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors"
                >
                  Community Bulletins
                </Link>
                <Link
                  href="/services"
                  className="block w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors"
                >
                  Available Services
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
          <div className="text-muted-foreground">
            <p>Welcome to HICC Connect! Your dashboard is ready.</p>
            <p className="mt-2">
              Check back soon for updates and new features.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
