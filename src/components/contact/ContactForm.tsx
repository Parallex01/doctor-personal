"use client";

import { useState } from "react";

import {
  CheckCircle2,
  Send,
} from "lucide-react";

const subjects = [
  "General enquiry",
  "Appointment assistance",
  "Clinic information",
  "Pharmacy enquiry",
  "Website feedback",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const fieldClass =
    "h-13 w-full rounded-lg border border-line bg-surface px-4 text-sm text-ink outline-none transition-colors focus:border-primary";

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    event.currentTarget.reset();

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl bg-surface p-8 text-center"
      >
        <CheckCircle2
          size={60}
          strokeWidth={1.3}
          className="text-primary"
        />

        <h3 className="mt-6 font-heading text-2xl text-primary-dark">
          Demonstration completed
        </h3>

        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
          The form has been validated successfully.
          No message or personal information
          has been transmitted.
        </p>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-7 rounded-lg border border-primary px-6 py-3 text-sm font-medium text-primary"
        >
          Reset Form
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div>
        <h2 className="font-heading text-3xl text-primary-dark">
          Send an enquiry
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          Try the contact form using sample information.
          Do not enter personal or medical details.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-xs font-semibold text-ink"
          >
            Sample name
          </label>

          <input
            id="contact-name"
            placeholder="Demo Patient"
            required
            maxLength={80}
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-xs font-semibold text-ink"
          >
            Sample email
          </label>

          <input
            id="contact-email"
            type="email"
            placeholder="demo@example.com"
            required
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-2 block text-xs font-semibold text-ink"
        >
          Subject
        </label>

        <select
          id="contact-subject"
          defaultValue=""
          required
          className={fieldClass}
        >
          <option value="" disabled>
            Select enquiry type
          </option>

          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-xs font-semibold text-ink"
        >
          Sample message
        </label>

        <textarea
          id="contact-message"
          rows={6}
          required
          maxLength={1000}
          placeholder="I would like to know more about the clinic."
          className="w-full resize-y rounded-lg border border-line bg-surface p-4 text-sm outline-none focus:border-primary"
        />
      </div>

      <button
        type="submit"
        className="inline-flex h-13 items-center justify-center gap-3 rounded-lg bg-primary px-7 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
      >
        <Send size={17} />

        Test Enquiry
      </button>

      <p className="text-xs leading-relaxed text-muted">
        Demonstration form only. Not monitored for
        medical enquiries or emergencies.
      </p>
    </form>
  );
}