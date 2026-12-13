"use client";

import { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/Button";
import {
  createCheckoutSession,
  getBookmarkCount,
  submitApplication,
} from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { PRO_PLANS } from "@/lib/plans";
import type { Tuition } from "@/types/tuition";
import type { UserRole } from "@/types/user";
import { cn } from "@/lib/utils";

const FREE_BOOKMARK_LIMIT = 5;
const STUDENT_PRO = PRO_PLANS.student;
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

const applicationSchema = z.object({
  phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+?880|0)?1[3-9]\d{8}$/,
      "Enter a valid Bangladesh mobile number."
    ),
  preferredSchedule: z
    .string()
    .trim()
    .min(1, "Pick at least one day.")
    .max(120, "Keep your schedule under 120 characters."),
  learningNote: z
    .string()
    .trim()
    .min(10, "Please add at least 10 characters.")
    .max(800, "Keep your note under 800 characters."),
});

type ApplicationFormValues = z.infer<typeof applicationSchema>;

const confettiPieces = [
  { x: -34, y: -28, color: "bg-primary", delay: 0 },
  { x: 34, y: -26, color: "bg-accent", delay: 0.05 },
  { x: -42, y: 8, color: "bg-secondary-foreground", delay: 0.1 },
  { x: 42, y: 10, color: "bg-primary", delay: 0.14 },
  { x: -28, y: 34, color: "bg-accent", delay: 0.18 },
  { x: 28, y: 35, color: "bg-secondary-foreground", delay: 0.22 },
];

