import Image from "next/image";
import Link from "next/link";

import {
  Check,
  Clock3,
  Stethoscope,
  ChevronLeft,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import type { MedicalService } from "@/data/services";

interface ServiceDetailsProps {
  service: MedicalService;
}

export default function ServiceDetails({
  service,
}: ServiceDetailsProps) {
  return (
    <>
      <section className="bg-surface py-12 lg:py-20">
        <Container>
          <Link
            href="/services"
            className="mb-8 inline-flex items-center gap-2 text-sm text-primary"
          >
            <ChevronLeft size={17} />
            All Services
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1 className="font-heading text-4xl leading-tight tracking-[-0.04em] text-primary-dark sm:text-5xl lg:text-6xl">
                {service.title}
              </h1>

              <p className="mt-6 text-base leading-[1.9] text-muted">
                {service.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-5 text-sm text-primary">
                <span className="flex items-center gap-2">
                  <Clock3 size={19} />

                  {service.duration}
                </span>

                <span className="flex items-center gap-2">
                  <Stethoscope size={19} />

                  {service.consultationType === "both"
                    ? "Clinic & Online"
                    : service.consultationType === "clinic"
                      ? "In-clinic"
                      : "Online"}
                </span>
              </div>

              <Button
                href="/appointments"
                size="lg"
                className="mt-8"
              >
                Book Consultation
              </Button>
            </div>

            <div className="relative aspect-[5/4] overflow-hidden rounded-[24px] bg-sage-light">
              <Image
                src={service.image}
                alt={service.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
            <div>
              <h2 className="font-heading text-3xl text-primary-dark sm:text-4xl">
                What to expect
              </h2>

              <div className="mt-7 divide-y divide-line">
                {service.includes.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 py-5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage-light text-primary">
                      <Check size={18} />
                    </div>

                    <p className="text-sm font-medium text-ink">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-primary p-8 text-white lg:p-10">
              <h2 className="font-heading text-3xl">
                Schedule your consultation.
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-white/75">
                Choose a preferred appointment date and
                consultation time through our booking interface.
              </p>

              <Button
                href="/appointments"
                variant="light"
                className="mt-7"
              >
                Book Appointment
              </Button>

              <p className="mt-5 text-xs leading-relaxed text-white/65">
                Demonstration only. This website does not
                provide medical treatment or emergency services.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}