import type { LucideIcon } from "lucide-react";

import { SpotlightCard } from "@/components/shared/SpotlightCard";

export type Benefit = {
  title: string;
  description: string;
  Icon: LucideIcon;
  className?: string;
};

export function BenefitCard({ benefit }: { benefit: Benefit }) {
  const { Icon } = benefit;

  return (
    <SpotlightCard
      className={`min-h-56 rounded-[1.65rem] p-5 shadow-sm hover:shadow-xl hover:shadow-primary/10 sm:p-6 ${benefit.className ?? ""}`}
    >
      <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground shadow-md shadow-primary/10">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h3 className="font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl">
        {benefit.title}
      </h3>
      <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
        {benefit.description}
      </p>
    </SpotlightCard>
  );
}
