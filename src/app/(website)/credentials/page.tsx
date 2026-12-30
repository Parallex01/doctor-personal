import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import QualificationList from "@/components/credentials/QualificationList";
import RegistrationDetails from "@/components/credentials/RegistrationDetails";

export const metadata: Metadata = {
  title: "Professional Credentials",
};

export default function CredentialsPage() {
  return (
    <>
      <section className="bg-sage-light py-16 sm:py-20 lg:py-24">
        <Container>
          <h1 className="max-w-3xl font-heading text-4xl leading-tight tracking-tight text-primary-dark sm:text-5xl lg:text-6xl">
            Professional qualifications and credentials.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
            Explore educational qualifications,
            professional registration and additional
            medical certifications.
          </p>
        </Container>
      </section>

      <section className="py-14 lg:py-20">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_340px] lg:gap-14">
            <QualificationList />

            <RegistrationDetails />
          </div>
        </Container>
      </section>
    </>
  );
}