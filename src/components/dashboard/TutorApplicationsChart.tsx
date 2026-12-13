"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function TutorApplicationsChart({
  applicationActivity,
}: {
  applicationActivity: { month: string; applicants: number }[];
}) {
  return (
    <section className="dashboard-card mt-7 p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="font-heading text-base font-bold tracking-tight text-foreground">
          Applicant activity
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Applications received over the last six months
        </p>
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={applicationActivity}
            margin={{ top: 8, right: 8, bottom: 0, left: -20 }}
          >
            <defs>
              <linearGradient
                id="tutor-applications-fill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="var(--primary)"
                  stopOpacity={0.38}
                />
                <stop
                  offset="95%"
                  stopColor="var(--primary)"
                  stopOpacity={0.02}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              stroke="var(--border)"
              strokeDasharray="4 5"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              dy={8}
            />
            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            />
            <Tooltip
              cursor={{ stroke: "var(--border)", strokeDasharray: "4 4" }}
              contentStyle={{
                backgroundColor: "var(--popover)",
                border: "1px solid var(--border)",
                borderRadius: "16px",
                color: "var(--popover-foreground)",
                boxShadow: "0 18px 45px color-mix(in oklch, var(--mentor-deep) 16%, transparent)",
              }}
              labelStyle={{
                color: "var(--muted-foreground)",
                marginBottom: "4px",
              }}
            />
            <Area
              type="monotone"
              dataKey="applicants"
              name="Applicants"
              stroke="var(--primary)"
              strokeWidth={3}
              fill="url(#tutor-applications-fill)"
              activeDot={{
                r: 5,
                fill: "var(--primary)",
                stroke: "var(--card)",
                strokeWidth: 3,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
