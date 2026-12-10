"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { authClient } from "@/lib/auth-client";

const signInSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .email("Enter a valid email address."),
  password: z
    .string()
    .min(1, "Enter your password.")
    .min(6, "Password must be at least 6 characters."),
});

type SignInValues = z.infer<typeof signInSchema>;

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p
      role="alert"
      id={id}
      className="mt-1.5 text-xs font-medium text-destructive"
    >
      {children}
    </p>
  );
}

export default function SignInPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;

    void form.handleSubmit(async () => {
      setIsLoading(true);
      try {
        const formData = new FormData(formElement);
        const data = signInSchema.parse(
          Object.fromEntries(formData.entries()),
        );
        const result = await authClient.signIn.email({
          email: data.email,
          password: data.password,
          callbackURL: "/dashboard",
        });

        if (result.error) {
          toast.error("Could not sign in", {
            description: result.error.message,
          });
          return;
        }

        toast.success("Signed in successfully");
        router.replace("/dashboard");
        router.refresh();
      } catch (error) {
        toast.error("Could not sign in", {
          description:
            error instanceof Error
              ? error.message
              : "Please check your connection and try again.",
        });
      } finally {
        setIsLoading(false);
      }
    })(event);
  };

  const emailError = form.formState.errors.email?.message;
  const passwordError = form.formState.errors.password?.message;

  return (
    <div className="rounded-3xl border border-border/80 bg-card/85 p-6 shadow-xl shadow-foreground/5 backdrop-blur-xl sm:p-8">
      <div className="mb-7">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          Welcome back
        </p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-foreground">
          Sign in to MentorLagbe
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Continue your learning journey.
        </p>
      </div>

      <form className="space-y-5" onSubmit={submitForm} noValidate>
        <div>
          <label
            htmlFor="sign-in-email"
            className="mb-1.5 block text-sm font-semibold text-foreground"
          >
            Email address
          </label>
          <input
            id="sign-in-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? "sign-in-email-error" : undefined}
            className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 aria-invalid:border-destructive"
            {...form.register("email")}
          />
          {emailError && (
            <FieldError id="sign-in-email-error">{emailError}</FieldError>
          )}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-3">
            <label
              htmlFor="sign-in-password"
              className="text-sm font-semibold text-foreground"
            >
              Password
            </label>
            <span className="text-xs text-muted-foreground">
              At least 6 characters
            </span>
          </div>
          <div className="relative">
            <input
              id="sign-in-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              aria-invalid={Boolean(passwordError)}
              aria-describedby={
                passwordError ? "sign-in-password-error" : undefined
              }
              className="h-12 w-full rounded-xl border border-input bg-background px-3.5 pr-12 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 aria-invalid:border-destructive"
              {...form.register("password")}
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((visible) => !visible)}
              className="absolute inset-y-0 right-1 grid w-10 cursor-pointer place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {passwordError && (
            <FieldError id="sign-in-password-error">
              {passwordError}
            </FieldError>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <LoaderCircle
                className="size-4 animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
              Signing in...
            </>
          ) : (
            "Sign in"
          )}
        </button>

        <GoogleAuthButton mode="sign-in" />
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to MentorLagbe?{" "}
        <Link
          href="/sign-up"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
