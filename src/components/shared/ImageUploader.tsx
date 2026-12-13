"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ImagePlus, Upload, UserRound } from "lucide-react";

export function ImageUploader({
  label = "Profile photo",
  shape = "circle",
  initialImage,
  onFileSelect,
}: {
  label?: string;
  shape?: "circle" | "banner";
  initialImage?: string;
  onFileSelect?: (file: File) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const previewUrlRef = useRef<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    initialImage ?? null,
  );
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const selectImage = (file?: File) => {
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Choose a JPEG, PNG, or WebP image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("The image must be 5 MB or smaller.");
      return;
    }

    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }

    const objectUrl = URL.createObjectURL(file);
    previewUrlRef.current = objectUrl;
    setPreviewUrl(objectUrl);
    setFileName(file.name);
    setError(null);
    onFileSelect?.(file);
  };

  const openFilePicker = () => inputRef.current?.click();

  return (
    <div
      onDragEnter={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={(event) => {
        event.preventDefault();
        setIsDragging(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setIsDragging(false);
        selectImage(event.dataTransfer.files[0]);
      }}
      className={`flex min-h-60 flex-col items-center justify-center rounded-[1.5rem] border border-dashed p-6 text-center shadow-inner transition-colors duration-150 motion-reduce:transition-none ${
        isDragging
          ? "border-primary bg-accent/25"
          : "border-border bg-secondary/35 hover:border-primary/45 hover:bg-accent/15"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        aria-label={`Choose ${label.toLowerCase()}`}
        onChange={(event) => {
          selectImage(event.target.files?.[0]);
          event.currentTarget.value = "";
        }}
      />

      <div
        className={`relative grid place-items-center overflow-hidden border border-border bg-background text-muted-foreground shadow-sm ${
          shape === "banner"
            ? "aspect-video w-full max-w-xl rounded-[1.25rem]"
            : "size-24 rounded-full"
        }`}
      >
        {previewUrl ? (
          <Image
            src={previewUrl}
            alt={`Selected ${label.toLowerCase()} preview`}
            fill
            unoptimized
            sizes="96px"
            className="object-cover"
          />
        ) : (
          shape === "banner" ? (
            <ImagePlus className="size-9" aria-hidden="true" />
          ) : (
            <UserRound className="size-9" aria-hidden="true" />
          )
        )}
      </div>
      <p className="mt-4 font-semibold text-foreground">
        {fileName ?? label}
      </p>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">
        Drag and drop an image here, or choose a file.
      </p>
      <button
        type="button"
        onClick={openFilePicker}
        className="mt-4 inline-flex h-10 items-center gap-2 rounded-full border border-primary/25 bg-card px-4 text-sm font-bold text-primary shadow-sm transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/35"
      >
        {fileName ? (
          <ImagePlus className="size-4" aria-hidden="true" />
        ) : (
          <Upload className="size-4" aria-hidden="true" />
        )}
        {fileName ? "Choose another" : "Choose image"}
      </button>
      <p className="mt-3 text-[11px] text-muted-foreground">
        Uploads securely when you save the form.
      </p>
      {error && (
        <p role="alert" className="mt-2 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
