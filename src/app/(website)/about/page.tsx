import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  HeartHandshake,
  MessagesSquare,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import { doctor } from "@/data/doctor";

export const metadata: Metadata = {
  title: "About the Doctor",
  description:
    "Explore our approach to patient-centred healthcare and medical consultations.",
};

const principles = [
  {
    title: "Understanding your needs",
    description:
      "Every consultation begins with listening, understanding your concerns and recognising your individual healthcare needs.",
    icon: HeartHandshake,
  },
  {
    title: "Clarity in communication",
    description:
      "Healthcare information should be accessible, understandable and communicated without unnecessary complexity.",
    icon: MessagesSquare,
  },
  {
    title: "Continuity of care",
    description:
      "A thoughtful approach to follow-up consultations, preventive healthcare and long-term wellbeing.",
    icon: Stethoscope,
  },
];

const approach = [
  {
    title: "Listen and understand",
    description:
      "Begin with a conversation about your concerns, lifestyle and healthcare expectations.",
  },
  {
    title: "Evaluate thoughtfully",
    description:
      "Consider the available information and discuss appropriate next steps.",
  },
  {
    title: "Explain your options",
    description:
      "Make healthcare decisions easier to understand through clear communication.",
  },
  {
    title: "Support your journey",
    description:
      "Encourage appropriate follow-ups and continuity of care.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Professional introduction */}

      <section className="overflow-hidden bg-surface">
        <Container>
          <div className="grid items-center gap-10 py-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20 lg:py-20">

            <div className="relative aspect-[4/5] max-h-[650px] overflow-hidden rounded-t-[160px] rounded-b-2xl bg-sage-light sm:rounded-t-[220px]">
              <Image
                src="/images/doctor/doctor-profile.webp"
                alt="Illustrative portrait of a physician"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center"
              />
            </div>

            <div className="lg:py-10">
              <p className="text-sm font-medium text-primary">
                {doctor.specialty}
              </p>

              <h1 className="mt-5 max-w-2xl font-heading text-[40px] leading-[1.15] tracking-[-0.045em] text-primary-dark sm:text-[54px] xl:text-[68px]">
                Medicine with a human approach.
              </h1>

              <div className="mt-8 h-px w-20 bg-sage" />

              <h2 className="mt-8 font-heading text-2xl text-primary-dark sm:text-3xl">
                {doctor.name}
              </h2>

              <p className="mt-5 max-w-xl text-[15px] leading-[1.95] text-muted">
                A healthcare experience built around
                thoughtful consultations, clear communication
                and an individual approach to wellbeing.
              </p>

              <p className="mt-4 max-w-xl text-[15px] leading-[1.95] text-muted">
                From everyday health concerns to preventive
                healthcare and follow-up consultations,
                our approach places the patient at the
                centre of the experience.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  href="/appointments"
                  variant="primary"
                  size="lg"
                >
                  Schedule Consultation
                </Button>

                <Button
                  href="/credentials"
                  variant="outline"
                  size="lg"
                >
                  View Credentials
                </Button>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-muted">
                Illustrative physician profile for
                demonstration purposes.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Philosophy */}

      <section className="py-16 lg:py-28">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <h2 className="max-w-2xl font-heading text-3xl leading-tight tracking-tight text-primary-dark sm:text-5xl">
              A philosophy centred around you.
            </h2>

            <p className="max-w-lg text-sm leading-[1.9] text-muted">
              Good healthcare is about more than a
              consultation. It is about understanding,
              communication and supporting informed
              decisions.
            </p>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-16">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group border-t border-line pt-8"
                >
                  <Icon
                    size={42}
                    strokeWidth={1.2}
                    className="text-primary transition-transform duration-300 group-hover:-translate-y-1"
                  />

                  <h3 className="mt-6 font-heading text-xl leading-relaxed text-primary-dark">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-[1.9] text-muted">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Consultation photography */}

      <section>
        <Container>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sage-light sm:aspect-[16/7]">
            <Image
              src="/images/doctor/consultation.webp"
              alt="Illustrative doctor and patient consultation"
              fill
              sizes="100vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/10 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-12">
              <p className="max-w-2xl font-heading text-2xl leading-relaxed sm:text-4xl">
                Healthcare begins with a conversation.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Consultation approach */}

      <section className="py-16 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1fr] lg:gap-24">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <h2 className="font-heading text-3xl leading-tight text-primary-dark sm:text-5xl">
                What to expect during your visit.
              </h2>

              <p className="mt-6 max-w-md text-sm leading-[1.9] text-muted">
                A structured consultation experience
                designed around your questions,
                concerns and healthcare needs.
              </p>

              <Link
                href="/services"
                className="mt-7 inline-block text-sm font-semibold text-primary underline underline-offset-4"
              >
                Explore Medical Services
              </Link>
            </div>

            <div className="divide-y divide-line border-y border-line">
              {approach.map((item) => (
                <article
                  key={item.title}
                  className="group flex items-start gap-5 py-8 sm:gap-8"
                >
                  <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sage-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Stethoscope
                      size={21}
                      strokeWidth={1.4}
                    />
                  </div>

                  <div>
                    <h3 className="font-heading text-xl text-primary-dark">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-lg text-sm leading-[1.9] text-muted">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Professional credentials */}

      <section className="bg-sage-light py-14 lg:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-white">
              <Image
                src="/images/credentials/certificates-wall.webp"
                alt="Illustrative professional certificate display"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div>
              <ShieldCheck
                size={42}
                strokeWidth={1.2}
                className="text-primary"
              />

              <h2 className="mt-6 font-heading text-3xl leading-tight text-primary-dark sm:text-4xl">
                Professional transparency.
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-[1.9] text-muted">
                Medical qualifications, professional
                registrations and relevant certifications
                belong in an accessible and dedicated
                section of the clinic website.
              </p>

              <Button
                href="/credentials"
                variant="primary"
                size="lg"
                className="mt-7"
              >
                Explore Credentials
              </Button>

              <p className="mt-5 text-xs leading-relaxed text-muted">
                Verified professional documents must
                be supplied by the clinic before
                production use.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Final consultation CTA */}

      <section className="bg-primary-dark py-14 text-white lg:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h2 className="max-w-2xl font-heading text-3xl leading-tight sm:text-4xl lg:text-5xl">
                Your health deserves attention.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70">
                Explore consultation options and
                choose a convenient appointment time.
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