import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your HICC Connect account",
};

export default function SignInPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mx-auto max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Welcome Back</h1>
          <p className="text-muted-foreground mt-2">
            Sign in to your HICC Connect account
          </p>
        </div>
        <SignIn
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
          afterSignInUrl="/"
        />
      </div>
    </div>
  );
}
