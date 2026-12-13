import {
  ArrowDownRight,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { CountUp } from "@/components/shared/CountUp";

type StatsCardProps = {
  title: string;
  value: number | string;
  icon: LucideIcon;
  prefix?: string;
  suffix?: string;
  description?: string;
  trend?: {
    value: string;
    direction?: "up" | "down";
  };
};

export function StatsCard({
  title,
  value,
  icon: Icon,
  prefix,
  suffix,
  description,
  trend,
}: StatsCardProps) {
  const isPositiveTrend = trend?.direction !== "down";
  const TrendIcon = isPositiveTrend ? ArrowUpRight : ArrowDownRight;

  return (
    <article className="dashboard-card group relative overflow-hidden p-5 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 motion-reduce:transition-none sm:p-6">
      <span aria-hidden="true" className="pointer-events-none absolute -top-12 -right-12 size-32 rounded-full bg-accent/35 blur-2xl transition-transform duration-300 group-hover:scale-125 motion-reduce:transition-none" />
      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-muted-foreground">
            {title}
          </p>
          <p className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-foreground">
            {typeof value === "number" ? (
              <CountUp to={value} prefix={prefix} suffix={suffix} />
            ) : (
              value
            )}
          </p>
        </div>
        <span className="grid size-12 shrink-0 place-items-center rounded-[1.1rem] bg-[var(--mentor-lime)] text-[var(--mentor-deep)] shadow-lg shadow-primary/10 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3 motion-reduce:transition-none">
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </div>
      {(description || trend) && (
        <div className="relative mt-3 flex min-h-5 flex-wrap items-center gap-x-2 gap-y-1">
          {trend && (
            <span
              className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-bold ${
                isPositiveTrend ? "text-emerald-600 dark:text-emerald-400" : "text-destructive"
              }`}
            >
              <TrendIcon className="size-3.5" aria-hidden="true" />
              {trend.value}
            </span>
          )}
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
      )}
    </article>
  );
}
