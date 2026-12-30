"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Check } from "lucide-react";

import ConsultationSelector from "./ConsultationSelector";
import AppointmentCalendar from "./AppointmentCalendar";
import TimeSlotPicker from "./TimeSlotPicker";
import PatientDetailsForm from "./PatientDetailsForm";
import BookingSummary from "./BookingSummary";

import { useAppointmentStore } from "@/store/useAppointmentStore";
import { useAvailableSlots } from "@/hooks/useAvailableSlots";

import type {
  PatientDetails,
} from "@/types/appointment";

import { cn } from "@/lib/utils";

const steps = [
  "Consultation",
  "Schedule",
  "Patient details",
  "Review",
];

export default function AppointmentForm() {
  const router = useRouter();

  const {
    consultationType,
    date,
    time,
    setConsultationType,
    setDate,
    setTime,
    bookAppointment,
  } = useAppointmentStore();

  const availableSlots = useAvailableSlots(
    date,
    consultationType
  );

  const [step, setStep] = useState(
    () => (date && time ? 2 : 0)
  );

  const [error, setError] = useState("");

  const [patient, setPatient] =
    useState<PatientDetails>({
      name: "",
      age: "",
      visitType: "first-visit",
    });

  const selection = {
    consultationType,
    date,
    time,
  };

  function validatePatient() {
    const age = Number(patient.age);

    return (
      patient.name.trim().length >= 2 &&
      patient.age !== "" &&
      Number.isInteger(age) &&
      age >= 1 &&
      age <= 120
    );
  }

  function handleContinue() {
    setError("");

    if (
      step === 1 &&
      (!date ||
        !time ||
        !availableSlots.includes(time))
    ) {
      setError(
        "Please select an available date and time."
      );

      return;
    }

    if (step === 2 && !validatePatient()) {
      setError(
        "Please enter a valid sample name and age."
      );

      return;
    }

    if (step === 3) {
      if (!availableSlots.includes(time)) {
        setStep(1);

        setError(
          "This appointment slot is no longer available."
        );

        return;
      }

      if (!validatePatient()) {
        setStep(2);

        setError(
          "Please review the sample patient details."
        );

        return;
      }

      const appointment = bookAppointment(
        patient.name
      );

      if (!appointment) {
        setError(
          "Unable to complete the demonstration booking."
        );

        return;
      }

      router.push("/appointments/confirmation");

      return;
    }

    setStep((current) => current + 1);
  }

  return (
    <div>
      {/* Progress navigation */}

      <div className="mb-10 grid grid-cols-4 gap-2 sm:gap-5">
        {steps.map((label, index) => (
          <div key={label}>
            <div
              className={cn(
                "h-1 rounded-full",
                index <= step
                  ? "bg-primary"
                  : "bg-line"
              )}
            />

            <div className="mt-3 flex items-center gap-2">
              {index < step && (
                <Check
                  size={14}
                  className="text-primary"
                />
              )}

              <span
                className={cn(
                  "text-[10px] font-medium sm:text-xs",
                  index <= step
                    ? "text-primary"
                    : "text-muted"
                )}
              >
                {label}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[1fr_340px] lg:gap-16">
        <div>
          {step === 0 && (
            <ConsultationSelector
              value={consultationType}
              onChange={setConsultationType}
            />
          )}

          {step === 1 && (
            <div>
              <h2 className="font-heading text-3xl text-primary-dark">
                Choose your appointment time
              </h2>

              <p className="mt-3 text-sm text-muted">
                Select a date and an available slot.
              </p>

              <div className="mt-7 space-y-8">
                <AppointmentCalendar
                  value={date}
                  onChange={setDate}
                />

                <TimeSlotPicker
                  date={date}
                  value={time}
                  consultationType={
                    consultationType
                  }
                  onChange={setTime}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <PatientDetailsForm
              value={patient}
              onChange={setPatient}
            />
          )}

          {step === 3 && (
            <div>
              <h2 className="font-heading text-3xl text-primary-dark">
                Review your appointment
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                Check your selected consultation
                type, schedule and sample patient
                information before continuing.
              </p>

              <div className="mt-7 divide-y divide-line border-y border-line">
                <div className="flex justify-between gap-5 py-5 text-sm">
                  <span className="text-muted">
                    Patient
                  </span>

                  <span className="font-medium">
                    {patient.name}
                  </span>
                </div>

                <div className="flex justify-between gap-5 py-5 text-sm">
                  <span className="text-muted">
                    Age
                  </span>

                  <span className="font-medium">
                    {patient.age}
                  </span>
                </div>

                <div className="flex justify-between gap-5 py-5 text-sm">
                  <span className="text-muted">
                    Visit type
                  </span>

                  <span className="font-medium">
                    {patient.visitType === "first-visit"
                      ? "First consultation"
                      : "Follow-up"}
                  </span>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-sage-light p-5 text-sm leading-relaxed text-primary">
                Confirming this booking creates
                a simulated appointment only.
                No clinic reservation or payment
                will take place.
              </div>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="mt-5 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <div className="mt-9 flex items-center justify-between gap-4 border-t border-line pt-6">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => {
                setError("");

                setStep((current) =>
                  Math.max(0, current - 1)
                );
              }}
              className="rounded-lg border border-line px-6 py-4 text-sm font-medium text-primary disabled:opacity-40"
            >
              Back
            </button>

            <button
              type="button"
              onClick={handleContinue}
              className="rounded-lg bg-primary px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              {step === 3
                ? "Confirm Demo Booking"
                : "Continue"}
            </button>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28">
          <BookingSummary
            selection={selection}
            patient={
              step >= 2 ? patient : undefined
            }
          />
        </aside>
      </div>
    </div>
  );
}