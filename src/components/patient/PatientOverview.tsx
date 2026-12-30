"use client";

import Link from "next/link";

import {
  CalendarDays,
  Clock3,
  FileText,
  ShoppingBag,
  ClipboardList,
  Bell,
  ChevronRight,
  Stethoscope,
} from "lucide-react";

import { format, parseISO } from "date-fns";

import { useAppointmentStore } from "@/store/useAppointmentStore";
import { useCartStore } from "@/store/useCartStore";
import { useMounted } from "@/hooks/useMounted";

const quickLinks = [
  {
    title: "Medical prescriptions",
    description: "Explore your prescription history",
    href: "/patient/prescriptions",
    icon: FileText,
  },
  {
    title: "Medical reports",
    description: "View your healthcare documents",
    href: "/patient/reports",
    icon: ClipboardList,
  },
  {
    title: "Personal reminders",
    description: "Manage your healthcare routine",
    href: "/patient/reminders",
    icon: Bell,
  },
  {
    title: "Digital pharmacy",
    description: "Browse healthcare essentials",
    href: "/pharmacy",
    icon: ShoppingBag,
  },
];

export default function PatientOverview() {
  const mounted = useMounted();

  const appointments = useAppointmentStore(
    (state) => state.appointments
  );

  const cartItems = useCartStore(
    (state) => state.items
  );

  const upcoming = appointments
    .filter((item) => {
      const scheduled = new Date(
        `${item.date}T00:00:00`
      );

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      return (
        item.status === "confirmed" &&
        scheduled >= today
      );
    })
    .sort((a, b) => {
      const dateOrder = a.date.localeCompare(b.date);

      if (dateOrder !== 0) return dateOrder;

      const minutes = (time: string) => {
        const [clock, period] = time.split(" ");
        const [hour, minute] = clock.split(":").map(Number);

        return (
          (hour % 12) * 60 +
          minute +
          (period === "PM" ? 720 : 0)
        );
      };

      return minutes(a.time) - minutes(b.time);
    });

  const nextAppointment = upcoming[0];

  const cartCount = mounted
    ? cartItems.reduce(
        (total, item) => total + item.quantity,
        0
      )
    : 0;

  const stats = [
    {
      label: "Upcoming appointments",
      value: upcoming.length,
      icon: CalendarDays,
      href: "/patient/appointments",
    },
    {
      label: "Prescriptions",
      value: 0,
      icon: FileText,
      href: "/patient/prescriptions",
    },
    {
      label: "Shopping cart",
      value: cartCount,
      icon: ShoppingBag,
      href: "/cart",
    },
  ];

  return (
    <div>
      {/* Welcome heading */}

      <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="font-heading text-3xl tracking-tight text-primary-dark sm:text-4xl">
            Welcome, Patient.
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            Manage your appointments and healthcare
            information from one place.
          </p>
        </div>

        <Link
          href="/appointments"
          className="rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white"
        >
          Book Appointment
        </Link>
      </div>

      {/* Main appointment panel */}

      <div className="relative overflow-hidden rounded-2xl bg-primary-dark p-7 text-white sm:p-10">
        <Stethoscope
          size={260}
          strokeWidth={0.45}
          className="pointer-events-none absolute -bottom-16 -right-8 rotate-[-20deg] text-white/10"
        />

        <div className="relative z-10">
          <p className="text-xs font-medium text-sage">
            Your next consultation
          </p>

          <h2 className="mt-4 max-w-xl font-heading text-3xl leading-tight sm:text-4xl">
            {nextAppointment
              ? nextAppointment.consultationType === "clinic"
                ? "In-clinic consultation"
                : "Online consultation"
              : "Plan your next visit."}
          </h2>

          {nextAppointment ? (
            <div className="mt-6 flex flex-wrap gap-6 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <CalendarDays size={19} />

                {format(
                  parseISO(nextAppointment.date),
                  "EEEE, d MMMM"
                )}
              </span>

              <span className="flex items-center gap-2">
                <Clock3 size={19} />

                {nextAppointment.time}
              </span>
            </div>
          ) : (
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
              Choose a convenient consultation date
              and explore your appointment options.
            </p>
          )}

          <Link
            href={
              nextAppointment
                ? "/patient/appointments"
                : "/appointments"
            }
            className="mt-7 inline-flex rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-primary"
          >
            {nextAppointment
              ? "Manage Appointment"
              : "Schedule Consultation"}
          </Link>
        </div>
      </div>

      {/* Statistics */}

      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-xl border border-line bg-white p-6 transition-colors hover:border-primary"
            >
              <div className="flex items-center justify-between">
                <Icon
                  size={23}
                  strokeWidth={1.5}
                  className="text-primary"
                />

                <ChevronRight
                  size={16}
                  className="text-muted"
                />
              </div>

              <p className="mt-5 text-3xl font-semibold text-primary-dark">
                {item.value}
              </p>

              <p className="mt-2 text-xs text-muted">
                {item.label}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Activity and shortcuts */}

      <div className="mt-10 grid items-start gap-7 xl:grid-cols-[1.2fr_1fr]">
        <section className="rounded-xl border border-line bg-white p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-heading text-xl text-primary-dark">
              Recent appointments
            </h2>

            <Link
              href="/patient/appointments"
              className="text-xs font-medium text-primary underline"
            >
              View all
            </Link>
          </div>

          {appointments.length === 0 ? (
            <div className="py-14 text-center">
              <CalendarDays
                size={42}
                strokeWidth={1.2}
                className="mx-auto text-sage"
              />

              <p className="mt-4 text-sm font-medium">
                No appointments yet
              </p>

              <p className="mt-2 text-xs text-muted">
                Your booking history will appear here.
              </p>
            </div>
          ) : (
            <div className="mt-5 divide-y divide-line">
              {[...appointments]
                .reverse()
                .slice(0, 4)
                .map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center gap-4 py-5"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-sage-light text-primary">
                      <CalendarDays size={20} />
                    </div>

                    <div className="flex-1">
                      <p className="text-sm font-semibold">
                        {item.consultationType === "clinic"
                          ? "In-clinic consultation"
                          : "Online consultation"}
                      </p>

                      <p className="mt-2 text-xs text-muted">
                        {format(
                          parseISO(item.date),
                          "d MMM yyyy"
                        )}

                        {" — "}

                        {item.time}
                      </p>
                    </div>

                    <span className="text-xs font-medium capitalize text-primary">
                      {item.status}
                    </span>
                  </div>
                ))}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-line bg-white p-6">
          <h2 className="font-heading text-xl text-primary-dark">
            Healthcare services
          </h2>

          <div className="mt-5 divide-y divide-line">
            {quickLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-4 py-5"
                >
                  <Icon
                    size={23}
                    strokeWidth={1.5}
                    className="shrink-0 text-primary"
                  />

                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {item.title}
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      {item.description}
                    </p>
                  </div>

                  <ChevronRight
                    size={17}
                    className="text-muted transition-transform group-hover:translate-x-1"
                  />
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      <p className="mt-8 text-xs text-muted">
        Demonstration portal. No actual patient
        records or medical services are provided.
      </p>
    </div>
  );
}