import type { ReactNode } from "react";
import { Inbox } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type EmptyStateProps = {
  title: string;
  description: string;
  icon?: LucideIcon;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  description,
  icon: Icon = Inbox,
  action,
  className,
}: EmptyStateProps) {
  return (
    <section
      role="status"
      className={cn(
        "dashboard-soft-panel border-dashed px-6 py-12 text-center",
        className,
      )}
    >
      <span className="mx-auto grid size-14 place-items-center rounded-[1.25rem] bg-[var(--mentor-lime)] text-[var(--mentor-deep)] shadow-lg shadow-primary/10">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h2 className="mt-5 font-heading text-xl font-extrabold tracking-tight text-foreground">
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
        {description}
      </p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </section>
  );
}
