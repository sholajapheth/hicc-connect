import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services - HICC Connect",
  description:
    "Explore the various services and resources available to the community through HICC Connect. Find information about community programs and support.",
};

export default function ServicesPage() {
  return (
    <div className="container py-12">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Services</h1>
        <p className="text-xl text-muted-foreground mb-8">Coming Soon</p>
        <p className="text-muted-foreground">
          This section will showcase the various services and resources
          available to the community through HICC Connect.
        </p>
      </div>
    </div>
  );
}
