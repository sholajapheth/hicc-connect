import Link from "next/link";
import { mainNav } from "@/config/navigation";

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">HICC Connect</h3>
            <p className="text-sm text-muted-foreground">
              Connecting communities through information and services.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-medium">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {mainNav.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-medium">Contact</h4>
            <p className="text-sm text-muted-foreground">
              Get in touch for more information about our services.
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} HICC Connect. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
