import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bulletins - HICC Connect",
  description:
    "Important community bulletins and announcements from HICC Connect. Stay updated with the latest community information and news.",
};

export default function BulletinsPage() {
  return (
    <div className="container py-12">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Bulletins</h1>
        <p className="text-xl text-muted-foreground mb-8">Coming Soon</p>
        <p className="text-muted-foreground">
          This section will contain important community bulletins and
          announcements. Stay tuned for updates and community information.
        </p>
      </div>
    </div>
  );
}
