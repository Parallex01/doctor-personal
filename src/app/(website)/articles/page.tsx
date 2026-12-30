import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import Container from "@/components/ui/Container";
import ArticleDirectory from "@/components/articles/ArticleDirectory";

import {
  articles,
  getReadingTime,
} from "@/data/articles";

export const metadata: Metadata = {
  title: "Health Articles & Insights",
  description:
    "Explore educational articles about preventive healthcare, lifestyle and general wellbeing.",
};

export default function ArticlesPage() {
  const featured =
    articles.find((article) => article.featured) ??
    articles[0];

  return (
    <>
      {/* Editorial introduction */}

      <section className="bg-surface py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <h1 className="max-w-3xl font-heading text-[40px] leading-[1.15] tracking-[-0.045em] text-primary-dark sm:text-[56px] lg:text-[72px]">
              Knowledge for better health.
            </h1>

            <p className="max-w-md text-sm leading-[1.9] text-muted lg:pb-3 lg:text-base">
              Explore healthcare insights, preventive
              care and thoughtful perspectives on
              everyday wellbeing.
            </p>
          </div>

          {/* Featured article */}

          <div className="mt-12 grid overflow-hidden rounded-2xl bg-white lg:grid-cols-[1.1fr_0.9fr]">
            <Link
              href={`/articles/${featured.slug}`}
              className="group relative block min-h-[280px] overflow-hidden bg-sage-light sm:min-h-[380px] lg:min-h-[460px]"
            >
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </Link>

            <div className="flex flex-col justify-center p-7 sm:p-10 xl:p-14">
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted">
                <span className="font-medium text-primary">
                  {featured.category}
                </span>

                <span>
                  {getReadingTime(featured)} min read
                </span>
              </div>

              <h2 className="mt-5 font-heading text-3xl leading-[1.35] tracking-tight text-primary-dark sm:text-4xl">
                {featured.title}
              </h2>

              <p className="mt-5 text-sm leading-[1.9] text-muted">
                {featured.excerpt}
              </p>

              <Link
                href={`/articles/${featured.slug}`}
                className="mt-8 self-start rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Read Featured Article
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Article library */}

      <section className="py-14 lg:py-24">
        <Container>
          <h2 className="mb-8 font-heading text-3xl tracking-tight text-primary-dark sm:text-4xl">
            Explore our articles
          </h2>

          <ArticleDirectory />

          <p className="mt-12 border-t border-line pt-6 text-xs leading-relaxed text-muted">
            These demonstration articles provide
            general educational information and
            are not a substitute for individual
            medical advice, diagnosis or treatment.
          </p>
        </Container>
      </section>
    </>
  );
}