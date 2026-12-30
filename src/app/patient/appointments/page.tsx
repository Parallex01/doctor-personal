"use client";


import Link from "next/link";

import { CalendarDays } from "lucide-react";

import { format, parseISO } from "date-fns";

import Container from "@/components/ui/Container";

import { useAppointmentStore } from "@/store/useAppointmentStore";

export default function PatientAppointmentsPage() {
  const appointments = useAppointmentStore(
    (state) => state.appointments
  );

  const cancelAppointment = useAppointmentStore(
    (state) => state.cancelAppointment
  );

  const reset = useAppointmentStore(
    (state) => state.reset
  );

  return (
    <section className="min-h-[70vh] py-12 lg:py-20">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-5">
          <h1 className="font-heading text-4xl text-primary-dark">
            My appointments
          </h1>

          <Link
            href="/appointments"
            onClick={reset}
            className="rounded-lg bg-primary px-6 py-4 text-sm font-medium text-white"
          >
            New Appointment
          </Link>
        </div>

        {appointments.length === 0 ? (
          <div className="py-24 text-center">
            <CalendarDays
              size={56}
              strokeWidth={1.2}
              className="mx-auto text-sage"
            />

            <h2 className="mt-6 font-heading text-2xl text-primary-dark">
              No appointments yet
            </h2>

            <p className="mt-3 text-sm text-muted">
              Your demonstration appointments
              will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-10 divide-y divide-line border-y border-line">
            {appointments.map((appointment) => (
              <article
                key={appointment.id}
                className="flex flex-wrap items-center gap-6 py-7"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-sage-light text-primary">
                  <CalendarDays size={28} />
                </div>

                <div className="min-w-[200px] flex-1">
                  <h2 className="text-base font-semibold text-primary-dark">
                    {appointment.consultationType === "clinic"
                      ? "In-clinic consultation"
                      : "Online consultation"}
                  </h2>

                  <p className="mt-2 text-sm text-muted">
                    {format(
                      parseISO(appointment.date),
                      "d MMMM yyyy"
                    )}

                    {" — "}

                    {appointment.time}
                  </p>

                  <p className="mt-2 text-xs text-muted">
                    {appointment.id}
                  </p>
                </div>

                <span className="rounded-md bg-sage-light px-3 py-2 text-xs font-medium capitalize text-primary">
                  {appointment.status}
                </span>

                {appointment.status === "confirmed" && (
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        window.confirm(
                          "Cancel this demonstration appointment?"
                        )
                      ) {
                        cancelAppointment(
                          appointment.id
                        );
                      }
                    }}
                    className="rounded-lg border border-line px-5 py-3 text-xs font-medium text-red-700"
                  >
                    Cancel Appointment
                  </button>
                )}
              </article>
            ))}
          </div>
        )}

        <p className="mt-7 text-xs text-muted">
          Demonstration history only.
          Appointments reset when the page
          is refreshed.
        </p>
      </Container>
    </section>
  );
}