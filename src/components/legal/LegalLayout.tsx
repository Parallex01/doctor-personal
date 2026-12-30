import Container from "@/components/ui/Container";

import type { LegalSection } from "@/data/legal";

interface Props {
  title: string;
  description: string;
  sections: LegalSection[];
}

export default function LegalLayout({
  title,
  description,
  sections,
}: Props) {
  return (
    <>
      <section className="bg-surface py-14 sm:py-20">
        <Container>
          <h1 className="font-heading text-4xl tracking-tight text-primary-dark sm:text-6xl">
            {title}
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        </Container>
      </section>

      <section className="py-14 lg:py-24">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[250px_minmax(0,800px)] lg:justify-center lg:gap-20">
            <aside className="lg:sticky lg:top-32">
              <h2 className="text-sm font-semibold text-primary-dark">
                On this page
              </h2>

              <nav
                aria-label="Page contents"
                className="mt-5 border-l border-line"
              >
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block py-3 pl-5 text-xs leading-relaxed text-muted transition-colors hover:text-primary"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </aside>

            <div>
              <div className="mb-10 rounded-xl bg-sage-light p-6">
                <p className="text-sm leading-relaxed text-primary">
                  This document describes a demonstration
                  website and must be reviewed before
                  production use.
                </p>
              </div>

              <div className="space-y-10">
                {sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-32 border-b border-line pb-10 last:border-0"
                  >
                    <h2 className="font-heading text-2xl leading-relaxed text-primary-dark">
                      {section.title}
                    </h2>

                    <div className="mt-5 space-y-4">
                      {section.paragraphs.map(
                        (paragraph, index) => (
                          <p
                            key={index}
                            className="text-sm leading-[1.95] text-muted sm:text-base"
                          >
                            {paragraph}
                          </p>
                        )
                      )}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}