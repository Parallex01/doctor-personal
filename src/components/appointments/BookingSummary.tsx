import {
  CalendarDays,
  Clock3,
  Stethoscope,
  UserRound,
} from "lucide-react";

import { format, parseISO } from "date-fns";

import type {
  AppointmentSelection,
  PatientDetails,
} from "@/types/appointment";

interface Props {
  selection: AppointmentSelection;
  patient?: PatientDetails;
}

export default function BookingSummary({
  selection,
  patient,
}: Props) {
  const rows = [
    {
      icon: Stethoscope,
      label: "Consultation",
      value:
        selection.consultationType === "clinic"
          ? "In-clinic consultation"
          : "Online consultation",
    },
    {
      icon: CalendarDays,
      label: "Appointment date",
      value: selection.date
        ? format(
            parseISO(selection.date),
            "EEEE, d MMMM yyyy"
          )
        : "Not selected",
    },
    {
      icon: Clock3,
      label: "Appointment time",
      value: selection.time || "Not selected",
    },
    ...(patient
      ? [
          {
            icon: UserRound,
            label: "Patient",
            value: patient.name || "Not provided",
          },
        ]
      : []),
  ];

  return (
    <div className="rounded-2xl bg-surface p-6 sm:p-8">
      <h2 className="font-heading text-2xl text-primary-dark">
        Appointment summary
      </h2>

      <div className="mt-6 divide-y divide-line">
        {rows.map((row) => {
          const Icon = row.icon;

          return (
            <div
              key={row.label}
              className="flex items-start gap-4 py-5"
            >
              <Icon
                size={21}
                strokeWidth={1.5}
                className="mt-1 shrink-0 text-primary"
              />

              <div>
                <p className="text-xs text-muted">
                  {row.label}
                </p>

                <p className="mt-2 text-sm font-semibold text-primary-dark">
                  {row.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-5 border-t border-line pt-5 text-xs leading-relaxed text-muted">
        Appointment availability and booking
        confirmation are simulated.
      </p>
    </div>
  );
}