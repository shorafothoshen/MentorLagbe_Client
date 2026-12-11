"use client";

import { AlertDialog } from "@base-ui/react/alert-dialog";

import { Button } from "@/components/ui/Button";

export function CancelApplicationDialog({
  open,
  applicationTitle,
  onOpenChange,
  onConfirm,
}: {
  open: boolean;
  applicationTitle?: string;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <AlertDialog.Popup className="fixed top-1/2 left-1/2 z-[51] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-2xl outline-none transition duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
          <AlertDialog.Title className="font-heading text-lg font-bold text-foreground">
            Cancel this application?
          </AlertDialog.Title>
          <AlertDialog.Description className="mt-2 text-sm leading-6 text-muted-foreground">
            {applicationTitle
              ? `Your pending application for “${applicationTitle}” will be marked as cancelled.`
              : "This pending application will be marked as cancelled."}
          </AlertDialog.Description>
          <div className="mt-6 flex flex-col-reverse justify-end gap-2 sm:flex-row">
            <AlertDialog.Close
              render={
                <Button
                  type="button"
                  variant="outline"
                  className="h-10 rounded-full px-4"
                >
                  Keep application
                </Button>
              }
            />
            <Button
              type="button"
              variant="destructive"
              className="h-10 rounded-full px-4"
              onClick={onConfirm}
            >
              Cancel application
            </Button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
