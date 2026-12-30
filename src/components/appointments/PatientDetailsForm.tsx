"use client";

import type {
  PatientDetails,
} from "@/types/appointment";

interface Props {
  value: PatientDetails;

  onChange: (
    value: PatientDetails
  ) => void;
}

export default function PatientDetailsForm({
  value,
  onChange,
}: Props) {
  const fieldClass =
    "h-13 w-full rounded-lg border border-line bg-surface px-4 text-sm outline-none focus:border-primary";

  return (
    <div>
      <h2 className="font-heading text-3xl text-primary-dark">
        Patient information
      </h2>

      <p className="mt-3 text-sm leading-relaxed text-muted">
        Enter fictional patient details to explore
        the booking experience.
      </p>

      <div className="mt-8 space-y-6">
        <div>
          <label
            htmlFor="patient-name"
            className="mb-2 block text-sm font-medium"
          >
            Sample patient name
          </label>

          <input
            id="patient-name"
            value={value.name}
            maxLength={80}
            placeholder="Demo Patient"
            onChange={(event) =>
              onChange({
                ...value,
                name: event.target.value,
              })
            }
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor="patient-age"
            className="mb-2 block text-sm font-medium"
          >
            Sample age
          </label>

          <input
            id="patient-age"
            type="number"
            min={1}
            max={120}
            value={value.age}
            placeholder="30"
            onChange={(event) =>
              onChange({
                ...value,
                age: event.target.value,
              })
            }
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor="visit-type"
            className="mb-2 block text-sm font-medium"
          >
            Visit type
          </label>

          <select
            id="visit-type"
            value={value.visitType}
            onChange={(event) =>
              onChange({
                ...value,
                visitType:
                  event.target.value as PatientDetails["visitType"],
              })
            }
            className={fieldClass}
          >
            <option value="first-visit">
              First consultation
            </option>

            <option value="follow-up">
              Follow-up consultation
            </option>
          </select>
        </div>

        <div className="rounded-xl bg-sage-light p-5 text-xs leading-relaxed text-primary">
          This is a demonstration website.
          Do not enter actual medical records,
          contact information or sensitive
          personal information.
        </div>
      </div>
    </div>
  );
}