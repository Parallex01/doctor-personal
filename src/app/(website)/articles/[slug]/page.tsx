import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";

import { notFound } from "next/navigation";

import { format, parseISO } from "date-fns";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import ArticleCard from "@/components/articles/ArticleCard";
import ArticleContent from "@/components/articles/ArticleContent";
import ReadingProgress from "@/components/articles/ReadingProgress";

import {
  articles,
  getArticleBySlug,
  getReadingTime,
} from "@/data/articles";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: Props) {
  const { slug } = await params;

  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const otherArticles = articles.filter(
    (item) => item.slug !== article.slug
  );

  const relatedArticles = [
    ...otherArticles.filter(
      (item) => item.category === article.category
    ),
    ...otherArticles.filter(
      (item) => item.category !== article.category
    ),
  ].slice(0, 3);

  return (
    <>
      <ReadingProgress />

      {/* Article header */}

      <section className="bg-surface pt-10 sm:pt-16">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <Link
              href="/articles"
              className="text-xs font-medium text-primary underline-offset-4 hover:underline"
            >
              All Health Articles
            </Link>

            <p className="mt-8 text-sm font-medium text-primary">
              {article.category}
            </p>

            <h1 className="mt-5 font-heading text-[34px] leading-[1.25] tracking-[-0.04em] text-primary-dark sm:text-[48px] lg:text-[60px]">
              {article.title}
            </h1>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-muted sm:text-sm">
              <time dateTime={article.date}>
                {format(
                  parseISO(article.date),
                  "d MMMM yyyy"
                )}
              </time>

              <span>
                {getReadingTime(article)} min read
              </span>

              <span>Sample editorial content</span>
            </div>
          </div>

          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-2xl bg-sage-light sm:aspect-[16/7] lg:mt-14">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Container>

        <div className="h-10 lg:h-16" />
      </section>

      {/* Reading workspace */}

      <section className="py-12 lg:py-20">
        <Container>
          <ArticleContent article={article} />
        </Container>
      </section>

      {/* Consultation prompt */}

      <section className="py-8">
        <Container>
          <div className="rounded-2xl bg-primary-dark p-8 text-white sm:p-12">
            <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
              <div>
                <h2 className="font-heading text-2xl leading-relaxed sm:text-3xl">
                  Have questions about your health?
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
                  Discuss your individual concerns
                  with a qualified healthcare
                  professional.
                </p>
              </div>

              <Button
                href="/appointments"
                variant="light"
                className="shrink-0"
              >
                Explore Consultations
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Related articles */}

      <section className="py-14 lg:py-24">
        <Container>
          <div className="mb-9 flex flex-wrap items-center justify-between gap-5">
            <h2 className="font-heading text-3xl text-primary-dark sm:text-4xl">
              Continue reading
            </h2>

            <Link
              href="/articles"
              className="text-sm font-medium text-primary underline underline-offset-4"
            >
              View All Articles
            </Link>
          </div>

          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((item) => (
              <ArticleCard
                key={item.slug}
                article={item}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}