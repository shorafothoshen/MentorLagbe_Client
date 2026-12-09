"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/Button";
import { ImageUploader } from "@/components/shared/ImageUploader";
import type {
  Tuition,
  TuitionClassLevel,
  TuitionMode,
  TuitionSubject,
} from "@/types/tuition";

const subjectOptions = [
  "Math",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "Programming",
  "IELTS",
  "Accounting",
] as const satisfies readonly TuitionSubject[];

const classLevelOptions = [
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
  "HSC",
  "Admission",
  "University",
  "IELTS Preparation",
] as const satisfies readonly TuitionClassLevel[];

const modeOptions = ["Online", "Offline"] as const satisfies readonly TuitionMode[];

const tuitionFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(8, "Use at least 8 characters.")
    .max(100, "Keep the title under 100 characters."),
  subject: z.enum(subjectOptions),
  classLevel: z.enum(classLevelOptions),
  mode: z.enum(modeOptions),
  location: z
    .string()
    .trim()
    .min(2, "Enter a location.")
    .max(120, "Keep the location under 120 characters."),
  monthlyFee: z
    .string()
    .trim()
    .min(1, "Enter a monthly fee.")
    .regex(/^\d+$/, "Enter the fee as a whole number.")
    .transform(Number)
    .pipe(z.number().int().min(500, "Fee must be at least ৳500.").max(500000)),
  daysPerWeek: z
    .string()
    .trim()
    .min(1, "Enter the number of days.")
    .regex(/^\d+$/, "Enter a whole number from 1 to 7.")
    .transform(Number)
    .pipe(z.number().int().min(1).max(7)),
  description: z
    .string()
    .trim()
    .min(20, "Add at least 20 characters about the tuition.")
    .max(1200, "Keep the description under 1,200 characters."),
});

type TuitionFormInput = z.input<typeof tuitionFormSchema>;
export type TuitionFormValues = z.output<typeof tuitionFormSchema>;

type TuitionFormProps = {
  initialValues?: Tuition;
  submitLabel?: string;
  onSubmit?: (values: TuitionFormValues) => void | Promise<void>;
};

function FieldError({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs font-medium text-destructive">
      {children}
    </p>
  );
}

const fieldClassName =
  "mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 aria-invalid:border-destructive";

export function TuitionForm({
  initialValues,
  submitLabel = "Post tuition",
  onSubmit,
}: TuitionFormProps) {
  const form = useForm<TuitionFormInput, unknown, TuitionFormValues>({
    resolver: zodResolver(tuitionFormSchema),
    defaultValues: {
      title: initialValues?.title ?? "",
      subject: initialValues?.subject ?? "Math",
      classLevel: initialValues?.classLevel ?? "Class 9",
      mode: initialValues?.mode ?? "Online",
      location: initialValues?.location ?? "",
      monthlyFee: initialValues ? String(initialValues.monthlyFee) : "",
      daysPerWeek: initialValues ? String(initialValues.daysPerWeek) : "3",
      description: initialValues?.description ?? "",
    },
  });

  const submitForm = form.handleSubmit(async (values) => {
    if (onSubmit) {
      await onSubmit(values);
      return;
    }

    toast.success("Tuition preview saved", {
      description: "Your form details are ready in this local preview.",
    });
  });

  const errors = form.formState.errors;

  return (
    <form
      onSubmit={submitForm}
      noValidate
      className="mt-6 rounded-3xl border border-border/80 bg-card p-5 shadow-sm sm:p-7"
    >
      <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <label
            htmlFor="tuition-title"
            className="block text-sm font-semibold text-foreground"
          >
            Tuition title
          </label>
          <input
            id="tuition-title"
            placeholder="e.g. HSC Mathematics exam preparation"
            aria-invalid={Boolean(errors.title)}
            {...form.register("title")}
            className={fieldClassName}
          />
          <FieldError>{errors.title?.message}</FieldError>
        </div>

        <div>
          <label
            htmlFor="tuition-subject"
            className="block text-sm font-semibold text-foreground"
          >
            Subject
          </label>
          <select
            id="tuition-subject"
            aria-invalid={Boolean(errors.subject)}
            {...form.register("subject")}
            className={fieldClassName}
          >
            {subjectOptions.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
          <FieldError>{errors.subject?.message}</FieldError>
        </div>

        <div>
          <label
            htmlFor="tuition-class-level"
            className="block text-sm font-semibold text-foreground"
          >
            Class level
          </label>
          <select
            id="tuition-class-level"
            aria-invalid={Boolean(errors.classLevel)}
            {...form.register("classLevel")}
            className={fieldClassName}
          >
            {classLevelOptions.map((classLevel) => (
              <option key={classLevel} value={classLevel}>
                {classLevel}
              </option>
            ))}
          </select>
          <FieldError>{errors.classLevel?.message}</FieldError>
        </div>

        <div>
          <label
            htmlFor="tuition-mode"
            className="block text-sm font-semibold text-foreground"
          >
            Mode
          </label>
          <select
            id="tuition-mode"
            aria-invalid={Boolean(errors.mode)}
            {...form.register("mode")}
            className={fieldClassName}
          >
            {modeOptions.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
          <FieldError>{errors.mode?.message}</FieldError>
        </div>

        <div>
          <label
            htmlFor="tuition-location"
            className="block text-sm font-semibold text-foreground"
          >
            Location
          </label>
          <input
            id="tuition-location"
            placeholder="Area, city or Online"
            aria-invalid={Boolean(errors.location)}
            {...form.register("location")}
            className={fieldClassName}
          />
          <FieldError>{errors.location?.message}</FieldError>
        </div>

        <div>
          <label
            htmlFor="tuition-monthly-fee"
            className="block text-sm font-semibold text-foreground"
          >
            Monthly fee (৳)
          </label>
          <input
            id="tuition-monthly-fee"
            type="text"
            inputMode="numeric"
            placeholder="8000"
            aria-invalid={Boolean(errors.monthlyFee)}
            {...form.register("monthlyFee")}
            className={fieldClassName}
          />
          <FieldError>{errors.monthlyFee?.message}</FieldError>
        </div>

        <div>
          <label
            htmlFor="tuition-days-per-week"
            className="block text-sm font-semibold text-foreground"
          >
            Days per week
          </label>
          <input
            id="tuition-days-per-week"
            type="text"
            inputMode="numeric"
            placeholder="3"
            aria-invalid={Boolean(errors.daysPerWeek)}
            {...form.register("daysPerWeek")}
            className={fieldClassName}
          />
          <FieldError>{errors.daysPerWeek?.message}</FieldError>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="tuition-description"
            className="block text-sm font-semibold text-foreground"
          >
            Description
          </label>
          <textarea
            id="tuition-description"
            rows={5}
            placeholder="Describe the learning goals, expectations, and any useful details."
            aria-invalid={Boolean(errors.description)}
            {...form.register("description")}
            className={`${fieldClassName} h-auto min-h-32 resize-y py-3 leading-6`}
          />
          <FieldError>{errors.description?.message}</FieldError>
        </div>

        <div className="md:col-span-2">
          <p className="mb-2 block text-sm font-semibold text-foreground">
            Tuition image
          </p>
          <ImageUploader label="Tuition banner image" shape="banner" />
        </div>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 border-t border-border/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          This preview does not upload images or publish listings.
        </p>
        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="h-11 rounded-full px-6 font-semibold"
        >
          {form.formState.isSubmitting ? (
            <>
              <LoaderCircle
                className="size-4 animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
              Saving...
            </>
          ) : (
            submitLabel
          )}
        </Button>
      </div>
    </form>
  );
}
