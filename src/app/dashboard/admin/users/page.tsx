"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/dashboard/DataTable";
import { RoleSelect } from "@/components/dashboard/RoleSelect";
import { updateAdminUserRole, getAdminUsers } from "@/lib/api";
import type { AdminUser, AdminUserRole } from "@/types/dashboard";

const roleValues: Record<AdminUserRole, "student" | "tutor" | "admin"> = {
  Student: "student",
  Tutor: "tutor",
  Admin: "admin",
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void getAdminUsers()
      .then(({ items }) => {
        if (active) setUsers(items);
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(
            error instanceof Error ? error.message : "Could not load users.",
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateRole = async (userId: string, role: AdminUserRole) => {
    const user = users.find((item) => item.id === userId);
    if (!user || user.role === role) return;

    try {
      await updateAdminUserRole(userId, roleValues[role]);
      setUsers((current) =>
        current.map((item) => (item.id === userId ? { ...item, role } : item)),
      );
      toast.success("User role updated", {
        description: `${user.name} is now listed as ${role}.`,
      });
    } catch (error) {
      toast.error("Could not update user role", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    }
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
      {loadError && (
        <p role="alert" className="mt-5 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
          {loadError}
        </p>
      )}
      <DataTable
        title={`${users.length} platform members`}
        columns={columns}
        rows={users}
        getRowKey={(user) => user.id}
        isLoading={isLoading}
        emptyTitle="No users found"
        emptyDescription="New platform members will appear here."
      />
    </>
  );
}
