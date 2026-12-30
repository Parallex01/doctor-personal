"use client";

import { Clock3 } from "lucide-react";

import {
  clinicTimeSlots,
  onlineTimeSlots,
} from "@/data/schedule";

import {
  useAvailableSlots,
} from "@/hooks/useAvailableSlots";

import type {
  ConsultationType,
} from "@/types/appointment";

import { cn } from "@/lib/utils";

interface Props {
  date: string;
  value: string;

  consultationType: ConsultationType;

  onChange: (time: string) => void;
}

export default function TimeSlotPicker({
  date,
  value,
  consultationType,
  onChange,
}: Props) {
  const availableSlots = useAvailableSlots(
    date,
    consultationType
  );

  const allSlots =
    consultationType === "clinic"
      ? clinicTimeSlots
      : onlineTimeSlots;

  return (
    <div>
      <div className="flex items-center gap-3">
        <Clock3
          size={22}
          className="text-primary"
          strokeWidth={1.5}
        />

        <h3 className="font-heading text-xl text-primary-dark">
          Available time slots
        </h3>
      </div>

      {!date ? (
        <div className="mt-5 rounded-xl bg-surface p-8 text-center text-sm text-muted">
          Select an appointment date first.
        </div>
      ) : (
        <>
          <p className="mt-3 text-xs text-muted">
            {availableSlots.length} available slots
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {allSlots.map((slot) => {
              const available =
                availableSlots.includes(slot);

              return (
                <button
                  key={slot}
                  type="button"
                  disabled={!available}
                  aria-pressed={
                    available && value === slot
                  }
                  onClick={() => onChange(slot)}
                  className={cn(
                    "rounded-lg border px-3 py-4 text-xs font-medium transition-colors",
                    !available
                      ? "cursor-not-allowed border-line bg-surface text-muted/40 line-through"
                      : value === slot
                        ? "border-primary bg-primary text-white"
                        : "border-line text-primary hover:border-primary hover:bg-sage-light"
                  )}
                >
                  {slot}
                </button>
              );
            })}
          </div>

          {availableSlots.length === 0 && (
            <p className="mt-5 text-sm text-muted">
              No slots are available for this date.
              Please select another day.
            </p>
          )}
        </>
      )}
    </div>
  );
}