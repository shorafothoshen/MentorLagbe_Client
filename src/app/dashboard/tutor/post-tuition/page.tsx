"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { TuitionForm } from "@/components/tuition/TuitionForm";
import { Button } from "@/components/ui/Button";
import { createTuition, getMyTuitions } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

const freePlanActiveLimit = 2;

export default function PostTuitionPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [activeCount, setActiveCount] = useState<number | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void getMyTuitions()
      .then((tuitions) => {
        if (active) {
          setActiveCount(tuitions.filter((tuition) => tuition.isActive).length);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(
            error instanceof Error ? error.message : "Could not load your posts.",
          );
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const isPro = session?.user.plan === "pro";
  const handleSubmit = async (
    values: Parameters<typeof createTuition>[0],
  ) => {
    await createTuition(values);
    toast.success("Tuition submitted for admin approval.");
    router.push("/dashboard/tutor/my-tuitions");
  };

  return (
    <>
      <p className="eyebrow">Grow your teaching practice</p>
      <h1 className="dashboard-title mt-3">Post a tuition</h1>
      <p className="dashboard-subtitle mt-2">
        Share the opportunity with students looking for a tutor.
      </p>

      <aside className="dashboard-soft-panel mt-6 flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[var(--mentor-lime)] text-[var(--mentor-deep)] shadow-md">
            <Sparkles className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-semibold text-foreground">
              {isPro
                ? `${activeCount ?? "…"} active posts · Pro plan`
                : `Free plan: ${activeCount ?? "…"} of ${freePlanActiveLimit} active posts`}
            </p>
            <p className="mt-1 text-sm leading-5 text-muted-foreground">
              {isPro
                ? "Your Pro plan allows unlimited tuition posts."
                : `Free includes up to ${freePlanActiveLimit} active tuition posts. Upgrade to Pro for unlimited posts.`}
            </p>
          </div>
        </div>
        <Button
          render={<Link href="/pricing" />}
          nativeButton={false}
          variant="outline"
          className="h-10 shrink-0 rounded-full border-primary/25 bg-card/80 px-4 font-bold text-primary shadow-sm hover:bg-primary hover:text-primary-foreground"
        >
          Compare plans
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Button>
      </aside>

      {loadError && (
        <p role="alert" className="dashboard-alert mt-6">
          {loadError}
        </p>
      )}
      <TuitionForm onSubmit={handleSubmit} />
    </>
  );
}
