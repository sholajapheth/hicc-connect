"use client";

import { SignInButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import type { ButtonProps } from "@/components/ui/button";

interface SignInButtonProps extends Omit<ButtonProps, "onClick"> {
  children?: React.ReactNode;
}

export function CustomSignInButton({
  children = "Sign In",
  ...buttonProps
}: SignInButtonProps) {
  return (
    <SignInButton mode="modal">
      <Button {...buttonProps}>{children}</Button>
    </SignInButton>
  );
}
