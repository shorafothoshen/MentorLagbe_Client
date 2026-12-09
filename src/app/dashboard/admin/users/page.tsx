"use client";

import { useState } from "react";
import { Select } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import { toast } from "sonner";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/dashboard/DataTable";
import { MOCK_ADMIN_USERS, type AdminUser, type AdminUserRole } from "@/lib/mock-admin-data";

const roleOptions: { label: AdminUserRole; value: AdminUserRole }[] = [
  { label: "Student", value: "Student" },
  { label: "Tutor", value: "Tutor" },
  { label: "Admin", value: "Admin" },
];

function RoleSelect({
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
        className="flex h-9 min-w-32 items-center justify-between gap-2 rounded-lg border border-input bg-background px-3 text-left text-sm text-foreground outline-none transition-colors hover:border-primary/35 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
      >
        <Select.Value />
        <Select.Icon className="text-muted-foreground">
          <ChevronDown className="size-4" aria-hidden="true" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner className="z-[70] outline-none" sideOffset={5}>
          <Select.Popup className="min-w-(--anchor-width) overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-lg ring-1 ring-foreground/10">
            <Select.List className="p-1">
              {roleOptions.map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className="relative flex cursor-default items-center rounded-lg py-2 pr-9 pl-3 text-sm outline-none select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground"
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

export default function AdminUsersPage() {
  const [users, setUsers] = useState(MOCK_ADMIN_USERS);

  const updateRole = (userId: string, role: AdminUserRole) => {
    const user = users.find((item) => item.id === userId);
    if (!user || user.role === role) return;

    setUsers((current) =>
      current.map((item) => (item.id === userId ? { ...item, role } : item)),
    );
    toast.success("User role updated", {
      description: `${user.name} is now listed as ${role}.`,
    });
  };

  const columns: DataTableColumn<AdminUser>[] = [
    { key: "name", header: "Name" },
    { key: "email", header: "Email" },
    {
      key: "role",
      header: "Role",
      cell: (user) => <RoleSelect user={user} onChange={updateRole} />,
    },
    { key: "joined", header: "Joined" },
  ];

  return (
    <>
      <h1 className="text-3xl font-bold">Users</h1>
      <p className="muted mt-2">Review member accounts and update their roles.</p>
      <DataTable
        title={`${users.length} platform members`}
        columns={columns}
        rows={users}
        getRowKey={(user) => user.id}
        emptyTitle="No users found"
        emptyDescription="New platform members will appear here."
      />
    </>
  );
}
