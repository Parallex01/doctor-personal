import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import ServiceDirectory from "@/components/services/ServiceDirectory";

export const metadata: Metadata = {
  title: "Medical Services",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-sage-light py-16 sm:py-24">
        <Container>
          <h1 className="max-w-4xl font-heading text-4xl leading-tight tracking-[-0.04em] text-primary-dark sm:text-5xl lg:text-6xl">
            Personalised care, built around your needs.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
            Explore our demonstration range of medical
            consultations, preventive healthcare and
            ongoing medical support.
          </p>
        </Container>
      </section>

      <section className="py-12 lg:py-20">
        <Container>
          <ServiceDirectory />
        </Container>
      </section>
    </>
  );
}