import { UserProfile } from "@clerk/nextjs";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profile",
  description: "Manage your HICC Connect profile",
};

export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold mt-4">Profile Settings</h1>
          <p className="text-muted-foreground mt-2">
            Manage your account information and preferences
          </p>
        </div>

        <UserProfile
          appearance={{
            variables: {
              colorPrimary: "hsl(var(--primary))",
              colorText: "hsl(var(--foreground))",
              colorBackground: "hsl(var(--background))",
              colorInputBackground: "hsl(var(--muted))",
              colorInputText: "hsl(var(--foreground))",
            },
            elements: {
              formButtonPrimary:
                "bg-primary text-primary-foreground hover:bg-primary/90",
              card: "bg-card border border-border shadow-sm",
            },
          }}
        />
      </div>
    </div>
  );
}
