"use client";

import { useEffect, useRef, useState } from "react";

import {
  CloudUpload,
  FileText,
  Trash2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import { cn } from "@/lib/utils";

const allowedTypes = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
];

const maximumSize = 10 * 1024 * 1024;

export default function PrescriptionUpload() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);

  const [preview, setPreview] = useState("");

  const [dragging, setDragging] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    if (!file) return;

    const url = URL.createObjectURL(file);

    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  function selectFile(selected?: File) {
    setError("");

    if (!selected) return;

    if (!allowedTypes.includes(selected.type)) {
      setError(
        "Please select a PDF, JPG, PNG or WEBP document."
      );

      return;
    }

    if (selected.size > maximumSize) {
      setError("The file must be smaller than 10 MB.");

      return;
    }

    if (selected.size === 0) {
      setError("The selected file is empty.");

      return;
    }

    setFile(selected);
  }

  function removeFile() {
    setFile(null);
    setPreview("");
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.webp"
        className="hidden"
        onChange={(event) => {
          selectFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />

      {!file ? (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);

            selectFile(event.dataTransfer.files[0]);
          }}
          className={cn(
            "flex min-h-[350px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-colors",
            dragging
              ? "border-primary bg-sage-light"
              : "border-sage bg-surface"
          )}
        >
          <CloudUpload
            size={58}
            strokeWidth={1.2}
            className="text-primary"
          />

          <h2 className="mt-6 font-heading text-2xl text-primary-dark">
            Select a sample prescription
          </h2>

          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            Drag and drop a document here or
            browse files from your device.
          </p>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-7 rounded-lg bg-primary px-7 py-4 text-sm font-semibold text-white hover:bg-primary-dark"
          >
            Choose Document
          </button>

          <p className="mt-5 text-xs text-muted">
            PDF, JPG, PNG or WEBP — maximum 10 MB
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <div className="flex flex-wrap items-center gap-4 border-b border-line p-5">
            <FileText
              size={26}
              strokeWidth={1.5}
              className="shrink-0 text-primary"
            />

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                {file.name}
              </p>

              <p className="mt-1 text-xs text-muted">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>

            <button
              type="button"
              aria-label="Replace document"
              onClick={() => inputRef.current?.click()}
              className="rounded-lg border border-line p-3 text-primary"
            >
              <RefreshCw size={18} />
            </button>

            <button
              type="button"
              aria-label="Remove document"
              onClick={removeFile}
              className="rounded-lg border border-line p-3 text-red-700"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="bg-surface p-4">
            {preview &&
              (file.type === "application/pdf" ? (
                <iframe
                  src={preview}
                  title="Sample prescription preview"
                  className="h-[550px] w-full rounded-lg border border-line bg-white"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={preview}
                  alt="Selected sample prescription"
                  className="mx-auto max-h-[600px] w-full object-contain"
                />
              ))}
          </div>

          {preview && (
            <div className="border-t border-line p-5">
              <a
                href={preview}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-primary underline"
              >
                Open document separately
              </a>
            </div>
          )}
        </div>
      )}

      {error && (
        <p
          role="alert"
          className="mt-4 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <div className="mt-5 flex items-start gap-3">
        <ShieldCheck
          size={20}
          className="shrink-0 text-primary"
        />

        <p className="text-xs leading-relaxed text-muted">
          Documents remain within your browser.
          Use fictional sample documents only.
          No prescription verification or medical
          approval is performed.
        </p>
      </div>
    </div>
  );
}