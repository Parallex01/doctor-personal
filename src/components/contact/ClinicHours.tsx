import { Clock3 } from "lucide-react";

import { clinic } from "@/data/clinic";

export default function ClinicHours() {
  return (
    <div>
      <div className="flex items-center gap-3">
        <Clock3
          size={25}
          strokeWidth={1.4}
          className="text-primary"
        />

        <h3 className="font-heading text-xl text-primary-dark">
          Clinic hours
        </h3>
      </div>

      <div className="mt-6 divide-y divide-line">
        {clinic.hours.map((item) => (
          <div
            key={item.day}
            className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm"
          >
            <span className="text-muted">
              {item.day}
            </span>

            <span className="font-medium text-primary-dark">
              {item.time}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Illustrative opening hours. Appointments
        are subject to actual clinic availability.
      </p>
    </div>
  );
}