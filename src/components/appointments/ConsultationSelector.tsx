"use client";

import {
  Stethoscope,
  Video,
  Check,
} from "lucide-react";

import type {
  ConsultationType,
} from "@/types/appointment";

import { cn } from "@/lib/utils";

const options = [
  {
    id: "clinic",
    title: "In-clinic consultation",
    description:
      "Visit the clinic for an in-person medical consultation.",
    icon: Stethoscope,
  },
  {
    id: "online",
    title: "Online consultation",
    description:
      "Explore a remote consultation from your preferred location.",
    icon: Video,
  },
] as const;

interface Props {
  value: ConsultationType;

  onChange: (
    value: ConsultationType
  ) => void;
}

export default function ConsultationSelector({
  value,
  onChange,
}: Props) {
  return (
    <div>
      <h2 className="font-heading text-3xl text-primary-dark">
        How would you like to consult?
      </h2>

      <p className="mt-3 text-sm text-muted">
        Choose your preferred consultation method.
      </p>

      <div className="mt-8 space-y-4">
        {options.map((option) => {
          const Icon = option.icon;

          const active = value === option.id;

          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.id)}
              className={cn(
                "flex w-full items-center gap-5 rounded-2xl border p-5 text-left transition-colors sm:p-7",
                active
                  ? "border-primary bg-sage-light"
                  : "border-line bg-white hover:bg-surface"
              )}
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-primary">
                <Icon
                  size={29}
                  strokeWidth={1.4}
                />
              </div>

              <div className="flex-1">
                <h3 className="text-base font-semibold text-primary-dark">
                  {option.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {option.description}
                </p>
              </div>

              <div
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border",
                  active
                    ? "border-primary bg-primary text-white"
                    : "border-line"
                )}
              >
                {active && <Check size={15} />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}