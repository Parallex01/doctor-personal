import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import AppointmentForm from "@/components/appointments/AppointmentForm";

export const metadata: Metadata = {
  title: "Book Appointment",
};

export default function AppointmentsPage() {
  return (
    <>
      <section className="bg-sage-light py-12 sm:py-16">
        <Container>
          <h1 className="font-heading text-4xl tracking-tight text-primary-dark sm:text-5xl">
            Schedule your consultation.
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Choose your preferred consultation
            method, date and appointment time.
          </p>
        </Container>
      </section>

      <section className="min-h-[65vh] py-12 lg:py-20">
        <Container>
          <AppointmentForm />
        </Container>
      </section>
    </>
  );
}