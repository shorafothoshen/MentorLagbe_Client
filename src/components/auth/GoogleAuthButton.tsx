"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

type AccountRole = "student" | "tutor";

export function GoogleAuthButton({
  mode,
  role,
}: {
  mode: "sign-in" | "sign-up";
  role?: AccountRole;
}) {
  const [isLoading, setIsLoading] = useState(false);

  const startGoogleAuth = async () => {
    setIsLoading(true);
    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
        ...(mode === "sign-up" && role
          ? { additionalData: { userRole: role } }
          : {}),
      });

      if (result.error) {
        toast.error("Google authentication failed", {
          description: result.error.message,
        });
      }
    } catch (error) {
      toast.error("Could not start Google authentication", {
        description:
          error instanceof Error
            ? error.message
            : "Check the authentication server configuration and try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      disabled={isLoading}
      onClick={startGoogleAuth}
      className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-primary/20 bg-card px-4 text-sm font-bold text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/45 hover:bg-secondary/60 hover:shadow-md active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isLoading ? (
        <LoaderCircle
          className="size-4 animate-spin motion-reduce:animate-none"
          aria-hidden="true"
        />
      ) : (
        <svg
          viewBox="0 0 48 48"
          className="size-4"
          aria-hidden="true"
          focusable="false"
        >
          <path
            fill="#EA4335"
            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
          />
          <path
            fill="#4285F4"
            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.73 6C44.43 37.93 46.98 31.7 46.98 24.55Z"
          />
          <path
            fill="#FBBC05"
            d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.55 2.56 10.78l7.97-6.19Z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
          />
        </svg>
      )}
      {isLoading
        ? "Connecting to Google..."
        : mode === "sign-up"
          ? "Sign up with Google"
          : "Continue with Google"}
    </button>
  );
}
