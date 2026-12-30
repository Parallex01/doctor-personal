import Link from "next/link";

import { ShieldCheck } from "lucide-react";

import Container from "@/components/ui/Container";

export default function CheckoutPage() {
  return (
    <section className="bg-surface py-20 lg:py-28">
      <Container>
        <div className="mx-auto max-w-xl rounded-2xl border border-line bg-white p-8 text-center sm:p-12">
          <ShieldCheck
            size={56}
            strokeWidth={1.2}
            className="mx-auto text-primary"
          />

          <h1 className="mt-6 font-heading text-3xl text-primary-dark">
            Checkout preview
          </h1>

          <p className="mt-5 text-sm leading-relaxed text-muted">
            You have reached the final stage of the
            demonstration shopping experience.
            No order has been placed and no payment
            or personal information is required.
          </p>

          <Link
            href="/cart"
            className="mt-8 inline-flex rounded-lg bg-primary px-7 py-4 text-sm font-semibold text-white"
          >
            Return to Cart
          </Link>
        </div>
      </Container>
    </section>
  );
}