export function ApplyModal({
  tuition,
  className,
}: {
  tuition: Tuition;
  className?: string;
}) {
  const { data: session, isPending: isSessionPending } = authClient.useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;
  const role: UserRole | null = session
    ? session.user.role === "admin"
      ? "admin"
      : session.user.userRole === "tutor"
        ? "tutor"
        : "student"
    : null;
  const form = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      phone: "",
      preferredSchedule: "",
      learningNote: "",
    },
  });

  const isPro = session?.user.plan === "pro";
  const [bookmarkCount, setBookmarkCount] = useState<number | null>(null);
  const [isStartingCheckout, setIsStartingCheckout] = useState(false);

  const scheduleValue = useWatch({
    control: form.control,
    name: "preferredSchedule",
  }) ?? "";
  const selectedDays = scheduleValue
    ? scheduleValue
        .split(", ")
        .filter((day) => (WEEKDAYS as readonly string[]).includes(day))
    : [];

  const toggleScheduleDay = (day: string) => {
    const next = selectedDays.includes(day)
      ? selectedDays.filter((selected) => selected !== day)
      : [...selectedDays, day];
    const ordered = WEEKDAYS.filter((weekday) => next.includes(weekday));

    form.setValue("preferredSchedule", ordered.join(", "), {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  useEffect(() => {
    if (!isOpen || role !== "student" || isPro) return;

    let active = true;

    // Limit check fail korleo form block korbo na, server to abar check kore
    getBookmarkCount()
      .then((count) => {
        if (active) setBookmarkCount(count);
      })
      .catch(() => {
        if (active) setBookmarkCount(0);
      });

    return () => {
      active = false;
    };
  }, [isOpen, isPro, role]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen && isSubmitted) {
      setIsSubmitted(false);
      form.reset();
    }
    if (!nextOpen) {
      // Porbar bar khola hole abar fresh count check hobe
      setBookmarkCount(null);
    }
    setIsOpen(nextOpen);
  };

  const sendApplication = form.handleSubmit(async (values) => {
    try {
      await submitApplication({
        tuitionId: tuition._id,
        ...values,
        learningNote: values.learningNote,
      });
      setIsSubmitted(true);
      toast.success("Application sent", {
        description: `Your application for ${tuition.title} was sent to the tutor.`,
      });
    } catch (error) {
      toast.error("Could not send your application", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    }
  });

  const isCheckingLimit =
    isOpen && role === "student" && !isPro && bookmarkCount === null;
  const isLimitReached =
    role === "student" &&
    !isPro &&
    bookmarkCount !== null &&
    bookmarkCount >= FREE_BOOKMARK_LIMIT;

  const startCheckout = async () => {
    try {
      setIsStartingCheckout(true);
      const checkout = await createCheckoutSession();
      window.location.assign(checkout.url);
    } catch (error) {
      setIsStartingCheckout(false);
      toast.error("Could not start Stripe checkout", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    }
  };

  const dialogTitle = isLimitReached
    ? "Free limit reached"
    : "Apply for this tuition";
  const dialogDescription = isLimitReached
    ? "You have used all your free tuition bookmarks. Upgrade to Student Pro to keep applying."
    : isCheckingLimit
      ? "Checking your free plan limit."
      : "Share your contact details and learning preferences with the tutor.";

  const triggerClassName = cn(
    "h-11 w-full rounded-full font-semibold",
    className
  );

  if (isSessionPending) {
    return (
      <Button type="button" disabled className={triggerClassName}>
        Checking account...
      </Button>
    );
  }

  if (role === null) {
    return (
      <Button
        render={<Link href="/sign-in" />}
        nativeButton={false}
        className={triggerClassName}
      >
        Sign in to apply
      </Button>
    );
  }

  if (role !== "student") {
    return (
      <div className="space-y-2">
        <Button
          type="button"
          disabled
          className={triggerClassName}
          aria-describedby={`apply-notice-${tuition._id}`}
        >
          Apply for this tuition
        </Button>
        <p
          id={`apply-notice-${tuition._id}`}
          className="text-center text-xs leading-5 text-muted-foreground"
          role="status"
        >
          {role === "tutor"
            ? "Tutor accounts can’t apply to tuition listings."
            : "Admin accounts can’t apply to tuition listings."}
        </p>
      </div>
    );
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={handleOpenChange}>
      <Dialog.Trigger
        render={
          <Button type="button" className={triggerClassName}>
            Apply for this tuition
          </Button>
        }
      />

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-emerald-950/45 backdrop-blur-sm transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="mentor-public fixed top-1/2 left-1/2 z-[51] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[2rem] border border-primary/15 bg-card p-6 text-card-foreground shadow-2xl shadow-primary/20 outline-none transition duration-200 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {dialogTitle}
              </Dialog.Title>
              <Dialog.Description className="mt-2 text-sm leading-6 text-muted-foreground">
                {dialogDescription}
              </Dialog.Description>
            </div>
            <Dialog.Close
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Close application form"
                  className="shrink-0 rounded-full"
                >
                  <X aria-hidden="true" />
                </Button>
              }
            />
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {isSubmitted ? (
              <motion.div
                key="success"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: reduceMotion ? 0 : 0.22 }}
                className="flex flex-col items-center py-8 text-center"
              >
                <div className="relative grid size-24 place-items-center">
                  {!reduceMotion &&
                    confettiPieces.map((piece, index) => (
                      <motion.span
                        key={index}
                        aria-hidden="true"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0.6],
                          x: piece.x,
                          y: piece.y,
                          rotate: index % 2 === 0 ? 45 : -45,
                        }}
                        transition={{
                          duration: 0.75,
                          delay: piece.delay,
                          ease: "easeOut",
                        }}
                        className={cn(
                          "absolute size-2 rounded-sm",
                          piece.color
                        )}
                      />
                    ))}
                  <motion.span
                    initial={reduceMotion ? false : { scale: 0, rotate: -18 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 260, damping: 16 }
                    }
                    className="grid size-16 place-items-center rounded-full bg-primary/10 text-primary"
                  >
                    <Check className="size-8" strokeWidth={2.5} />
                  </motion.span>
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
                  Application ready!
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                  Your application was sent to {tuition.tutorName}. Track its
                  status from your dashboard.
                </p>
                <Dialog.Close
                  render={
                    <Button
                      type="button"
                      className="mt-6 h-11 min-w-32 rounded-full font-semibold"
                    >
                      Done
                    </Button>
                  }
                />
              </motion.div>
            ) : isCheckingLimit ? (
              <motion.div
                key="limit-check"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                className="flex flex-col items-center py-10 text-center"
              >
                <span
                  aria-hidden="true"
                  className={`size-9 rounded-full border-4 border-primary/25 border-t-primary ${
                    reduceMotion ? "" : "animate-spin"
                  }`}
                />
                <p
                  className="mt-4 text-sm text-muted-foreground"
                  role="status"
                >
                  Checking your free plan limit...
                </p>
              </motion.div>
            ) : isLimitReached ? (
              <motion.div
                key="limit-reached"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: reduceMotion ? 0 : 0.22 }}
                className="mt-6"
              >
                <div className="rounded-2xl border border-amber-500/25 bg-amber-500/10 p-5">
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
                      <Sparkles className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-foreground">
                        Your free limit is over
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        You have used all {FREE_BOOKMARK_LIMIT} free tuition
                        bookmarks on the Free plan. Upgrade to Student Pro to
                        keep applying for tuitions.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mentor-soft-panel mt-4 rounded-[1.5rem] p-5">
                  <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                    Upgrade option
                  </p>
                  <div className="mt-2 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-heading text-lg font-bold text-foreground">
                        {STUDENT_PRO.name}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {STUDENT_PRO.features.join(" · ")}
                      </p>
                    </div>
                    <p className="shrink-0 font-heading text-3xl font-extrabold tracking-tight text-primary">
                      {STUDENT_PRO.price}
                      <span className="ml-1 text-sm font-medium text-muted-foreground">
                        {STUDENT_PRO.period}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Button
                    type="button"
                    onClick={startCheckout}
                    disabled={isStartingCheckout}
                    className="h-11 flex-1 rounded-full font-semibold"
                  >
                    {isStartingCheckout ? "Opening Stripe..." : "Upgrade with Stripe"}
                    <ArrowRight aria-hidden="true" />
                  </Button>
                  <Button
                    render={<Link href="/pricing" />}
                    nativeButton={false}
                    variant="outline"
                    className="h-11 flex-1 rounded-full font-semibold"
                  >
                    See pricing
                  </Button>
                </div>

                <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">
                  Card payment happens on Stripe&apos;s secure checkout page.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="application-form"
                onSubmit={sendApplication}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                className="mt-6 space-y-4"
                noValidate
              >
                <div>
                  <label
                    htmlFor={`application-phone-${tuition._id}`}
                    className="mb-1.5 block text-sm font-semibold text-foreground"
                  >
                    Phone number
                  </label>
                  <input
                    id={`application-phone-${tuition._id}`}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="01XXXXXXXXX"
                    aria-invalid={Boolean(form.formState.errors.phone)}
                    aria-describedby={
                      form.formState.errors.phone
                        ? `application-phone-error-${tuition._id}`
                        : undefined
                    }
                    className="h-12 w-full rounded-2xl border border-input bg-background px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground hover:border-primary/35 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 aria-invalid:border-destructive"
                    {...form.register("phone")}
                  />
                  {form.formState.errors.phone && (
                    <p
                      id={`application-phone-error-${tuition._id}`}
                      className="mt-1.5 text-xs text-destructive"
                      role="alert"
                    >
                      {form.formState.errors.phone.message}
                    </p>
                  )}
                </div>

                <fieldset
                  aria-invalid={Boolean(form.formState.errors.preferredSchedule)}
                  aria-describedby={
                    form.formState.errors.preferredSchedule
                      ? `application-schedule-error-${tuition._id}`
                      : undefined
                  }
                >
                  <legend className="mb-1.5 block text-sm font-semibold text-foreground">
                    Preferred schedule
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {WEEKDAYS.map((day) => {
                      const isSelected = selectedDays.includes(day);

                      return (
                        <button
                          key={day}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => toggleScheduleDay(day)}
                          className={cn(
                            "h-9 min-w-14 rounded-full border px-3 text-xs font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                            isSelected
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-input bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground",
                          )}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    Pick one or more days that work for you.
                  </p>
                  {form.formState.errors.preferredSchedule && (
                    <p
                      id={`application-schedule-error-${tuition._id}`}
                      className="mt-1.5 text-xs text-destructive"
                      role="alert"
                    >
                      {form.formState.errors.preferredSchedule.message}
                    </p>
                  )}
                </fieldset>

                <div>
                  <label
                    htmlFor={`application-note-${tuition._id}`}
                    className="mb-1.5 block text-sm font-semibold text-foreground"
                  >
                    Learning note
                  </label>
                  <textarea
                    id={`application-note-${tuition._id}`}
                    rows={4}
                    placeholder="Share your goals or anything the tutor should know."
                    aria-invalid={Boolean(form.formState.errors.learningNote)}
                    aria-describedby={
                      form.formState.errors.learningNote
                        ? `application-note-error-${tuition._id}`
                        : undefined
                    }
                    className="w-full resize-y rounded-2xl border border-input bg-background px-4 py-3 text-sm leading-6 text-foreground outline-none transition placeholder:text-muted-foreground hover:border-primary/35 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 aria-invalid:border-destructive"
                    {...form.register("learningNote")}
                  />
                  {form.formState.errors.learningNote && (
                    <p
                      id={`application-note-error-${tuition._id}`}
                      className="mt-1.5 text-xs text-destructive"
                      role="alert"
                    >
                      {form.formState.errors.learningNote.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={form.formState.isSubmitting}
                  className="mt-2 h-12 w-full rounded-full bg-primary font-bold text-primary-foreground shadow-md shadow-primary/25 hover:bg-primary/90"
                >
                  {form.formState.isSubmitting
                    ? "Sending application..."
                    : "Send application"}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
