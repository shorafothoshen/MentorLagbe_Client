"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { FieldError } from "@/components/shared/FieldError";
import { authClient } from "@/lib/auth-client";

const signUpSchema = z.object({
  fullName: z.string().trim().min(1, "Enter your full name."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .email("Enter a valid email address."),
  password: z
    .string()
    .min(1, "Create a password.")
    .min(6, "Password must be at least 6 characters."),
  role: z.enum(["student", "tutor"], {
    error: "Choose whether you are a student or tutor.",
  }),
});

type SignUpValues = z.infer<typeof signUpSchema>;
type AccountRole = SignUpValues["role"];

const roleOptions: {
  value: AccountRole;
  title: string;
  description: string;
}[] = [
  {
    value: "student",
    title: "Student",
    description: "Find tutors and apply to tuitions.",
  },
  {
    value: "tutor",
    title: "Tutor",
    description: "Share your expertise with learners.",
  },
];

export default function SignUpPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedRole = searchParams.get("role");
  const initialRole: AccountRole =
    requestedRole === "tutor" ? "tutor" : "student";
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      role: initialRole,
    },
  });
  const selectedRole = useWatch({
    control: form.control,
    name: "role",
  });

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    const formElement = event.currentTarget;

    void form.handleSubmit(async () => {
      setIsLoading(true);
      try {
        const formData = new FormData(formElement);
        const data = signUpSchema.parse(
          Object.fromEntries(formData.entries()),
        );
        const selectedImage = formData.get("image");
        let imageUrl: string | undefined;

        if (selectedImage instanceof File && selectedImage.size > 0) {
          const imageFormData = new FormData();
          imageFormData.set("image", selectedImage);

          const uploadResponse = await fetch("/api/upload/image", {
            method: "POST",
            body: imageFormData,
          });
          const uploadResult: unknown = await uploadResponse.json();

          if (
            typeof uploadResult !== "object" ||
            uploadResult === null
          ) {
            throw new Error("The image upload service returned an invalid response.");
          }

          if (!uploadResponse.ok) {
            const message =
              "error" in uploadResult && typeof uploadResult.error === "string"
                ? uploadResult.error
                : "Could not upload the selected image.";
            throw new Error(message);
          }

          if (!("url" in uploadResult) || typeof uploadResult.url !== "string") {
            throw new Error("The image upload service did not return an image URL.");
          }

          imageUrl = uploadResult.url;
        }

        const result = await authClient.signUp.email({
          name: data.fullName,
          email: data.email,
          password: data.password,
          userRole: data.role,
          ...(imageUrl ? { image: imageUrl } : {}),
          callbackURL: "/sign-in",
        });

        if (result.error) {
          toast.error("Could not create your account", {
            description: result.error.message,
          });
          return;
        }

        toast.success("Account created successfully");
        router.replace("/sign-in");
        router.refresh();
      } catch (error) {
        toast.error("Could not create your account", {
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

  const nameError = form.formState.errors.fullName?.message;
  const emailError = form.formState.errors.email?.message;
  const passwordError = form.formState.errors.password?.message;
  const roleError = form.formState.errors.role?.message;

  return (
    <div className="mentor-card p-6 backdrop-blur-xl sm:p-8">
      <div className="mb-6">
        <p className="inline-flex rounded-full bg-accent/70 px-3 py-1 text-xs font-extrabold tracking-[0.14em] text-accent-foreground uppercase">
          Join the community
        </p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-foreground">
          Create your account
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Start finding the right learning connections.
        </p>
      </div>

      <form className="space-y-4" onSubmit={submitForm} noValidate>
        <div>
          <label
            htmlFor="sign-up-name"
            className="mb-1.5 block text-sm font-semibold text-foreground"
          >
            Full name
          </label>
          <input
            id="sign-up-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(nameError)}
            aria-describedby={nameError ? "sign-up-name-error" : undefined}
            className="h-12 w-full rounded-2xl border border-input bg-background px-4 shadow-sm transition hover:border-primary/35 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 aria-invalid:border-destructive"
            {...form.register("fullName")}
          />
          {nameError && (
            <FieldError id="sign-up-name-error">{nameError}</FieldError>
          )}
        </div>

        <div>
          <label
            htmlFor="sign-up-email"
            className="mb-1.5 block text-sm font-semibold text-foreground"
          >
            Email address
          </label>
          <input
            id="sign-up-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? "sign-up-email-error" : undefined}
            className="h-12 w-full rounded-2xl border border-input bg-background px-4 shadow-sm transition hover:border-primary/35 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 aria-invalid:border-destructive"
            {...form.register("email")}
          />
          {emailError && (
            <FieldError id="sign-up-email-error">{emailError}</FieldError>
          )}
        </div>

        <div>
          <label
            htmlFor="sign-up-password"
            className="mb-1.5 block text-sm font-semibold text-foreground"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="sign-up-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="At least 6 characters"
              aria-invalid={Boolean(passwordError)}
              aria-describedby={
                passwordError ? "sign-up-password-error" : undefined
              }
              className="h-12 w-full rounded-2xl border border-input bg-background px-4 shadow-sm transition hover:border-primary/35 pr-12 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 aria-invalid:border-destructive"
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
            <FieldError id="sign-up-password-error">
              {passwordError}
            </FieldError>
          )}
        </div>

        <div>
          <label
            htmlFor="sign-up-image"
            className="mb-1.5 block text-sm font-semibold text-foreground"
          >
            Profile photo <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            id="sign-up-image"
            name="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="block w-full cursor-pointer overflow-hidden rounded-2xl border border-input bg-background text-sm text-muted-foreground shadow-sm transition hover:border-primary/35 file:mr-3 file:cursor-pointer file:border-0 file:bg-secondary file:px-4 file:py-3 file:text-sm file:font-bold file:text-secondary-foreground hover:file:bg-accent/70"
          />
          <p className="mt-1.5 text-xs text-muted-foreground">
            JPEG, PNG, or WebP - up to 5 MB.
          </p>
        </div>

        <fieldset
          aria-describedby={roleError ? "sign-up-role-error" : undefined}
          aria-invalid={Boolean(roleError)}
        >
          <input type="hidden" {...form.register("role")} />
          <legend className="mb-2 block text-sm font-semibold text-foreground">
            I am a
          </legend>
          <div className="grid grid-cols-2 gap-3">
            {roleOptions.map(({ value, title, description }) => {
              const isSelected = selectedRole === value;

              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    form.setValue("role", value, {
                      shouldDirty: true,
                      shouldValidate: true,
                    })
                  }
                  className={`flex min-h-24 cursor-pointer flex-col items-start rounded-[1.35rem] border p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isSelected
                      ? "border-primary bg-secondary/80 shadow-md shadow-primary/15 ring-1 ring-primary/20"
                      : "border-border bg-background hover:border-primary/40"
                  }`}
                >
                  <span className="text-sm font-bold text-foreground">
                    {title}
                  </span>
                  <span className="mt-2 text-xs leading-5 text-muted-foreground">
                    {description}
                  </span>
                </button>
              );
            })}
          </div>
          {roleError && (
            <FieldError id="sign-up-role-error">{roleError}</FieldError>
          )}
        </fieldset>

        <button
          type="submit"
          disabled={isLoading}
          className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary/90 shadow-md shadow-primary/25 hover:shadow-lg active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <LoaderCircle
                className="size-4 animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
              Creating account...
            </>
          ) : (
            "Create account"
          )}
        </button>

        <GoogleAuthButton mode="sign-up" role={selectedRole} />
      </form>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already a member?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
