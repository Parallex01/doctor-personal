import type { Article } from "@/data/articles";

interface Props {
  article: Article;
}

export default function ArticleContent({
  article,
}: Props) {
  return (
    <div className="grid items-start gap-12 lg:grid-cols-[220px_minmax(0,760px)] lg:justify-center lg:gap-16 xl:gap-24">
      {/* Table of contents */}

      <aside className="lg:sticky lg:top-32">
        <h2 className="text-sm font-semibold text-primary-dark">
          In this article
        </h2>

        <nav
          aria-label="Article contents"
          className="mt-5 border-l border-line"
        >
          {article.sections.map((section, index) => (
            <a
              key={section.heading}
              href={`#article-section-${index}`}
              className="block py-3 pl-5 text-xs leading-relaxed text-muted transition-colors hover:text-primary"
            >
              {section.heading}
            </a>
          ))}
        </nav>
      </aside>

      {/* Main reading area */}

      <div id="article-body">
        <p className="border-b border-line pb-8 font-heading text-xl leading-[1.85] text-primary-dark sm:text-2xl">
          {article.excerpt}
        </p>

        <div className="space-y-10 pt-10">
          {article.sections.map((section, index) => (
            <section
              key={section.heading}
              id={`article-section-${index}`}
              className="scroll-mt-32"
            >
              <h2 className="font-heading text-2xl leading-relaxed tracking-tight text-primary-dark sm:text-3xl">
                {section.heading}
              </h2>

              <div className="mt-5 space-y-5">
                {section.paragraphs.map(
                  (paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className="text-[15px] leading-[2] text-muted sm:text-base"
                    >
                      {paragraph}
                    </p>
                  )
                )}
              </div>
            </section>
          ))}
        </div>

        {/* Educational disclaimer */}

        <div className="mt-12 rounded-xl bg-surface p-6 sm:p-8">
          <h3 className="text-sm font-semibold text-primary-dark">
            About this information
          </h3>

          <p className="mt-3 text-xs leading-[1.9] text-muted">
            This is illustrative educational content
            created for a demonstration website.
            It has not been medically reviewed
            and should not replace advice from a
            qualified healthcare professional.
          </p>
        </div>
      </div>
    </div>
  );
}