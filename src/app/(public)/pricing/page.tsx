import { Check, X } from "lucide-react";

import { PricingSection } from "@/components/home/PricingSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const comparisonRows: {
  feature: string;
  free: string | null;
  pro: string | null;
  price?: boolean;
}[] = [
  {
    feature: "Monthly subscription",
    free: "Free",
    pro: "$10 / month for students · $15 / month for tutors",
    price: true,
  },
  { feature: "Tutor tuition posts", free: "Up to 2", pro: "Unlimited" },
  { feature: "Student tutor bookmarks", free: "Up to 5", pro: "Unlimited" },
  { feature: "Student priority booking", free: null, pro: "Included" },
  { feature: "Verified tutor badge", free: null, pro: "Included" },
  {
    feature: "Browse tutor and tuition listings",
    free: "Included",
    pro: "Included",
  },
];

const faqs = [
  {
    question: "What can I do with a free plan?",
    answer:
      "Students can browse listings and save up to 5 tutor bookmarks. Tutors can create a profile and post up to 2 tuitions.",
  },
  {
    question: "What do I get with Pro?",
    answer:
      "Student Pro includes priority booking and unlimited bookmarks. Tutor Pro includes unlimited tuition posts and a verified tutor badge.",
  },
  {
    question: "How much does Pro cost?",
    answer:
      "Student Pro is $10 per month, and Tutor Pro is $15 per month. The pricing cards show the plan for each account type.",
  },
  {
    question: "Can I subscribe or manage a payment here?",
    answer:
      "This page is a design preview. The Subscribe with Stripe buttons are not connected to billing or payment processing yet.",
  },
  {
    question: "Which plan should I choose?",
    answer:
      "Choose the Student tab if you are looking for a tutor, or the Tutor tab if you teach. You can compare the free and Pro features above before deciding.",
  },
];

function PlanValue({
  value,
  price = false,
}: {
  value: string | null;
  price?: boolean;
}) {
  if (!value) {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        <X className="size-4 shrink-0 text-muted-foreground/70" aria-hidden="true" />
        <span>Not included</span>
      </span>
    );
  }

  if (price) {
    return <span className="text-sm font-semibold text-foreground">{value}</span>;
  }

  return (
    <span className="inline-flex items-center gap-2 text-sm text-foreground">
      <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
      <span>{value}</span>
    </span>
  );
}

export default function PricingPage() {
  return (
    <>
      <header className="relative isolate overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-36">
        <div
          aria-hidden="true"
          className="bg-aurora bg-dot-grid absolute inset-0 -z-10 opacity-60"
        />
        <div className="page-wrap">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-semibold tracking-wide text-primary">
              Plans &amp; pricing
            </span>
            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Good learning starts with a plan that fits.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Start for free, then choose extra tools for your learning or
              teaching journey when you need them.
            </p>
          </div>
        </div>
      </header>

      <PricingSection />

      <section
        className="section-space pt-0"
        aria-label="Plan comparison"
      >
        <div className="page-wrap">
          <SectionHeading
            label="Compare plans"
            title="See what’s included."
            subtitle="A quick side-by-side look at the free and Pro memberships."
            align="center"
            className="mb-9"
          />

          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <caption className="sr-only">
                  Comparison of MentorLagbe Free and Pro membership features
                </caption>
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th
                      scope="col"
                      className="w-[36%] px-5 py-4 text-sm font-semibold text-muted-foreground sm:px-7"
                    >
                      Feature
                    </th>
                    <th
                      scope="col"
                      className="w-[25%] px-5 py-4 text-sm font-bold text-foreground sm:px-7"
                    >
                      Free
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-sm font-bold text-primary sm:px-7"
                    >
                      Pro
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {comparisonRows.map((row) => (
                    <tr key={row.feature} className="align-middle">
                      <th
                        scope="row"
                        className="px-5 py-4 text-sm font-semibold text-foreground sm:px-7"
                      >
                        {row.feature}
                      </th>
                      <td className="px-5 py-4 sm:px-7">
                        <PlanValue value={row.free} price={row.price} />
                      </td>
                      <td className="px-5 py-4 sm:px-7">
                        <PlanValue value={row.pro} price={row.price} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-center text-xs leading-5 text-muted-foreground">
            Prices and payment actions are a visual preview and do not process
            payments.
          </p>
        </div>
      </section>

      <section
        className="section-space pt-0"
        aria-label="Pricing frequently asked questions"
      >
        <div className="page-wrap">
          <SectionHeading
            label="FAQ"
            title="Questions about pricing?"
            subtitle="A few helpful details before you choose a plan."
            align="center"
            className="mb-9"
          />

          <Accordion className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-border bg-card px-5 sm:px-7">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`pricing-faq-${index + 1}`}
                className="border-border"
              >
                <AccordionTrigger className="py-5 text-left text-sm font-semibold text-foreground no-underline hover:no-underline sm:text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 pr-8 leading-7 text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
