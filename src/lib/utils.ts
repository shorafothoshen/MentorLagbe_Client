export { cn } from "cn";

export function formatStatus(status: string) {
  return status.length === 0 ? status : status[0].toUpperCase() + status.slice(1);
}

export function formatMediumDate(value: string) {
  return new Intl.DateTimeFormat("en-BD", { dateStyle: "medium" }).format(
    new Date(value),
  );
}

export function formatCurrency(amount: number) {
  return `৳${new Intl.NumberFormat("en-BD").format(amount)}`;
}
