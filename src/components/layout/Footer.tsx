import Link from "next/link";

import Logo from "./Logo";

import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <Container>
        <div className="flex flex-col justify-between gap-8 py-10 lg:flex-row lg:items-center">
          <div>
            <Logo />

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Personalised healthcare, convenient
              consultations and essential healthcare
              products.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-7 gap-y-4 text-sm text-muted">
            <Link href="/about">About</Link>
            <Link href="/credentials">Credentials</Link>
            <Link href="/services">Services</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-line py-5 text-xs text-muted sm:flex-row">
          <p>
            © 2026 Dr. Arjun Mehra. Demo website.
          </p>

          <div className="flex gap-6">
            <Link href="/privacy">Privacy Policy</Link>

            <Link href="/terms">Terms of Use</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}