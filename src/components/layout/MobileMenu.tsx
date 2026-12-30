"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Menu,
  X,
  CalendarDays,
  UserRound,
  ShoppingBag,
} from "lucide-react";

import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(!open)}
        className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-primary"
      >
        {open ? <X size={23} /> : <Menu size={23} />}
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
            className="fixed inset-0 top-[72px] z-40 bg-black/25"
          />

          <nav
            id="mobile-navigation"
            className="absolute inset-x-0 top-full z-50 border-t border-line bg-white px-6 py-6 shadow-lg"
          >
            <div className="flex flex-col">
              {navigation.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "border-b border-line py-4 text-base",
                      active
                        ? "font-semibold text-primary"
                        : "text-muted"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <Link
                href="/patient"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-lg border border-line px-3 py-3 text-sm"
              >
                <UserRound size={17} />
                Patient Portal
              </Link>

              <Link
                href="/cart"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-lg border border-line px-3 py-3 text-sm"
              >
                <ShoppingBag size={17} />
                Pharmacy Cart
              </Link>
            </div>

            <Link
              href="/appointments"
              onClick={() => setOpen(false)}
              className="mt-4 flex items-center justify-center gap-3 rounded-lg bg-primary px-5 py-4 text-sm font-semibold text-white"
            >
              <CalendarDays size={18} />
              Book Appointment
            </Link>
          </nav>
        </>
      )}
    </div>
  );
}