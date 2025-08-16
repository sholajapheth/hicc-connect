import { currentUser } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { requireRole } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "HICC Connect administrative dashboard",
};

export default async function AdminDashboardPage() {
  // Ensure user has admin role for parity with layout.tsx
  await requireRole(["admin"]);

  const user = await currentUser();

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground text-lg">
            Welcome, {user.firstName || user.username || "Admin"}! Manage your
            HICC Connect community.
          </p>
        </div>

        {/* Admin Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2">Total Users</h3>
            <p className="text-3xl font-bold text-primary">0</p>
            <p className="text-sm text-muted-foreground">Registered members</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2">Service Providers</h3>
            <p className="text-3xl font-bold text-primary">0</p>
            <p className="text-sm text-muted-foreground">Active providers</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2">Admins</h3>
            <p className="text-3xl font-bold text-primary">1</p>
            <p className="text-sm text-muted-foreground">
              System administrators
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4">User Management</h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors">
                View All Users
              </button>
              <button className="w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors">
                Manage Roles
              </button>
              <button className="w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors">
                User Analytics
              </button>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4">System Management</h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors">
                System Settings
              </button>
              <button className="w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors">
                Content Moderation
              </button>
              <button className="w-full text-left p-3 rounded-md border border-border hover:bg-muted transition-colors">
                Backup & Restore
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
          <div className="text-muted-foreground">
            <p>Admin dashboard is ready for configuration.</p>
            <p className="mt-2">
              User management and system administration features will be
              available in future updates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
