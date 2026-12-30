import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import ClinicGallery from "./ClinicGallery";

import ClinicHours from "@/components/contact/ClinicHours";
import ClinicLocation from "@/components/contact/ClinicLocation";

export default function ClinicSection() {
  return (
    <section className="bg-white py-16 sm:py-24 lg:py-28">
      <Container>
        {/* Heading */}

        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <div>
            <h2 className="max-w-4xl font-heading text-[36px] leading-[1.2] tracking-[-0.045em] text-primary-dark sm:text-[46px] lg:text-[54px]">
              A space designed around your wellbeing.
            </h2>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
              Explore a welcoming healthcare environment
              designed for comfort, privacy and
              personalised consultations.
            </p>
          </div>

          <Button
            href="/about"
            variant="outline"
            className="self-start lg:self-auto"
          >
            About the Clinic
          </Button>
        </div>

        {/* Interactive gallery */}

        <ClinicGallery />

        <p className="mt-5 text-xs text-muted">
          Illustrative clinic photography for this
          demonstration website.
        </p>

        {/* Clinic information */}

        <div className="mt-12 grid gap-10 border-y border-line py-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-[1fr_1fr_0.85fr] lg:gap-12 lg:py-12">
          <ClinicHours />

          <ClinicLocation />

          <div className="flex flex-col justify-center md:col-span-2 lg:col-span-1 lg:border-l lg:border-line lg:pl-10">
            <h3 className="font-heading text-2xl leading-snug text-primary-dark">
              Planning your next visit?
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              Choose a consultation date and time
              that works for you.
            </p>

            <Button
              href="/appointments"
              className="mt-6 self-start"
            >
              Book Appointment
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}