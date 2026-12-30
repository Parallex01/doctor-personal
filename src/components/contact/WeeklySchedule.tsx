"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Clock3,
  CalendarDays,
  Stethoscope,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { clinic } from "@/data/clinic";

const days = [
  { short: "Mon", full: "Monday" },
  { short: "Tue", full: "Tuesday" },
  { short: "Wed", full: "Wednesday" },
  { short: "Thu", full: "Thursday" },
  { short: "Fri", full: "Friday" },
  { short: "Sat", full: "Saturday" },
  { short: "Sun", full: "Sunday" },
];

export default function WeeklySchedule() {
  const [selected, setSelected] = useState(0);

  const day = days[selected];

  const closed = selected === 6;

  const openingHours = closed
    ? "Closed"
    : clinic.hours[0]?.time ?? "Not available";

  return (
    <div>
      <div className="flex items-center gap-3">
        <CalendarDays
          size={24}
          strokeWidth={1.5}
          className="text-primary"
        />

        <h2 className="font-heading text-2xl text-primary-dark">
          Weekly schedule
        </h2>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted">
        Explore consultation timings throughout
        the week.
      </p>

      {/* Day selector */}

      <div className="mt-6 grid grid-cols-7 gap-1.5 sm:gap-2">
        {days.map((item, index) => (
          <button
            key={item.full}
            type="button"
            aria-label={item.full}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className={cn(
              "flex min-h-12 items-center justify-center rounded-lg border text-[10px] font-semibold transition-colors sm:text-xs",
              selected === index
                ? "border-primary bg-primary text-white"
                : "border-line bg-white text-muted hover:border-primary hover:text-primary"
            )}
          >
            {item.short}
          </button>
        ))}
      </div>

      {/* Selected day */}

      <div
        aria-live="polite"
        className="mt-5 rounded-xl bg-sage-light p-6"
      >
        <p className="text-sm font-medium text-primary">
          {day.full}
        </p>

        <div className="mt-4 flex items-center gap-3">
          <Clock3
            size={24}
            strokeWidth={1.5}
            className="shrink-0 text-primary"
          />

          <p className="font-heading text-xl text-primary-dark sm:text-2xl">
            {openingHours}
          </p>
        </div>

        {!closed ? (
          <>
            <div className="mt-5 flex items-center gap-3 border-t border-primary/15 pt-5 text-sm text-primary">
              <Stethoscope size={18} />

              Consultation by appointment
            </div>

            <Link
              href="/appointments"
              className="mt-5 inline-flex rounded-lg bg-primary px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Explore Available Appointments
            </Link>
          </>
        ) : (
          <p className="mt-4 text-sm leading-relaxed text-muted">
            The clinic is closed on this day.
            Please select another day.
          </p>
        )}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Illustrative clinic schedule. Actual timings
        must be confirmed by the clinic.
      </p>
    </div>
  );
}