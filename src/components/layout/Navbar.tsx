"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ShoppingBag,
  UserRound,
} from "lucide-react";

import Logo from "./Logo";
import MobileMenu from "./MobileMenu";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white">
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-5 lg:h-[84px]">
          <Logo />

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-8"
          >
            {navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap py-3 text-[13px] font-medium transition-colors",
                    active
                      ? "text-primary"
                      : "text-ink hover:text-primary"
                  )}
                >
                  {item.label}

                  {active && (
                    <span className="absolute inset-x-0 bottom-1 h-px bg-primary" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Link
              href="/patient"
              aria-label="Patient portal"
              className="flex h-10 w-9 items-center justify-center text-primary transition-colors hover:bg-sage-light"
            >
              <UserRound size={20} strokeWidth={1.6} />
            </Link>

            <Link
              href="/cart"
              aria-label="Pharmacy cart"
              className="flex h-10 w-9 items-center justify-center text-primary transition-colors hover:bg-sage-light"
            >
              <ShoppingBag size={20} strokeWidth={1.6} />
            </Link>

            <Button
              href="/appointments"
              className="whitespace-nowrap px-4 xl:px-6"
            >
              Book Appointment
            </Button>
          </div>

          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}