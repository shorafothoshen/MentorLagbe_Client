"use client";

import { useState } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { createCheckoutSession } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { PRO_PLANS } from "@/lib/plans";

type Audience = "student" | "tutor";

type Plan = {
  name: string;
  description: string;
  price: string;
  period?: string;
  features: string[];
  popular?: boolean;
  action: string;
};

const plans: Record<Audience, { free: Plan; pro: Plan }> = {
  student: {
    free: {
      name: "Free",
      description: "A simple way to get started.",
      price: "Free",
      features: ["Save up to 5 tutor bookmarks", "Browse tutor and tuition listings"],
      action: "Get started",
    },
    pro: {
      name: "Pro",
      description: "More flexibility for your learning journey.",
      price: PRO_PLANS.student.price,
      period: PRO_PLANS.student.period,
      features: ["Priority booking", "Unlimited bookmarks"],
      popular: true,
      action: "Subscribe with Stripe",
    },
  },
  tutor: {
    free: {
      name: "Free",
      description: "Start sharing your teaching experience.",
      price: "Free",
      features: ["Post up to 2 tuitions", "Create your tutor profile"],
      action: "Get started",
    },
    pro: {
      name: "Pro",
      description: "More room to grow your tutoring practice.",
      price: PRO_PLANS.tutor.price,
      period: PRO_PLANS.tutor.period,
      features: ["Unlimited tuition posts", "Verified tutor badge"],
      popular: true,
      action: "Subscribe with Stripe",
    },
  },
};

function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="mt-7 space-y-4">
      {features.map((feature, index) => (
        <li key={feature} className="flex items-start gap-3 text-sm text-foreground">
          <Check
            className="mt-0.5 size-4 shrink-0 text-primary animate-in zoom-in-50 duration-300 motion-reduce:animate-none"
            style={{ animationDelay: `${index * 90}ms` }}
            aria-hidden="true"
          />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}

function PricingCard({
  plan,
  audience,
  isLoading,
  isActivePlan,
  onAction,
}: {
  plan: Plan;
  audience: Audience;
  isLoading: boolean;
  isActivePlan: boolean;
  onAction: (audience: Audience, isPro: boolean) => void;
}) {
  const content = (
    <div className="relative flex h-full min-h-[410px] flex-col rounded-[1.85rem] border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
            {plan.name}
          </h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {plan.description}
          </p>
        </div>
        {plan.popular && (
          <span className="shrink-0 rounded-full bg-accent px-3.5 py-1.5 text-xs font-extrabold text-accent-foreground shadow-sm">
            Most Popular
          </span>
        )}
      </div>

      <div className="mt-7 flex items-baseline gap-2">
        <span className="font-heading text-4xl font-extrabold tracking-tight text-foreground">
          {plan.price}
        </span>
        {plan.period && (
          <span className="text-sm text-muted-foreground">{plan.period}</span>
        )}
      </div>

      <FeatureList features={plan.features} />

      <Button
        type="button"
        disabled={isLoading || isActivePlan}
        onClick={() => onAction(audience, Boolean(plan.popular))}
        variant={plan.popular ? "default" : "outline"}
        className={`mt-auto h-11 w-full rounded-full ${
          plan.popular
            ? "shine bg-gradient-to-r from-primary to-primary/80 font-semibold text-primary-foreground shadow-sm"
            : "font-semibold"
        }`}
      >
        {isActivePlan
          ? "Pro plan active"
          : isLoading && plan.popular
            ? "Opening secure checkout..."
            : plan.action}
      </Button>
    </div>
  );

  if (!plan.popular) return content;

  return (
    <div className="relative h-full rounded-3xl p-[1.5px] shadow-lg shadow-primary/10 transition-transform duration-300 hover:scale-[1.015] motion-reduce:transform-none motion-reduce:transition-none md:scale-[1.025]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      >
        <div className="absolute -inset-full animate-[spin_10s_linear_infinite] bg-[conic-gradient(from_0deg,var(--primary),var(--accent),var(--primary))] motion-reduce:animate-none" />
      </div>
      <div className="relative h-full rounded-[calc(var(--radius-3xl)-1.5px)] bg-card p-[1.5px]">
        {content}
      </div>
    </div>
  );
}

export function PricingSection() {
  const router = useRouter();
  const { data: session, isPending: isSessionPending } = authClient.useSession();
  const [audience, setAudience] = useState<Audience>("student");
  const [isLoading, setIsLoading] = useState(false);

  const handlePlanAction = async (selectedAudience: Audience, isPro: boolean) => {
    if (isSessionPending) return;
    if (!session) {
      router.push(`/sign-up?role=${selectedAudience}`);
      return;
    }

    const userRole =
      session.user.role === "admin"
        ? "admin"
        : session.user.userRole === "tutor"
          ? "tutor"
          : "student";
    if (userRole !== selectedAudience) {
      toast.error(`Sign in with a ${selectedAudience} account to choose this plan.`);
      return;
    }

    if (!isPro) {
      router.push("/dashboard");
      return;
    }

    try {
      setIsLoading(true);
      const checkout = await createCheckoutSession();
      window.location.assign(checkout.url);
    } catch (error) {
      toast.error("Could not start Stripe checkout", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
      setIsLoading(false);
    }
  };

  return (
    <section className="section-space">
      <div className="page-wrap">
        <SectionHeading
          eyebrow="Straightforward pricing"
          title="Plans that grow with you."
          description="Choose a plan that fits your next step, whether you are finding a tutor or teaching."
          align="center"
        />

        <Tabs.Root
          value={audience}
          onValueChange={(value) => {
            if (value === "student" || value === "tutor") {
              setAudience(value);
            }
          }}
          className="mt-8"
        >
          <Tabs.List className="relative isolate mx-auto flex h-13 w-72 max-w-full items-center rounded-full border border-primary/15 bg-card p-1.5 shadow-md shadow-primary/10">
            <Tabs.Indicator className="pointer-events-none absolute left-[var(--active-tab-left)] top-[var(--active-tab-top)] z-0 h-[var(--active-tab-height)] w-[var(--active-tab-width)] rounded-full bg-primary shadow-md shadow-primary/25 transition-[left,top,width,height] duration-300 ease-out motion-reduce:transition-none" />
            <Tabs.Tab
              value="student"
              className="relative z-10 flex h-10 w-1/2 flex-1 items-center justify-center rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors aria-selected:font-semibold aria-selected:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-muted"
            >
              Student
            </Tabs.Tab>
            <Tabs.Tab
              value="tutor"
              className="relative z-10 flex h-10 w-1/2 flex-1 items-center justify-center rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors aria-selected:font-semibold aria-selected:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-muted"
            >
              Tutor
            </Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value={audience} className="mt-8 focus-visible:outline-none">
            <div
              key={audience}
              className="mx-auto grid max-w-4xl items-stretch gap-6 animate-in fade-in duration-300 motion-reduce:animate-none md:grid-cols-2"
            >
              <PricingCard
                plan={plans[audience].free}
                audience={audience}
                isLoading={isSessionPending}
                isActivePlan={false}
                onAction={handlePlanAction}
              />
              <PricingCard
                plan={plans[audience].pro}
                audience={audience}
                isLoading={isLoading || isSessionPending}
                isActivePlan={
                  session?.user.plan === "pro" &&
                  (audience === "tutor"
                    ? session.user.userRole === "tutor"
                    : session.user.userRole === "student")
                }
                onAction={handlePlanAction}
              />
            </div>
          </Tabs.Panel>
        </Tabs.Root>
      </div>
    </section>
  );
}
