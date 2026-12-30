"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  CalendarDays,
  Clock3,
  Stethoscope,
  ChevronDown,
} from "lucide-react";

import { format, addDays } from "date-fns";

import Container from "@/components/ui/Container";

import { useAppointmentStore } from "@/store/useAppointmentStore";
import { useAvailableSlots } from "@/hooks/useAvailableSlots";

import type {
  ConsultationType,
} from "@/types/appointment";

export default function QuickAppointment() {
  const router = useRouter();

  const [today, setToday] = useState("");
  const [maxDate, setMaxDate] = useState("");
  const [error, setError] = useState("");

  const {
    consultationType,
    date,
    time,
    setConsultationType,
    setDate,
    setTime,
  } = useAppointmentStore();

  const availableSlots = useAvailableSlots(
    date,
    consultationType
  );

  useEffect(() => {
    const now = new Date();

    setToday(format(now, "yyyy-MM-dd"));

    setMaxDate(
      format(addDays(now, 30), "yyyy-MM-dd")
    );
  }, []);

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");

    if (!date) {
      setError("Please select an appointment date.");
      return;
    }

    if (date < today || date > maxDate) {
      setError("Please select a valid appointment date.");
      return;
    }

    if (!time || !availableSlots.includes(time)) {
      setError("Please select an available time slot.");
      return;
    }

    router.push("/appointments");
  }

  return (
    <section className="relative z-20 pb-12 lg:-mt-8 lg:pb-20">
      <Container>
        <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_12px_50px_rgba(25,56,47,0.08)] sm:p-8 lg:p-9">
          {/* Section heading */}

          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl tracking-tight text-primary-dark sm:text-[28px]">
                Book your consultation
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-muted">
                Choose a convenient date and time
                for your appointment.
              </p>
            </div>

            <span className="text-xs text-muted">
              Demo booking
            </span>
          </div>

          {/* Booking form */}

          <form onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-[1.2fr_1fr_1fr_auto] xl:items-end">
              {/* Consultation type */}

              <div>
                <label
                  htmlFor="quick-consultation"
                  className="mb-2 block text-xs font-semibold text-ink"
                >
                  Consultation type
                </label>

                <div className="relative">
                  <Stethoscope
                    size={19}
                    strokeWidth={1.5}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary"
                  />

                  <select
                    id="quick-consultation"
                    value={consultationType}
                    onChange={(event) => {
                      setConsultationType(
                        event.target.value as ConsultationType
                      );

                      setError("");
                    }}
                    className="h-14 w-full appearance-none rounded-lg border border-line bg-surface pl-12 pr-10 text-sm text-ink outline-none transition-colors focus:border-primary"
                  >
                    <option value="clinic">
                      Clinic Consultation
                    </option>

                    <option value="online">
                      Online Consultation
                    </option>
                  </select>

                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
                  />
                </div>
              </div>

              {/* Appointment date */}

              <div>
                <label
                  htmlFor="quick-date"
                  className="mb-2 block text-xs font-semibold text-ink"
                >
                  Preferred date
                </label>

                <div className="relative">
                  <CalendarDays
                    size={19}
                    strokeWidth={1.5}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary"
                  />

                  <input
                    id="quick-date"
                    type="date"
                    min={today || undefined}
                    max={maxDate || undefined}
                    value={date}
                    required
                    onChange={(event) => {
                      setDate(event.target.value);
                      setError("");
                    }}
                    className="h-14 w-full min-w-0 rounded-lg border border-line bg-surface pl-12 pr-4 text-sm text-ink outline-none transition-colors focus:border-primary"
                  />
                </div>
              </div>

              {/* Appointment time */}

              <div>
                <label
                  htmlFor="quick-time"
                  className="mb-2 block text-xs font-semibold text-ink"
                >
                  Preferred time
                </label>

                <div className="relative">
                  <Clock3
                    size={19}
                    strokeWidth={1.5}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary"
                  />

                  <select
                    id="quick-time"
                    value={time}
                    disabled={
                      !date || availableSlots.length === 0
                    }
                    onChange={(event) => {
                      setTime(event.target.value);
                      setError("");
                    }}
                    required
                    className="h-14 w-full appearance-none rounded-lg border border-line bg-surface pl-12 pr-10 text-sm text-ink outline-none transition-colors focus:border-primary disabled:opacity-50"
                  >
                    <option value="">
                      {!date
                        ? "Select date first"
                        : availableSlots.length === 0
                          ? "No slots available"
                          : "Select time"}
                    </option>

                    {availableSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
                  />
                </div>
              </div>

              {/* Submit */}

              <button
                type="submit"
                className="flex h-14 w-full items-center justify-center gap-3 rounded-lg bg-primary px-7 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-primary-dark"
              >
                <CalendarDays size={18} />

                Book Appointment
              </button>
            </div>

            {/* Availability message */}

            {date && (
              <p
                aria-live="polite"
                className="mt-4 text-xs text-muted"
              >
                {availableSlots.length > 0
                  ? `${availableSlots.length} demonstration time slots available.`
                  : "The clinic is unavailable on this date. Please choose another date."}
              </p>
            )}

            {error && (
              <p
                role="alert"
                className="mt-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}
          </form>
        </div>
      </Container>
    </section>
  );
}