"use client";

import { useState } from "react";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Dialog } from "@base-ui/react/dialog";
import { Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/dashboard/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/switch";
import { TuitionForm } from "@/components/tuition/TuitionForm";
import type { Tuition } from "@/types/tuition";
import { MOCK_TUTOR_TUITIONS } from "@/lib/mock-tutor-data";

function formatStatus(status: Tuition["approvalStatus"]) {
  return status;
}

export default function MyTuitionsPage() {
  const [tuitions, setTuitions] = useState(MOCK_TUTOR_TUITIONS);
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

  const toggleTuition = (tuitionId: string, isActive: boolean) => {
    setTuitions((current) =>
      current.map((tuition) =>
        tuition._id === tuitionId ? { ...tuition, isActive } : tuition,
      ),
    );
    toast.success(isActive ? "Tuition opened" : "Tuition closed", {
      description: "The listing status was updated in this preview.",
    });
  };

  const updateTuition = (values: {
    title: string;
    subject: Tuition["subject"];
    classLevel: Tuition["classLevel"];
    mode: Tuition["mode"];
    location: string;
    monthlyFee: number;
    daysPerWeek: number;
    description: string;
  }) => {
    if (!editingTuition) return;

    setTuitions((current) =>
      current.map((tuition) =>
        tuition._id === editingTuition._id
          ? { ...tuition, ...values }
          : tuition,
      ),
    );
    setEditingTuitionId(null);
    toast.success("Tuition updated", {
      description: "Your changes are saved in this preview.",
    });
  };

  const deleteTuition = () => {
    if (!deletingTuition) return;

    setTuitions((current) =>
      current.filter((tuition) => tuition._id !== deletingTuition._id),
    );
    setDeletingTuitionId(null);
    toast.success("Tuition deleted", {
      description: `“${deletingTuition.title}” was removed from your listings.`,
    });
  };

  const columns: DataTableColumn<Tuition>[] = [
    { key: "title", header: "Tuition" },
    {
      key: "approvalStatus",
      header: "Approval status",
      cell: (tuition) => (
        <StatusBadge label={formatStatus(tuition.approvalStatus)} />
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
            Edit
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 rounded-full px-3 text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={() => setDeletingTuitionId(tuition._id)}
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
            Delete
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
      <DataTable
        title="Tuition listings"
        columns={columns}
        rows={tuitions}
        getRowKey={(tuition) => tuition._id}
        emptyTitle="No tuition posts yet"
        emptyDescription="Post a tuition to start connecting with students."
      />

      <Dialog.Root
        open={Boolean(editingTuition)}
        onOpenChange={(open) => {
          if (!open) setEditingTuitionId(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
          <Dialog.Popup className="fixed top-1/2 left-1/2 z-[51] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-border bg-card p-5 text-card-foreground shadow-2xl outline-none transition duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Dialog.Title className="font-heading text-xl font-bold text-foreground">
                  Edit tuition
                </Dialog.Title>
                <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                  Update the details of this listing.
                </Dialog.Description>
              </div>
              <Dialog.Close
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Close edit tuition dialog"
                    className="shrink-0 rounded-full"
                  >
                    <X aria-hidden="true" />
                  </Button>
                }
              />
            </div>
            {editingTuition && (
              <TuitionForm
                key={editingTuition._id}
                initialValues={editingTuition}
                submitLabel="Save changes"
                onSubmit={updateTuition}
              />
            )}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>

      <AlertDialog.Root
        open={Boolean(deletingTuition)}
        onOpenChange={(open) => {
          if (!open) setDeletingTuitionId(null);
        }}
      >
        <AlertDialog.Portal>
          <AlertDialog.Backdrop className="fixed inset-0 z-[60] bg-foreground/30 backdrop-blur-sm transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
          <AlertDialog.Popup className="fixed top-1/2 left-1/2 z-[61] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-2xl outline-none transition duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <AlertDialog.Title className="font-heading text-lg font-bold text-foreground">
              Delete this tuition?
            </AlertDialog.Title>
            <AlertDialog.Description className="mt-2 text-sm leading-6 text-muted-foreground">
              {deletingTuition
                ? `“${deletingTuition.title}” will be removed from your listings.`
                : "This tuition will be removed from your listings."}
            </AlertDialog.Description>
            <div className="mt-6 flex flex-col-reverse justify-end gap-2 sm:flex-row">
              <AlertDialog.Close
                render={
                  <Button
                    type="button"
                    variant="outline"
                    className="h-10 rounded-full px-4"
                  >
                    Keep tuition
                  </Button>
                }
              />
              <Button
                type="button"
                variant="destructive"
                className="h-10 rounded-full px-4"
                onClick={deleteTuition}
              >
                Delete tuition
              </Button>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </>
  );
}
