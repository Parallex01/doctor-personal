"use client";

import { useEffect, useState } from "react";

import {
  X,
  ZoomIn,
  ZoomOut,
  Download,
  Maximize,
  FileText,
} from "lucide-react";

import type { Credential } from "@/types/doctor";

interface CertificateViewerProps {
  credential: Credential;
  onClose: () => void;
}

export default function CertificateViewer({
  credential,
  onClose,
}: CertificateViewerProps) {
  const [zoom, setZoom] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 sm:p-8"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={`flex w-full flex-col overflow-hidden rounded-2xl bg-white ${
          fullscreen
            ? "h-full max-w-none"
            : "max-h-[90dvh] max-w-5xl"
        }`}
      >
        {/* Header */}

        <div className="flex items-center justify-between gap-4 border-b border-line p-5 sm:p-6">
          <div>
            <h2
              id="certificate-title"
              className="font-heading text-xl text-primary-dark"
            >
              {credential.title}
            </h2>

            <p className="mt-1 text-xs text-muted">
              {credential.institution}
            </p>
          </div>

          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close certificate viewer"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line hover:bg-surface"
          >
            <X size={20} />
          </button>
        </div>

        {/* Document */}

        <div className="min-h-[300px] flex-1 overflow-auto bg-surface p-6 sm:p-10">
          {credential.document ? (
            <div
              className="mx-auto"
              style={{
                width: `${zoom * 100}%`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={credential.document}
                alt={credential.title}
                className="mx-auto h-auto w-full rounded-lg border border-line"
              />
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
              <FileText
                size={56}
                strokeWidth={1}
                className="text-sage"
              />

              <h3 className="mt-5 font-heading text-xl text-primary">
                Document not available
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                The original certificate has not yet
                been provided for this demonstration profile.
              </p>
            </div>
          )}
        </div>

        {/* Controls */}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line p-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Zoom out"
              disabled={!credential.document || zoom <= 1}
              onClick={() =>
                setZoom((value) => Math.max(1, value - 0.25))
              }
              className="rounded-lg border border-line p-3 disabled:opacity-40"
            >
              <ZoomOut size={18} />
            </button>

            <span className="min-w-14 text-center text-sm">
              {Math.round(zoom * 100)}%
            </span>

            <button
              type="button"
              aria-label="Zoom in"
              disabled={!credential.document || zoom >= 3}
              onClick={() =>
                setZoom((value) => Math.min(3, value + 0.25))
              }
              className="rounded-lg border border-line p-3 disabled:opacity-40"
            >
              <ZoomIn size={18} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Toggle expanded view"
              onClick={() => setFullscreen(!fullscreen)}
              className="rounded-lg border border-line p-3"
            >
              <Maximize size={18} />
            </button>

            {credential.document && (
              <a
                href={credential.document}
                download
                className="flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-white"
              >
                <Download size={17} />
                Download
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}