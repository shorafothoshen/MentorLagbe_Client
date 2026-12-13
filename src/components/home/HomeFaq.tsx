import Link from "next/link";
import { ArrowRight, MessageCircleQuestion } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I find a tuition that fits my class and budget?",
    answer:
      "Open Browse Tuitions, then search by title or subject and narrow the results by class level and online or offline mode. Each card shows the monthly fee, tutor, location, and weekly schedule before you open the details.",
  },
  {
    question: "Who can apply for a tuition?",
    answer:
      "Student accounts can submit an application from the tuition details page with a phone number, preferred schedule, and learning note. The tutor can then accept or reject the request from their dashboard.",
  },
  {
    question: "How does a tutor publish a tuition?",
    answer:
      "Tutors create a tuition post from their dashboard. It stays pending until an admin approves it; approved and active posts then appear in the public tuition listings.",
  },
  {
    question: "What does the Pro plan change?",
    answer:
      "Pro students can save unlimited tuition bookmarks, while Pro tutors can publish unlimited tuition posts and receive the verified tutor benefit described on the pricing page. Checkout is handled through Stripe.",
  },
];

export function HomeFaq() {
  return (
    <section className="page-wrap section-space" aria-label="Frequently asked questions">
      <div className="grid gap-9 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
        <div>
          <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground shadow-md shadow-primary/10">
            <MessageCircleQuestion className="size-5" aria-hidden="true" />
          </span>
          <SectionHeading
            eyebrow="Questions, answered"
            title="Before you choose your mentor."
            description="A quick guide to finding, applying for, and publishing tuition on MentorLagbe."
          />
          <Link
            href="/about"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-primary/20 bg-card px-5 text-sm font-bold text-primary shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 motion-reduce:transform-none"
          >
            Learn how MentorLagbe works
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <Accordion className="mentor-card overflow-hidden px-5 sm:px-7">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`home-faq-${index + 1}`}
              className="border-border"
            >
              <AccordionTrigger className="py-5 text-left font-heading text-base font-bold text-foreground no-underline hover:no-underline sm:text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 pr-6 leading-7 text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
