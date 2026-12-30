"use client";

import { useState } from "react";
import Image from "next/image";

import {
  Stethoscope,
  HeartPulse,
  Activity,
  Video,
  ClipboardCheck,
  ChevronRight,
  Clock3,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const icons = [
  Stethoscope,
  HeartPulse,
  Activity,
  Video,
  ClipboardCheck,
];

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = services[activeIndex];

  return (
    <section className="overflow-hidden bg-surface py-16 sm:py-20 lg:py-28">
      <Container>

        {/* Heading */}

        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="max-w-3xl font-heading text-[36px] leading-[1.2] tracking-[-0.045em] text-primary-dark sm:text-[46px] lg:text-[54px]">
              Healthcare for every stage of life.
            </h2>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
              Personalised consultations, preventive
              healthcare and continued medical support.
            </p>
          </div>

          <Button
            href="/services"
            variant="outline"
            className="self-start lg:self-auto"
          >
            Explore All Services
          </Button>
        </div>

        {/* Interactive directory */}

        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* Service navigation */}

          <div className="divide-y divide-line">
            {services.map((service, index) => {
              const Icon = icons[index];

              const active = index === activeIndex;

              return (
                <button
                  key={service.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={cn(
                    "group flex w-full items-center gap-4 px-4 py-6 text-left transition-colors duration-300 sm:px-6 sm:py-7",
                    active
                      ? "rounded-xl bg-primary text-white"
                      : "text-primary-dark hover:bg-sage-light"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors",
                      active
                        ? "bg-white/10"
                        : "bg-sage-light"
                    )}
                  >
                    <Icon
                      size={25}
                      strokeWidth={1.4}
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-[15px] font-semibold sm:text-lg">
                      {service.title}
                    </h3>

                    <p
                      className={cn(
                        "mt-2 text-xs leading-relaxed sm:text-sm",
                        active
                          ? "text-white/75"
                          : "text-muted"
                      )}
                    >
                      {service.shortDescription}
                    </p>
                  </div>

                  <ChevronRight
                    size={19}
                    strokeWidth={1.5}
                    className={cn(
                      "shrink-0 transition-transform duration-300",
                      active
                        ? "translate-x-1"
                        : "text-muted"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Active service preview */}

          <div
            id="service-preview"
            className="overflow-hidden rounded-[24px] bg-white"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-sage-light">
              {services.map((service, index) => (
                <Image
                  key={service.slug}
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  aria-hidden={index !== activeIndex}
                  className={cn(
                    "object-cover transition-[opacity,transform] duration-500",
                    index === activeIndex
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-105 opacity-0"
                  )}
                />
              ))}
            </div>

            <div className="p-6 sm:p-8 lg:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-heading text-2xl tracking-tight text-primary-dark sm:text-3xl">
                  {activeService.title}
                </h3>

                <span className="flex items-center gap-2 text-xs text-muted">
                  <Clock3 size={16} />

                  {activeService.duration}
                </span>
              </div>

              <p className="mt-4 text-sm leading-[1.9] text-muted sm:text-base">
                {activeService.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href={`/services/${activeService.slug}`}
                >
                  Service Details
                </Button>

                <Button
                  href="/appointments"
                  variant="outline"
                >
                  Book Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-7 text-xs text-muted">
          Illustrative services and consultation durations
          for this demonstration website.
        </p>
      </Container>
    </section>
  );
}