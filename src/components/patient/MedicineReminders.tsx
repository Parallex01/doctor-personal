"use client";

import { useState } from "react";

import {
  Bell,
  Plus,
  Check,
  Trash2,
  Clock3,
  RotateCcw,
} from "lucide-react";

import { useReminderStore } from "@/store/useReminderStore";
import { cn } from "@/lib/utils";

export default function MedicineReminders() {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("09:00");

  const {
    reminders,
    addReminder,
    toggleReminder,
    removeReminder,
    resetCompleted,
  } = useReminderStore();

  const completed = reminders.filter(
    (item) => item.completed
  ).length;

  const progress = reminders.length
    ? (completed / reminders.length) * 100
    : 0;

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!title.trim() || !time) return;

    addReminder(title, time);
    setTitle("");
  }

  return (
    <div className="grid items-start gap-7 xl:grid-cols-[1fr_340px]">
      {/* Reminder list */}

      <section className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-heading text-2xl text-primary-dark">
            Your routine
          </h2>

          <button
            type="button"
            disabled={completed === 0}
            onClick={resetCompleted}
            className="flex items-center gap-2 text-xs text-primary disabled:opacity-40"
          >
            <RotateCcw size={15} />

            Reset Checklist
          </button>
        </div>

        <div className="mt-7">
          <div className="flex justify-between text-xs text-muted">
            <span>Completion</span>

            <span>
              {completed} of {reminders.length}
            </span>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-sage-light">
            <div
              style={{ width: `${progress}%` }}
              className="h-full rounded-full bg-primary transition-all duration-500"
            />
          </div>
        </div>

        {reminders.length === 0 ? (
          <div className="py-16 text-center">
            <Bell
              size={44}
              strokeWidth={1.2}
              className="mx-auto text-sage"
            />

            <p className="mt-5 text-sm font-medium">
              No reminders created
            </p>

            <p className="mt-2 text-xs text-muted">
              Add a reminder to organise your routine.
            </p>
          </div>
        ) : (
          <div className="mt-7 divide-y divide-line">
            {[...reminders]
              .sort((a, b) => a.time.localeCompare(b.time))
              .map((item) => (
                <article
                  key={item.id}
                  className="flex items-center gap-4 py-5"
                >
                  <button
                    type="button"
                    aria-label={`Mark ${item.title} as ${
                      item.completed
                        ? "incomplete"
                        : "complete"
                    }`}
                    aria-pressed={item.completed}
                    onClick={() =>
                      toggleReminder(item.id)
                    }
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors",
                      item.completed
                        ? "border-primary bg-primary text-white"
                        : "border-line"
                    )}
                  >
                    {item.completed && (
                      <Check size={17} />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        "break-words text-sm font-medium",
                        item.completed &&
                          "text-muted line-through"
                      )}
                    >
                      {item.title}
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-xs text-muted">
                      <Clock3 size={14} />

                      {item.time}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label={`Delete ${item.title}`}
                    onClick={() =>
                      removeReminder(item.id)
                    }
                    className="rounded-lg p-3 text-muted hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 size={17} />
                  </button>
                </article>
              ))}
          </div>
        )}
      </section>

      {/* Reminder form */}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-line bg-white p-6"
      >
        <h2 className="font-heading text-xl text-primary-dark">
          Add reminder
        </h2>

        <div className="mt-6">
          <label
            htmlFor="reminder-title"
            className="mb-2 block text-xs font-semibold"
          >
            Reminder name
          </label>

          <input
            id="reminder-title"
            required
            maxLength={80}
            value={title}
            placeholder="e.g. Morning walk"
            onChange={(event) =>
              setTitle(event.target.value)
            }
            className="h-12 w-full rounded-lg border border-line bg-surface px-4 text-sm outline-none focus:border-primary"
          />
        </div>

        <div className="mt-5">
          <label
            htmlFor="reminder-time"
            className="mb-2 block text-xs font-semibold"
          >
            Preferred time
          </label>

          <input
            id="reminder-time"
            type="time"
            required
            value={time}
            onChange={(event) =>
              setTime(event.target.value)
            }
            className="h-12 w-full rounded-lg border border-line bg-surface px-4 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={!title.trim() || !time}
          className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-white disabled:opacity-40"
        >
          <Plus size={18} />

          Add Reminder
        </button>

        <p className="mt-5 text-xs leading-relaxed text-muted">
          Reminders are session-only checklist items.
          No background alarms, emails or push
          notifications are scheduled.
        </p>
      </form>
    </div>
  );
}