"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import {
  TuitionForm,
  type TuitionFormValues,
} from "@/components/tuition/TuitionForm";
import type { Tuition } from "@/types/tuition";

export function EditTuitionDialog({
  tuition,
  onOpenChange,
  onSubmit,
}: {
  tuition?: Tuition;
  onOpenChange: (open: boolean) => void;
  onSubmit: (
    values: TuitionFormValues & { bannerImage: string },
  ) => void | Promise<void>;
}) {
  return (
    <Dialog.Root open={Boolean(tuition)} onOpenChange={onOpenChange}>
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
          {tuition && (
            <TuitionForm
              key={tuition._id}
              initialValues={tuition}
              submitLabel="Save changes"
              onSubmit={onSubmit}
            />
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
