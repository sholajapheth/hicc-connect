import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { getUserRole } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const userRole = await getUserRole();

  if (userRole !== "admin") {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-destructive">Admin Panel</h1>
            <span className="text-sm text-muted-foreground">
              Administrative access only
            </span>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
