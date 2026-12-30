"use client";

import { useState } from "react";

import {
  addDays,
  addMonths,
  subMonths,
  startOfMonth,
  startOfDay,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  parseISO,
} from "date-fns";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { closedDays } from "@/data/schedule";
import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (date: string) => void;
}

const weekdays = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

export default function AppointmentCalendar({
  value,
  onChange,
}: Props) {
  const today = startOfDay(new Date());

  const maximumDate = addDays(today, 30);

  const [month, setMonth] = useState(() =>
    startOfMonth(
      value ? parseISO(value) : today
    )
  );

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(month), {
      weekStartsOn: 1,
    }),

    end: endOfWeek(endOfMonth(month), {
      weekStartsOn: 1,
    }),
  });

  const canGoBack =
    month > startOfMonth(today);

  const canGoForward =
    month < startOfMonth(maximumDate);

  return (
    <div className="rounded-2xl border border-line bg-white p-4 sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <button
          type="button"
          disabled={!canGoBack}
          aria-label="Previous month"
          onClick={() =>
            setMonth((current) =>
              subMonths(current, 1)
            )
          }
          className="rounded-lg border border-line p-3 text-primary hover:bg-surface disabled:opacity-30"
        >
          <ChevronLeft size={18} />
        </button>

        <h3 className="font-heading text-lg text-primary-dark">
          {format(month, "MMMM yyyy")}
        </h3>

        <button
          type="button"
          disabled={!canGoForward}
          aria-label="Next month"
          onClick={() =>
            setMonth((current) =>
              addMonths(current, 1)
            )
          }
          className="rounded-lg border border-line p-3 text-primary hover:bg-surface disabled:opacity-30"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {weekdays.map((day) => (
          <div
            key={day}
            className="pb-3 text-center text-[10px] font-medium text-muted sm:text-xs"
          >
            {day}
          </div>
        ))}

        {days.map((day) => {
          const formattedDate = format(
            day,
            "yyyy-MM-dd"
          );

          const currentMonth = isSameMonth(
            day,
            month
          );

          const disabled =
            !currentMonth ||
            day < today ||
            day > maximumDate ||
            closedDays.includes(day.getDay());

          const selected =
            value === formattedDate;

          return (
            <button
              key={formattedDate}
              type="button"
              disabled={disabled}
              aria-pressed={selected}
              aria-label={format(
                day,
                "EEEE, MMMM d, yyyy"
              )}
              onClick={() =>
                onChange(formattedDate)
              }
              className={cn(
                "aspect-square rounded-lg text-xs font-medium transition-colors sm:text-sm",
                disabled
                  ? "cursor-not-allowed text-muted/35"
                  : "bg-surface text-primary-dark hover:bg-sage-light",
                selected &&
                  !disabled &&
                  "bg-primary text-white hover:bg-primary",
                isSameDay(day, today) &&
                  !selected &&
                  !disabled &&
                  "ring-1 ring-inset ring-primary"
              )}
            >
              {format(day, "d")}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap gap-5 border-t border-line pt-5 text-xs text-muted">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-surface ring-1 ring-line" />
          Available date
        </span>

        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-primary" />
          Selected
        </span>
      </div>
    </div>
  );
}