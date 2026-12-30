"use client";

import { useEffect, useState } from "react";

import {
  UploadCloud,
  FileText,
  X,
} from "lucide-react";

export default function ReportsPage() {
  const [file, setFile] = useState<File | null>(null);

  const [preview, setPreview] = useState("");

  const [error, setError] = useState("");

  useEffect(() => {
    if (!file) return;

    const url = URL.createObjectURL(file);

    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  function handleFile(selected?: File) {
    setError("");

    if (!selected) return;

    if (selected.type !== "application/pdf") {
      setError("Please select a PDF document.");
      return;
    }

    if (selected.size > 10 * 1024 * 1024) {
      setError("The document must be under 10 MB.");
      return;
    }

    setFile(selected);
  }

  return (
    <div>
      <h1 className="font-heading text-3xl text-primary-dark sm:text-4xl">
        Medical reports
      </h1>

      <p className="mt-3 text-sm text-muted">
        Explore the local document preview interface.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
        {!file ? (
          <label className="flex min-h-[300px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-sage bg-surface p-8 text-center transition-colors hover:bg-sage-light">
            <UploadCloud
              size={48}
              strokeWidth={1.3}
              className="text-primary"
            />

            <h2 className="mt-5 font-heading text-xl text-primary-dark">
              Select a sample report
            </h2>

            <p className="mt-3 text-xs text-muted">
              PDF documents up to 10 MB
            </p>

            <span className="mt-6 rounded-lg bg-primary px-6 py-3 text-sm text-white">
              Choose File
            </span>

            <input
              type="file"
              accept="application/pdf"
              className="sr-only"
              onChange={(event) =>
                handleFile(event.target.files?.[0])
              }
            />
          </label>
        ) : (
          <>
            <div className="mb-5 flex items-center gap-4">
              <FileText
                size={25}
                className="shrink-0 text-primary"
              />

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {file.name}
                </p>

                <p className="mt-1 text-xs text-muted">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>

              <button
                type="button"
                aria-label="Remove document"
                onClick={() => {
                  setFile(null);
                  setPreview("");
                }}
                className="rounded-lg border border-line p-3"
              >
                <X size={19} />
              </button>
            </div>

            {preview && (
              <>
                <iframe
                  title="Sample PDF preview"
                  src={preview}
                  className="h-[65vh] w-full rounded-xl border border-line"
                />

                <a
                  href={preview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm text-primary underline"
                >
                  Open PDF separately
                </a>
              </>
            )}
          </>
        )}

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-700">
            {error}
          </p>
        )}

        <p className="mt-5 text-xs leading-relaxed text-muted">
          Use sample documents only. Files remain
          local to your browser and are not saved
          or transmitted.
        </p>
      </div>
    </div>
  );
}