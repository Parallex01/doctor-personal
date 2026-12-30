import Image from "next/image";

import {
  GraduationCap,
  ShieldCheck,
  Award,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const highlights = [
  {
    icon: GraduationCap,
    title: "Medical Qualifications",
    description:
      "Educational background and medical specialisation.",
  },
  {
    icon: ShieldCheck,
    title: "Medical Registration",
    description:
      "Professional registration and licensing information.",
  },
  {
    icon: Award,
    title: "Professional Certifications",
    description:
      "Additional training and professional development.",
  },
];

export default function CredentialsSection() {
  return (
    <section className="overflow-hidden bg-white py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-20">

          {/* Photography */}

          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[24px] bg-sage-light lg:aspect-[1.08/1]">
              <Image
                src="/images/credentials/certificates-wall.webp"
                alt="Illustrative medical clinic interior with framed qualifications"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-4 left-5 right-5 rounded-xl border border-line bg-white p-5 shadow-sm sm:left-auto sm:right-6 sm:max-w-[280px]">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sage-light">
                  <ShieldCheck
                    size={25}
                    strokeWidth={1.5}
                    className="text-primary"
                  />
                </div>

                <div>
                  <p className="text-sm font-semibold text-primary-dark">
                    Professional transparency
                  </p>

                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Explore qualifications and registration.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}

          <div className="pt-5 lg:pt-0">
            <h2 className="max-w-xl font-heading text-[34px] leading-[1.2] tracking-[-0.04em] text-primary-dark sm:text-[44px] lg:text-[50px]">
              Expertise you can trust.
            </h2>

            <p className="mt-5 max-w-lg text-[15px] leading-[1.9] text-muted">
              Knowing your doctor's professional background
              is an important part of making informed
              healthcare decisions.
            </p>

            <div className="mt-7 divide-y divide-line">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group flex items-start gap-5 py-5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sage-light transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon
                        size={24}
                        strokeWidth={1.5}
                      />
                    </div>

                    <div>
                      <h3 className="text-base font-semibold text-ink">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Button
              href="/credentials"
              variant="outline"
              size="lg"
              className="mt-5"
            >
              View All Credentials
            </Button>

            <p className="mt-4 text-xs text-muted">
              Demonstration profile. Credential details
              are pending verification.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}