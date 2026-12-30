import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import PharmacyCatalogue from "@/components/pharmacy/PharmacyCatalogue";

export const metadata: Metadata = {
  title: "Digital Pharmacy",
};

export default function PharmacyPage() {
  return (
    <>
      <section className="bg-sage-light py-14 sm:py-20">
        <Container>
          <h1 className="font-heading text-4xl tracking-[-0.04em] text-primary-dark sm:text-5xl lg:text-6xl">
            Your everyday healthcare essentials.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            Explore medical devices, personal care,
            first-aid supplies and wellness products.
          </p>

          <p className="mt-4 text-xs text-muted">
            Demonstration catalogue with illustrative
            products, prices and availability.
          </p>
        </Container>
      </section>

      <section className="py-12 lg:py-20">
        <Container>
          <PharmacyCatalogue />
        </Container>
      </section>
    </>
  );
}