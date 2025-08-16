import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create your HICC Connect account",
};

export default function SignUpPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mx-auto max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Join HICC Connect</h1>
          <p className="text-muted-foreground mt-2">
            Create your account to access community services and bulletins
          </p>
        </div>
        <SignUp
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
          afterSignUpUrl="/"
        />
      </div>
    </div>
  );
}
