"use client";

import Link from "next/link";

import {
  CalendarCheck,
  Copy,
  Check,
} from "lucide-react";

import { useState } from "react";

import Container from "@/components/ui/Container";
import BookingSummary from "@/components/appointments/BookingSummary";

import { useAppointmentStore } from "@/store/useAppointmentStore";

export default function ConfirmationPage() {
  const appointment = useAppointmentStore(
    (state) => state.latestAppointment
  );

  const reset = useAppointmentStore(
    (state) => state.reset
  );

  const [copied, setCopied] = useState(false);

  const [copyError, setCopyError] = useState(false);

  async function copyReference() {
    if (!appointment) return;

    try {
      await navigator.clipboard.writeText(
        appointment.id
      );

      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }

  if (!appointment) {
    return (
      <section className="py-24 text-center">
        <Container>
          <h1 className="font-heading text-3xl text-primary-dark">
            No recent appointment
          </h1>

          <p className="mt-4 text-sm text-muted">
            Start a new demonstration booking.
          </p>

          <Link
            href="/appointments"
            className="mt-7 inline-block rounded-lg bg-primary px-7 py-4 text-sm font-medium text-white"
          >
            Book Appointment
          </Link>
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-surface py-14 lg:py-24">
      <Container>
        <div className="mx-auto max-w-2xl rounded-[24px] border border-line bg-white p-6 sm:p-12">
          <div className="text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-sage-light text-primary">
              <CalendarCheck
                size={48}
                strokeWidth={1.3}
              />
            </div>

            <h1 className="mt-7 font-heading text-3xl leading-tight text-primary-dark sm:text-4xl">
              {appointment.status === "cancelled"
                ? "Demo appointment cancelled"
                : "Demo appointment confirmed"}
            </h1>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Your simulated booking details
              are available below.
              No actual clinic reservation
              has been made.
            </p>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 rounded-xl border border-line p-5">
            <div>
              <p className="text-xs text-muted">
                Appointment reference
              </p>

              <p className="mt-2 font-mono text-sm font-semibold text-primary-dark sm:text-lg">
                {appointment.id}
              </p>
            </div>

            <button
              type="button"
              onClick={copyReference}
              aria-label="Copy appointment reference"
              className="rounded-lg border border-line p-3 text-primary"
            >
              {copied
                ? <Check size={18} />
                : <Copy size={18} />}
            </button>
          </div>

          {copyError && (
            <p className="mt-3 text-xs text-muted">
              Copy unavailable. You can select
              the reference manually.
            </p>
          )}

          <div className="mt-6">
            <BookingSummary
              selection={appointment}
            />
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Link
              href="/patient/appointments"
              className="rounded-lg bg-primary px-5 py-4 text-center text-sm font-semibold text-white"
            >
              My Appointments
            </Link>

            <Link
              href="/"
              onClick={reset}
              className="rounded-lg border border-primary px-5 py-4 text-center text-sm font-medium text-primary"
            >
              Return Home
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}