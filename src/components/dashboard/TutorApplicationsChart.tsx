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

const applicationActivity = [
  { month: "Jan", applicants: 3 },
  { month: "Feb", applicants: 5 },
  { month: "Mar", applicants: 4 },
  { month: "Apr", applicants: 8 },
  { month: "May", applicants: 7 },
  { month: "Jun", applicants: 12 },
];

export function TutorApplicationsChart() {
  return (
    <section className="mt-7 rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:p-6">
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
                  stopOpacity={0.3}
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
                borderRadius: "12px",
                color: "var(--popover-foreground)",
                boxShadow: "0 10px 30px rgb(0 0 0 / 0.12)",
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
              strokeWidth={2.5}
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
