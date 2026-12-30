import Image from "next/image";

import {
  CalendarDays,
  Video,
  Pill,
} from "lucide-react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

import { doctor } from "@/data/doctor";

const highlights = [
  {
    icon: CalendarDays,
    title: "Clinic",
    subtitle: "Appointments",
  },
  {
    icon: Video,
    title: "Online",
    subtitle: "Consultation",
  },
  {
    icon: Pill,
    title: "Healthcare",
    subtitle: "Essentials",
  },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-surface">
      {/* Desktop photograph */}

      <div className="absolute inset-y-0 right-0 hidden w-[57%] lg:block">
        <Image
          src={doctor.image}
          alt="Illustrative doctor portrait in a modern clinic"
          fill
          priority
          sizes="57vw"
          className="object-cover object-[65%_center]"
        />

        <div className="absolute inset-0 bg-linear-to-r from-surface via-surface/15 to-transparent" />
      </div>

      <Container className="relative z-10">
        <div className="grid min-h-[570px] items-center lg:grid-cols-[1fr_0.9fr] xl:min-h-[650px]">
          {/* Hero content */}

          <div className="py-12 sm:py-16 lg:py-20">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-primary" />

              <span className="text-xs font-medium tracking-wide text-primary">
                {doctor.specialty}
              </span>
            </div>

            <h1 className="max-w-[760px] font-heading text-[40px] leading-[1.13] tracking-[-0.045em] text-primary-dark sm:text-[52px] lg:text-[60px] xl:text-[72px]">
              Personalised medical care for a healthier you.
            </h1>

            <p className="mt-6 max-w-[510px] text-[15px] leading-[1.9] text-muted sm:text-base lg:text-lg">
              {doctor.description}
            </p>

            {/* Primary actions */}

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href="/appointments"
                size="lg"
              >
                Book an Appointment
              </Button>

              <Button
                href="/services"
                variant="outline"
                size="lg"
              >
                Explore Services
              </Button>
            </div>

            {/* Healthcare information */}

            <div className="mt-12 grid max-w-[570px] grid-cols-3 divide-x divide-line border-t border-line pt-6">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`flex flex-col gap-3 sm:flex-row sm:items-center ${
                      index === 0
                        ? "pr-3"
                        : "px-3 sm:px-5"
                    }`}
                  >
                    <Icon
                      size={29}
                      strokeWidth={1.4}
                      className="shrink-0 text-primary"
                    />

                    <div className="text-[11px] leading-relaxed text-ink sm:text-xs">
                      <span className="block font-semibold">
                        {item.title}
                      </span>

                      <span className="block">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile photograph */}

          <div className="relative mb-6 aspect-[5/4] overflow-hidden rounded-2xl bg-sage-light sm:aspect-[16/10] lg:hidden">
            <Image
              src={doctor.image}
              alt="Illustrative doctor portrait"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </Container>

      {/* Subtle bottom curve */}

      <svg
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 hidden h-8 w-full lg:block"
      >
        <path
          d="M0 30C260 0 480 0 720 18C960 36 1180 40 1440 10V40H0Z"
          fill="#ffffff"
        />
      </svg>
    </section>
  );
}