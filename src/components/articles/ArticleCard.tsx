import Image from "next/image";
import Link from "next/link";

import { format, parseISO } from "date-fns";

import {
  getReadingTime,
  type Article,
} from "@/data/articles";

interface Props {
  article: Article;
}

export default function ArticleCard({
  article,
}: Props) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/articles/${article.slug}`}
        className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-sage-light"
      >
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium text-muted">
          <span className="text-primary">
            {article.category}
          </span>

          <span>
            {getReadingTime(article)} min read
          </span>
        </div>

        <Link
          href={`/articles/${article.slug}`}
          className="mt-3"
        >
          <h2 className="font-heading text-xl leading-[1.5] tracking-tight text-primary-dark transition-colors group-hover:text-primary">
            {article.title}
          </h2>
        </Link>

        <p className="mt-3 flex-1 text-sm leading-[1.85] text-muted">
          {article.excerpt}
        </p>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
          <time
            dateTime={article.date}
            className="text-xs text-muted"
          >
            {format(
              parseISO(article.date),
              "d MMM yyyy"
            )}
          </time>

          <Link
            href={`/articles/${article.slug}`}
            className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
          >
            Read article
          </Link>
        </div>
      </div>
    </article>
  );
}