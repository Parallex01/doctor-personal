import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  CalendarDays,
  MapPin,
  Phone,
  Mail,
  MessageSquare,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import ContactForm from "@/components/contact/ContactForm";
import ClinicLocation from "@/components/contact/ClinicLocation";
import WeeklySchedule from "@/components/contact/WeeklySchedule";

import ClinicGallery from "@/components/home/ClinicGallery";

import { clinic } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Contact the Clinic",
  description:
    "Explore clinic information, consultation hours and appointment assistance.",
};

const enquiries = [
  {
    title: "Appointment assistance",
    description:
      "Explore consultation types, available dates and appointment scheduling.",
    href: "/appointments",
    action: "Book a consultation",
    icon: CalendarDays,
  },
  {
    title: "Pharmacy enquiries",
    description:
      "Explore healthcare products, medical devices and personal care essentials.",
    href: "/pharmacy",
    action: "Explore pharmacy",
    icon: MessageSquare,
  },
  {
    title: "Professional information",
    description:
      "Explore the doctor's professional profile and credential information.",
    href: "/credentials",
    action: "View credentials",
    icon: MapPin,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Introduction */}

      <section className="bg-surface pt-14 sm:pt-20 lg:pt-24">
        <Container>
          <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
            <h1 className="max-w-4xl font-heading text-[38px] leading-[1.15] tracking-[-0.045em] text-primary-dark sm:text-[52px] lg:text-[64px]">
              Healthcare starts with a conversation.
            </h1>

            <p className="max-w-md text-sm leading-[1.9] text-muted lg:pb-2 lg:text-base">
              Find clinic information, explore
              consultation timings and get assistance
              with your next appointment.
            </p>
          </div>

          {/* Architectural photograph */}

          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-2xl bg-sage-light sm:aspect-[2.8/1] lg:mt-14">
            <Image
              src={clinic.images.reception}
              alt="Illustrative clinic reception and waiting area"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-10">
              <p className="font-heading text-2xl sm:text-3xl">
                {clinic.name}
              </p>

              <p className="mt-2 text-xs text-white/75">
                Illustrative clinic photography
              </p>
            </div>
          </div>
        </Container>

        <div className="h-10 sm:h-16" />
      </section>

      {/* Contact information strip */}

      <section className="border-y border-line bg-white">
        <Container>
          <div className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="flex items-start gap-4 py-7 md:pr-6">
              <MapPin
                size={25}
                strokeWidth={1.4}
                className="shrink-0 text-primary"
              />

              <div>
                <h2 className="text-sm font-semibold text-primary-dark">
                  Visit the clinic
                </h2>

                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {clinic.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 py-7 md:px-6">
              <Phone
                size={25}
                strokeWidth={1.4}
                className="shrink-0 text-primary"
              />

              <div>
                <h2 className="text-sm font-semibold text-primary-dark">
                  Call the clinic
                </h2>

                {clinic.phone ? (
                  <a
                    href={`tel:${clinic.phone}`}
                    className="mt-2 block text-xs text-primary hover:underline"
                  >
                    {clinic.phone}
                  </a>
                ) : (
                  <p className="mt-2 text-xs text-muted">
                    Contact number to be provided
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-4 py-7 md:pl-6">
              <Mail
                size={25}
                strokeWidth={1.4}
                className="shrink-0 text-primary"
              />

              <div>
                <h2 className="text-sm font-semibold text-primary-dark">
                  Email enquiries
                </h2>

                {clinic.email ? (
                  <a
                    href={`mailto:${clinic.email}`}
                    className="mt-2 block break-all text-xs text-primary hover:underline"
                  >
                    {clinic.email}
                  </a>
                ) : (
                  <p className="mt-2 text-xs text-muted">
                    Email address to be provided
                  </p>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Main contact workspace */}

      <section className="py-14 lg:py-24">
        <Container>
          <div className="grid items-start gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <div>
              <ContactForm />
            </div>

            <aside className="lg:border-l lg:border-line lg:pl-12">
              <WeeklySchedule />

              <div className="mt-10 border-t border-line pt-10">
                <ClinicLocation />
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Helpful links */}

      <section className="bg-surface py-14 lg:py-20">
        <Container>
          <h2 className="font-heading text-3xl leading-tight text-primary-dark sm:text-4xl">
            How can we help you?
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {enquiries.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group flex flex-col border-t border-line pt-7"
                >
                  <Icon
                    size={32}
                    strokeWidth={1.3}
                    className="text-primary transition-transform duration-300 group-hover:-translate-y-1"
                  />

                  <h3 className="mt-5 font-heading text-xl text-primary-dark">
                    {item.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-[1.9] text-muted">
                    {item.description}
                  </p>

                  <Link
                    href={item.href}
                    className="mt-6 self-start text-sm font-semibold text-primary underline underline-offset-4"
                  >
                    {item.action}
                  </Link>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Clinic experience */}

      <section className="py-14 lg:py-24">
        <Container>
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 className="font-heading text-3xl leading-tight text-primary-dark sm:text-4xl">
                Explore our clinic.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                Take a closer look at the consultation
                environment and patient spaces.
              </p>
            </div>

            <Button
              href="/about"
              variant="outline"
            >
              About the Clinic
            </Button>
          </div>

          <ClinicGallery />

          <p className="mt-5 text-xs text-muted">
            Illustrative photographs for this
            demonstration website.
          </p>
        </Container>
      </section>

      {/* Map — only when supplied */}

      {clinic.mapsEmbedUrl && (
        <section className="pb-16 lg:pb-24">
          <Container>
            <div className="overflow-hidden rounded-2xl border border-line">
              <iframe
                title="Clinic location"
                src={clinic.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[350px] w-full border-0 lg:h-[450px]"
                allowFullScreen
              />
            </div>
          </Container>
        </section>
      )}

      {/* Appointment CTA */}

      <section className="bg-primary-dark py-14 text-white lg:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-heading text-3xl leading-tight sm:text-4xl">
                Ready to plan your next visit?
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70">
                Choose your preferred consultation
                method, date and appointment time.
              </p>
            </div>

            <Button
              href="/appointments"
              variant="light"
              size="lg"
              className="shrink-0"
            >
              Book Appointment
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}