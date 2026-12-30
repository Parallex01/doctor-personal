import type { Metadata } from "next";

import {
  FileUp,
  ScanLine,
  ShieldCheck,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import PrescriptionUpload from "@/components/pharmacy/PrescriptionUpload";
import PrescriptionNotice from "@/components/pharmacy/PrescriptionNotice";

export const metadata: Metadata = {
  title: "Prescription Assistance",
  description:
    "Explore our demonstration prescription document preview interface.",
};

const steps = [
  {
    title: "Select your document",
    description:
      "Choose a fictional sample prescription from your device.",
    icon: FileUp,
  },
  {
    title: "Review the preview",
    description:
      "View the selected image or PDF directly within the interface.",
    icon: ScanLine,
  },
  {
    title: "Local document handling",
    description:
      "Remove or replace your document whenever required.",
    icon: ShieldCheck,
  },
];

export default function PrescriptionPage() {
  return (
    <>
      <section className="bg-surface py-14 sm:py-20">
        <Container>
          <h1 className="max-w-4xl font-heading text-4xl tracking-tight text-primary-dark sm:text-6xl">
            Prescription assistance.
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Explore a convenient document preview
            experience for sample prescriptions.
          </p>
        </Container>
      </section>

      <section className="py-14 lg:py-24">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            <PrescriptionUpload />

            <aside>
              <h2 className="font-heading text-3xl text-primary-dark">
                How it works
              </h2>

              <div className="mt-7 divide-y divide-line">
                {steps.map((step) => {
                  const Icon = step.icon;

                  return (
                    <article
                      key={step.title}
                      className="flex items-start gap-5 py-6"
                    >
                      <Icon
                        size={28}
                        strokeWidth={1.4}
                        className="shrink-0 text-primary"
                      />

                      <div>
                        <h3 className="text-sm font-semibold text-primary-dark">
                          {step.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {step.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="mt-7">
                <PrescriptionNotice />
              </div>

              <Button
                href="/pharmacy"
                variant="outline"
                className="mt-7"
              >
                Explore Pharmacy
              </Button>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}