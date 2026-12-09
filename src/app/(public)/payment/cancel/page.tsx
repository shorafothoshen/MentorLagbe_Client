"use client";

import Link from "next/link";
import { ArrowLeft, Home, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { Button } from "@/components/ui/Button";

export default function PaymentCancelPage() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <div className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-12">
      <div
        aria-hidden="true"
        className="bg-aurora bg-dot-grid absolute inset-0 -z-10 opacity-60"
      />
      <div className="page-wrap w-full">
        <motion.section
          aria-labelledby="payment-cancel-title"
          initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
          className="glass mx-auto max-w-xl rounded-3xl border-border/80 p-6 text-center shadow-xl shadow-foreground/5 sm:p-10"
        >
          <motion.div
            initial={reduceMotion ? false : { x: 0 }}
            animate={reduceMotion ? { x: 0 } : { x: [0, -3, 3, -2, 2, 0] }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.48, delay: 0.15, ease: "easeInOut" }
            }
            className="mx-auto grid size-20 place-items-center rounded-full bg-amber-500/10 text-amber-600 ring-1 ring-amber-500/20 dark:text-amber-400"
          >
            <X className="size-10" strokeWidth={2.25} aria-hidden="true" />
          </motion.div>

          <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase dark:text-amber-300">
            Demo payment state
          </p>
          <h1
            id="payment-cancel-title"
            className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Payment not completed
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
            No worries — you can review the plans and try again whenever
            you’re ready. This is a design preview; no payment was attempted.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              render={<Link href="/pricing" />}
              nativeButton={false}
              className="h-11 rounded-full px-5 font-semibold"
            >
              <ArrowLeft aria-hidden="true" />
              Back to Pricing
            </Button>
            <Button
              render={<Link href="/" />}
              nativeButton={false}
              variant="outline"
              className="h-11 rounded-full px-5 font-semibold"
            >
              <Home aria-hidden="true" />
              Go Home
            </Button>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
