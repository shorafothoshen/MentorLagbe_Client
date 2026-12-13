"use client";

import { Select } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";

import type { AdminUser, AdminUserRole } from "@/types/dashboard";

const roleOptions: { label: AdminUserRole; value: AdminUserRole }[] = [
  { label: "Student", value: "Student" },
  { label: "Tutor", value: "Tutor" },
  { label: "Admin", value: "Admin" },
];

export function RoleSelect({
  user,
  onChange,
}: {
  user: AdminUser;
  onChange: (userId: string, role: AdminUserRole) => void;
}) {
  return (
    <Select.Root
      items={roleOptions}
      value={user.role}
      onValueChange={(role) => {
        const selectedRole = roleOptions.find((option) => option.value === role);
        if (selectedRole) onChange(user.id, selectedRole.value);
      }}
    >
      <Select.Trigger
        aria-label={`Role for ${user.name}`}
        className="flex h-10 min-w-32 items-center justify-between gap-2 rounded-full border border-input bg-card px-3.5 text-left text-sm font-semibold text-foreground shadow-sm outline-none transition-colors hover:border-primary/40 hover:bg-secondary/60 focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-accent/35"
      >
        <Select.Value />
        <Select.Icon className="text-muted-foreground">
          <ChevronDown className="size-4" aria-hidden="true" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner className="mentor-dashboard mentor-dashboard-portal z-[70] outline-none" sideOffset={5}>
          <Select.Popup className="min-w-(--anchor-width) overflow-hidden rounded-[1.25rem] border border-border bg-popover p-1 text-popover-foreground shadow-2xl ring-1 ring-foreground/10">
            <Select.List className="space-y-0.5">
              {roleOptions.map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className="relative flex cursor-default items-center rounded-full py-2 pr-9 pl-3 text-sm font-medium outline-none select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground"
                >
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator className="absolute right-3 inline-flex items-center justify-center">
                    <Check className="size-4" aria-hidden="true" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
