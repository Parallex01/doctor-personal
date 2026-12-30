"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  CalendarDays,
  FileText,
  ClipboardList,
  ShoppingBag,
  Bell,
  UserRound,
  Stethoscope,
  Menu,
  X,
  LogOut,
} from "lucide-react";

import { cn } from "@/lib/utils";

const navigation = [
  {
    label: "Overview",
    href: "/patient",
    icon: LayoutDashboard,
  },
  {
    label: "Appointments",
    href: "/patient/appointments",
    icon: CalendarDays,
  },
  {
    label: "Prescriptions",
    href: "/patient/prescriptions",
    icon: FileText,
  },
  {
    label: "Medical Reports",
    href: "/patient/reports",
    icon: ClipboardList,
  },
  {
    label: "Pharmacy Orders",
    href: "/patient/orders",
    icon: ShoppingBag,
  },
  {
    label: "Reminders",
    href: "/patient/reminders",
    icon: Bell,
  },
  {
    label: "Profile",
    href: "/patient/profile",
    icon: UserRound,
  },
];

export default function PatientSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between bg-primary-dark px-5 text-white lg:hidden">
        <Link
          href="/patient"
          className="flex items-center gap-3"
        >
          <Stethoscope size={24} />
          <span className="font-semibold">
            Patient Portal
          </span>
        </Link>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>

      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-primary-dark px-5 py-8 text-white transition-transform duration-300 lg:translate-x-0",
          open
            ? "translate-x-0"
            : "-translate-x-full"
        )}
      >
        <Link
          href="/patient"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 px-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
            <Stethoscope size={25} />
          </div>

          <div>
            <p className="font-semibold">
              Patient Portal
            </p>

            <p className="mt-1 text-[11px] text-white/50">
              Healthcare workspace
            </p>
          </div>
        </Link>

        <nav className="mt-12 flex-1 space-y-1.5">
          {navigation.map((item) => {
            const Icon = item.icon;

            const active =
              pathname.replace(/\/$/, "") ===
              item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-3.5 text-sm transition-colors",
                  active
                    ? "bg-white/15 font-medium text-white"
                    : "text-white/65 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon size={19} strokeWidth={1.6} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/15 pt-5">
          <p className="mb-4 px-4 text-xs text-white/50">
            Demonstration workspace
          </p>

          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-white/80 hover:bg-white/10"
          >
            <LogOut size={18} />
            Back to Website
          </Link>
        </div>
      </aside>
    </>
  );
}