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
    <article className="group rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5 motion-reduce:transition-none">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-muted-foreground">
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
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary/15 via-primary/10 to-accent/35 text-primary transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none">
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </div>
      {(description || trend) && (
        <div className="mt-3 flex min-h-5 flex-wrap items-center gap-x-2 gap-y-1">
          {trend && (
            <span
              className={`inline-flex items-center gap-0.5 text-xs font-semibold ${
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
