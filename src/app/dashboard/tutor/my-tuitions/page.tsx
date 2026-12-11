"use client";

import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { DeleteTuitionDialog } from "@/components/dashboard/DeleteTuitionDialog";
import {
  DataTable,
  type DataTableColumn,
} from "@/components/dashboard/DataTable";
import { EditTuitionDialog } from "@/components/dashboard/EditTuitionDialog";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/switch";
import type { Tuition } from "@/types/tuition";
import {
  deleteTuition as deleteTuitionRequest,
  getMyTuitions,
  setTuitionActive,
  updateTuition as updateTuitionRequest,
} from "@/lib/api";

export default function MyTuitionsPage() {
  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [editingTuitionId, setEditingTuitionId] = useState<string | null>(null);
  const [deletingTuitionId, setDeletingTuitionId] = useState<string | null>(
    null,
  );
  const editingTuition = tuitions.find(
    (tuition) => tuition._id === editingTuitionId,
  );
  const deletingTuition = tuitions.find(
    (tuition) => tuition._id === deletingTuitionId,
  );

  useEffect(() => {
    let active = true;
    void getMyTuitions()
      .then((result) => {
        if (active) setTuitions(result);
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(
            error instanceof Error ? error.message : "Could not load tuitions.",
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

  const toggleTuition = async (tuitionId: string, isActive: boolean) => {
    try {
      const updatedTuition = await setTuitionActive(tuitionId, isActive);
      setTuitions((current) =>
        current.map((tuition) =>
          tuition._id === tuitionId ? updatedTuition : tuition,
        ),
      );
      toast.success(isActive ? "Tuition opened" : "Tuition closed");
    } catch (error) {
      toast.error("Could not update tuition status", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    }
  };

  const updateTuition = async (
    values: Parameters<typeof updateTuitionRequest>[1],
  ) => {
    if (!editingTuition) return;
    const updatedTuition = await updateTuitionRequest(editingTuition._id, values);
    setTuitions((current) =>
      current.map((tuition) =>
        tuition._id === editingTuition._id ? updatedTuition : tuition,
      ),
    );
    setEditingTuitionId(null);
    toast.success("Tuition updated");
  };

  const deleteTuition = async () => {
    if (!deletingTuition) return;

    try {
      await deleteTuitionRequest(deletingTuition._id);
      setTuitions((current) =>
        current.filter((tuition) => tuition._id !== deletingTuition._id),
      );
      setDeletingTuitionId(null);
      toast.success("Tuition deleted");
    } catch (error) {
      toast.error("Could not delete tuition", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    }
  };

  const columns: DataTableColumn<Tuition>[] = [
    { key: "title", header: "Tuition" },
    {
      key: "approvalStatus",
      header: "Approval status",
      cell: (tuition) => (
        <StatusBadge label={tuition.approvalStatus} />
      ),
    },
    {
      key: "isActive",
      header: "Active / Closed",
      cell: (tuition) => (
        <Switch
          checked={tuition.isActive}
          aria-label={`Set ${tuition.title} active or closed`}
          onCheckedChange={(isActive) =>
            toggleTuition(tuition._id, isActive)
          }
        />
      ),
    },
    {
      key: "_id",
      header: "Actions",
      cell: (tuition) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 rounded-full px-3"
            onClick={() => setEditingTuitionId(tuition._id)}
          >
            <Pencil className="size-3.5" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 rounded-full px-3 text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={() => setDeletingTuitionId(tuition._id)}
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <h1 className="text-3xl font-bold">My tuitions</h1>
      <p className="muted mt-2">
        Manage each listing, its approval status, and visibility.
      </p>
      {loadError && (
        <p role="alert" className="mt-5 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
          {loadError}
        </p>
      )}
      <DataTable
        title="Tuition listings"
        columns={columns}
        rows={tuitions}
        getRowKey={(tuition) => tuition._id}
        emptyTitle={isLoading ? "Loading tuition posts…" : "No tuition posts yet"}
        emptyDescription={isLoading ? "Your listings are loading." : "Post a tuition to start connecting with students."}
      />

      <EditTuitionDialog
        tuition={editingTuition}
        onOpenChange={(open) => {
          if (!open) setEditingTuitionId(null);
        }}
        onSubmit={updateTuition}
      />

      <DeleteTuitionDialog
        open={Boolean(deletingTuition)}
        tuitionTitle={deletingTuition?.title}
        onOpenChange={(open) => {
          if (!open) setDeletingTuitionId(null);
        }}
        onConfirm={deleteTuition}
      />
    </>
  );
}
