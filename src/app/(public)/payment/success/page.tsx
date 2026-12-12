"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { Button } from "@/components/ui/Button";
import { verifyCheckoutSession } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

type VerificationState =
  | { status: "verifying" }
  | { status: "active"; planName: string }
  | { status: "error"; message: string };

const confettiPieces = [
  { x: -48, y: -35, color: "bg-emerald-500", delay: 0 },
  { x: -18, y: -48, color: "bg-primary", delay: 0.04 },
  { x: 20, y: -44, color: "bg-emerald-400", delay: 0.08 },
  { x: 48, y: -27, color: "bg-accent", delay: 0.12 },
  { x: -52, y: 7, color: "bg-accent", delay: 0.06 },
  { x: 54, y: 9, color: "bg-emerald-500", delay: 0.1 },
  { x: -33, y: 39, color: "bg-primary", delay: 0.14 },
  { x: 32, y: 40, color: "bg-emerald-400", delay: 0.18 },
];

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<PaymentResult state={{ status: "verifying" }} />}>
      <PaymentSuccessContent />
    </Suspense>
  );
}

function PaymentSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [state, setState] = useState<VerificationState>(() =>
    sessionId
      ? { status: "verifying" }
      : {
          status: "error",
          message:
            "This page is missing the Stripe checkout session, so there is nothing to confirm.",
        },
  );
  const hasStarted = useRef(false);

  useEffect(() => {
    // StrictMode e effect duibar chalte pare, tai ekbar e verify kori
    if (hasStarted.current || !sessionId) return;
    hasStarted.current = true;

    async function confirmPayment(id: string) {
      try {
        const result = await verifyCheckoutSession(id);

        // Session cookie cache e purono plan thake, tai fresh session niye ni
        await authClient.getSession({ query: { disableCookieCache: true } });

        setState({ status: "active", planName: result.planName });
        router.refresh();
      } catch (error) {
        setState({
          status: "error",
          message:
            error instanceof Error
              ? error.message
              : "We could not confirm this payment.",
        });
      }
    }

    void confirmPayment(sessionId);
  }, [router, sessionId]);

  return <PaymentResult state={state} />;
}

function PaymentResult({ state }: { state: VerificationState }) {
  const reduceMotion = useReducedMotion() ?? false;
  const isActive = state.status === "active";
  const isError = state.status === "error";

  const eyebrow = isError
    ? "Payment not confirmed"
    : isActive
      ? "Stripe checkout complete"
      : "Confirming payment";
  const eyebrowColor = isError
    ? "text-amber-700 dark:text-amber-300"
    : "text-emerald-700 dark:text-emerald-300";
  const title = isError
    ? "We could not confirm this payment"
    : isActive
      ? "Payment successful"
      : "Activating your Pro plan";
  const description = isError
    ? state.message
    : isActive
      ? `${state.planName} is now active. Free plan limits on posting and bookmarking no longer apply to your account.`
      : "Stripe sent you back safely. We are verifying the checkout session and upgrading your account.";

  return (
    <div className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-12">
      <div
        aria-hidden="true"
        className="bg-aurora bg-dot-grid absolute inset-0 -z-10 opacity-60"
      />
      <div className="page-wrap w-full">
        <motion.section
          aria-labelledby="payment-success-title"
          initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
          className="glass mx-auto max-w-xl rounded-3xl border-border/80 p-6 text-center shadow-xl shadow-foreground/5 sm:p-10"
        >
          <div className="relative mx-auto grid size-24 place-items-center">
            {isActive &&
              !reduceMotion &&
              confettiPieces.map((piece, index) => (
                <motion.span
                  key={index}
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0.55],
                    x: piece.x,
                    y: piece.y,
                    rotate: index % 2 === 0 ? 45 : -45,
                  }}
                  transition={{
                    duration: 0.72,
                    delay: piece.delay,
                    ease: "easeOut",
                  }}
                  className={`absolute left-1/2 top-1/2 size-2 rounded-sm ${piece.color}`}
                  style={{ marginLeft: -4, marginTop: -4 }}
                />
              ))}

            {isActive ? (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 240, damping: 18 }
                }
                className="grid size-20 place-items-center rounded-full bg-emerald-500/10 text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400"
              >
                <motion.svg
                  viewBox="0 0 24 24"
                  className="size-11"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="m5 12.5 4.5 4.5L19 7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={reduceMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.55,
                      delay: reduceMotion ? 0 : 0.15,
                      ease: "easeOut",
                    }}
                  />
                </motion.svg>
              </motion.div>
            ) : isError ? (
              <div className="grid size-20 place-items-center rounded-full bg-amber-500/10 text-amber-600 ring-1 ring-amber-500/20 dark:text-amber-400">
                <X className="size-9" strokeWidth={2.25} aria-hidden="true" />
              </div>
            ) : (
              <div className="grid size-20 place-items-center rounded-full bg-primary/10 ring-1 ring-primary/20">
                <span
                  aria-hidden="true"
                  className={`size-9 rounded-full border-4 border-primary/25 border-t-primary ${
                    reduceMotion ? "" : "animate-spin"
                  }`}
                />
              </div>
            )}
          </div>

          <div aria-live="polite">
            <p
              className={`mt-5 text-xs font-semibold tracking-[0.16em] uppercase ${eyebrowColor}`}
            >
              {eyebrow}
            </p>
            <h1
              id="payment-success-title"
              className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              {title}
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
              {description}
            </p>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {isError ? (
              <>
                <Button
                  render={<Link href="/pricing" />}
                  nativeButton={false}
                  className="h-11 rounded-full px-5 font-semibold"
                >
                  View plans
                  <ArrowRight aria-hidden="true" />
                </Button>
                <Button
                  render={<Link href="/dashboard" />}
                  nativeButton={false}
                  variant="outline"
                  className="h-11 rounded-full px-5 font-semibold"
                >
                  Go to Dashboard
                </Button>
              </>
            ) : (
              <>
                <Button
                  render={<Link href="/dashboard" />}
                  nativeButton={false}
                  className="h-11 rounded-full px-5 font-semibold"
                >
                  Go to Dashboard
                  <ArrowRight aria-hidden="true" />
                </Button>
                <Button
                  render={<Link href="/pricing" />}
                  nativeButton={false}
                  variant="outline"
                  className="h-11 rounded-full px-5 font-semibold"
                >
                  View plans
                </Button>
              </>
            )}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
