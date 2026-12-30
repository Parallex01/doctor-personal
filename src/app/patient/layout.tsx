import type { Metadata } from "next";
import Link from "next/link";

import { Bell } from "lucide-react";

import PatientSidebar from "@/components/patient/PatientSidebar";

export const metadata: Metadata = {
  title: "Patient Portal",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-surface">
      <PatientSidebar />

      <div className="min-h-screen lg:ml-[260px]">
        <header className="hidden h-20 items-center justify-between border-b border-line bg-white px-8 lg:flex xl:px-12">
          <p className="text-sm text-muted">
            Patient workspace
          </p>

          <div className="flex items-center gap-5">
            <Link
              href="/patient/reminders"
              aria-label="View reminders"
              className="rounded-lg border border-line p-3 text-primary"
            >
              <Bell size={19} />
            </Link>

            <Link
              href="/patient/profile"
              className="flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-light text-xs font-semibold text-primary">
                DP
              </div>

              <div>
                <p className="text-sm font-semibold text-primary-dark">
                  Demo Patient
                </p>

                <p className="text-[11px] text-muted">
                  Patient account preview
                </p>
              </div>
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-[1600px] p-5 sm:p-8 xl:p-12">
          {children}
        </main>
      </div>
    </div>
  );
}