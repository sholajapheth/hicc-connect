import Link from "next/link";

export default function Home() {
  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold tracking-tight mb-6">
          Welcome to HICC Connect
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Connecting communities through information and services. Discover what we offer
          and stay informed with the latest updates.
        </p>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
          <div className="p-6 border rounded-lg bg-card">
            <h2 className="text-xl font-semibold mb-3">Bulletins</h2>
            <p className="text-muted-foreground mb-4">
              Stay updated with important community announcements and information.
            </p>
            <Link 
              href="/bulletins"
              className="inline-flex items-center text-primary hover:underline"
            >
              View Bulletins →
            </Link>
          </div>
          
          <div className="p-6 border rounded-lg bg-card">
            <h2 className="text-xl font-semibold mb-3">Services</h2>
            <p className="text-muted-foreground mb-4">
              Explore the various services and resources available to our community.
            </p>
            <Link 
              href="/services"
              className="inline-flex items-center text-primary hover:underline"
            >
              Browse Services →
            </Link>
          </div>
        </div>
        
        <p className="text-muted-foreground">
          More features and content coming soon. We&apos;re building a comprehensive
          platform to serve our community better.
        </p>
      </div>
    </div>
  );
}
