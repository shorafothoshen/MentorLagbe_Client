"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { AdminUserRole } from "@/types/dashboard";

type AdminOverviewChartsProps = {
  totalUsers: number;
  usersByRole: Record<"student" | "tutor" | "admin", number>;
  revenueByMonth: { month: string; revenue: number }[];
};

const roleColors: Record<AdminUserRole, string> = {
  Student: "var(--primary)",
  Tutor: "var(--accent)",
  Admin: "var(--muted-foreground)",
};

const formatCurrency = (amount: number) =>
  `৳${new Intl.NumberFormat("en-BD").format(amount)}`;

const tooltipStyle = {
  backgroundColor: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: "12px",
  color: "var(--popover-foreground)",
  boxShadow: "0 10px 30px rgb(0 0 0 / 0.12)",
};

export function AdminOverviewCharts({
  totalUsers,
  usersByRole,
  revenueByMonth,
}: AdminOverviewChartsProps) {
  const roleCounts = [
    { role: "Student" as const, users: usersByRole.student },
    { role: "Tutor" as const, users: usersByRole.tutor },
    { role: "Admin" as const, users: usersByRole.admin },
  ];

  return (
    <div className="mt-7 grid gap-5 xl:grid-cols-[1.4fr_1fr]">
      <section className="min-w-0 rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-5">
          <h2 className="font-heading text-base font-bold tracking-tight text-foreground">
            Revenue
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Monthly revenue over the last six months
          </p>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={revenueByMonth}
              margin={{ top: 8, right: 8, bottom: 0, left: -12 }}
            >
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
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                tickFormatter={(value: number) => `${Math.round(value / 1000)}k`}
              />
              <Tooltip
                cursor={{ fill: "var(--muted)", opacity: 0.3 }}
                contentStyle={tooltipStyle}
                labelStyle={{
                  color: "var(--muted-foreground)",
                  marginBottom: "4px",
                }}
                formatter={(value) => [formatCurrency(Number(value)), "Revenue"]}
              />
              <Bar
                dataKey="revenue"
                name="Revenue"
                fill="var(--primary)"
                radius={[7, 7, 0, 0]}
                maxBarSize={44}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="min-w-0 rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-2">
          <h2 className="font-heading text-base font-bold tracking-tight text-foreground">
            User roles
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Current members by account type
          </p>
        </div>
        <div className="relative mx-auto h-64 w-full max-w-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={roleCounts}
                dataKey="users"
                nameKey="role"
                innerRadius={68}
                outerRadius={98}
                paddingAngle={4}
                stroke="var(--card)"
                strokeWidth={3}
              >
                {roleCounts.map((entry) => (
                  <Cell key={entry.role} fill={roleColors[entry.role]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value) => [Number(value), "Users"]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-heading text-3xl font-extrabold tracking-tight text-foreground">
              {totalUsers}
            </span>
            <span className="text-xs text-muted-foreground">members</span>
          </div>
        </div>
        <ul className="mt-1 grid grid-cols-3 gap-2">
          {roleCounts.map((entry) => (
            <li
              key={entry.role}
              className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground"
            >
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: roleColors[entry.role] }}
                aria-hidden="true"
              />
              {entry.role}
              <span className="font-semibold text-foreground">
                {entry.users}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
