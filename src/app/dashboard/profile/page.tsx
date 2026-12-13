"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { UserAvatar } from "@/components/auth/UserAvatar";
import { FieldError } from "@/components/shared/FieldError";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { ImageUploader } from "@/components/shared/ImageUploader";
import { Button } from "@/components/ui/Button";
import { uploadImage } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter at least 2 characters.")
    .max(80, "Keep your name under 80 characters."),
  phone: z
    .string()
    .trim()
    .min(8, "Enter a valid phone number.")
    .max(20, "Keep your phone number under 20 characters.")
    .regex(/^[+\d\s()-]+$/, "Use digits and common phone number symbols only."),
  bio: z.string().trim().max(500, "Keep your bio under 500 characters."),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const fieldClassName =
  "mt-1.5 w-full rounded-2xl border border-input bg-background/85 px-4 py-3 text-sm text-foreground shadow-inner outline-none transition placeholder:text-muted-foreground hover:border-primary/35 focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-accent/35 aria-invalid:border-destructive";

export default function ProfilePage() {
  const { data: session } = authClient.useSession();
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const user = session?.user;
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      phone: "",
      bio: "",
    },
  });
  const { reset } = form;
  const errors = form.formState.errors;
  const userId = user?.id;
  const userName = user?.name;
  const userPhone = user?.phone;
  const userBio = user?.bio;

  useEffect(() => {
    if (userName === undefined) return;

    reset({
      name: userName,
      phone: userPhone ?? "",
      bio: userBio ?? "",
    });
  }, [reset, userId, userName, userPhone, userBio]);

  const saveProfile = form.handleSubmit(async (values) => {
    try {
      const image = selectedImage ? await uploadImage(selectedImage) : undefined;
      const result = await authClient.updateUser({
        ...values,
        ...(image ? { image } : {}),
      });

      if (result.error) {
        toast.error("Could not save your profile", {
          description: result.error.message,
        });
        return;
      }

      toast.success("Profile saved");
    } catch (error) {
      toast.error("Could not save your profile", {
        description:
          error instanceof Error
            ? error.message
            : "Please check your connection and try again.",
      });
    }
  });
  const roleLabel =
    user?.role === "admin"
      ? "Admin"
      : (user?.userRole ?? "student").replace(/^\w/, (letter) =>
          letter.toUpperCase(),
        );
  const planLabel = user?.plan ?? "free";

  return (
    <>
      <p className="eyebrow">Account settings</p>
      <h1 className="dashboard-title mt-3">My profile</h1>
      <p className="dashboard-subtitle mt-2">
        Keep your contact details and introduction up to date.
      </p>

      <section className="dashboard-card mx-auto mt-7 max-w-5xl overflow-hidden">
        <div
          aria-hidden="true"
          className="dashboard-deep-panel relative h-32 overflow-hidden sm:h-40"
        >
          <div className="absolute -top-20 right-10 size-56 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-24 left-1/4 size-64 rounded-full bg-[var(--mentor-lime)]/25 blur-3xl" />
        </div>

        <div className="grid gap-7 px-5 pb-6 sm:px-8 sm:pb-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-9">
          <div className="-mt-20">
            <div className="flex flex-col items-center">
              <UserAvatar
                user={{
                  name: user?.name ?? "User",
                  image: user?.image,
                }}
                className="size-24 shadow-xl ring-4 ring-card"
              />
              <p className="mt-3 text-center text-sm font-semibold text-foreground">
                {user?.name ?? "Your profile"}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <StatusBadge label={roleLabel} />
              <span className="inline-flex h-7 items-center rounded-full border border-primary/20 bg-accent/45 px-3 text-xs font-bold text-accent-foreground shadow-sm">
                {planLabel} plan
              </span>
            </div>
          </div>

          <form onSubmit={saveProfile} noValidate className="space-y-5 pt-1">
            <div>
              <h2 className="font-heading text-lg font-bold text-foreground">
                Profile information
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Your email address is managed by your sign-in method.
              </p>
            </div>

            <ImageUploader
              label="Profile photo"
              initialImage={user?.image ?? undefined}
              onFileSelect={setSelectedImage}
            />

            <div>
              <label
                htmlFor="profile-name"
                className="block text-sm font-semibold text-foreground"
              >
                Name
              </label>
              <input
                id="profile-name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                {...form.register("name")}
                className={fieldClassName}
              />
              <FieldError>{errors.name?.message}</FieldError>
            </div>

            <div>
              <label
                htmlFor="profile-email"
                className="block text-sm font-semibold text-foreground"
              >
                Email
              </label>
              <input
                id="profile-email"
                type="email"
                value={user?.email ?? ""}
                readOnly
                aria-readonly="true"
                className={`${fieldClassName} cursor-not-allowed bg-muted/50 text-muted-foreground`}
              />
            </div>

            <div>
              <label
                htmlFor="profile-phone"
                className="block text-sm font-semibold text-foreground"
              >
                Phone
              </label>
              <input
                id="profile-phone"
                type="tel"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                {...form.register("phone")}
                className={fieldClassName}
              />
              <FieldError>{errors.phone?.message}</FieldError>
            </div>

            <div>
              <label
                htmlFor="profile-bio"
                className="block text-sm font-semibold text-foreground"
              >
                Bio
              </label>
              <textarea
                id="profile-bio"
                rows={4}
                maxLength={500}
                aria-invalid={Boolean(errors.bio)}
                {...form.register("bio")}
                className={`${fieldClassName} min-h-28 resize-y leading-6`}
              />
              <FieldError>{errors.bio?.message}</FieldError>
            </div>

            <div className="flex justify-end border-t border-border/70 pt-5">
              <Button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="h-11 rounded-full px-6 font-bold shadow-lg shadow-primary/15"
              >
                {form.formState.isSubmitting ? (
                  <>
                    <LoaderCircle
                      className="size-4 animate-spin motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                    Saving...
                  </>
                ) : (
                  "Save changes"
                )}
              </Button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
