import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

import { TuitionForm } from "@/components/tuition/TuitionForm";
import { Button } from "@/components/ui/Button";
import { MOCK_TUTOR_TUITIONS } from "@/lib/mock-tutor-data";

const freePlanActiveLimit = 2;

export default function PostTuitionPage() {
  const activeCount = MOCK_TUTOR_TUITIONS.filter(
    (tuition) => tuition.isActive,
  ).length;

  return (
    <>
      <p className="eyebrow">Grow your teaching practice</p>
      <h1 className="mt-2 text-3xl font-bold">Post a tuition</h1>
      <p className="muted mt-2">
        Share the opportunity with students looking for a tutor.
      </p>

      <aside className="mt-6 flex flex-col gap-4 rounded-2xl border border-primary/20 bg-primary/[0.045] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <Sparkles className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-semibold text-foreground">
              Free plan: {activeCount} of {freePlanActiveLimit} active posts
            </p>
            <p className="mt-1 text-sm leading-5 text-muted-foreground">
              Free includes up to {freePlanActiveLimit} active tuition posts.
              Upgrade to Pro for unlimited posts and a verified badge.
            </p>
          </div>
        </div>
        <Button
          render={<Link href="/pricing" />}
          nativeButton={false}
          variant="outline"
          className="h-10 shrink-0 rounded-full border-primary/25 px-4 font-semibold text-primary hover:bg-primary/10 hover:text-primary"
        >
          Compare plans
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Button>
      </aside>

      <TuitionForm />
    </>
  );
}
