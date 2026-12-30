"use client";

import { useMemo, useState } from "react";

import { Search, X, BookOpen } from "lucide-react";

import ArticleCard from "./ArticleCard";

import {
  articles,
  articleCategories,
} from "@/data/articles";

import { cn } from "@/lib/utils";

export default function ArticleDirectory() {
  const [category, setCategory] =
    useState("All articles");

  const [search, setSearch] = useState("");

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesCategory =
        category === "All articles" ||
        article.category === category;

      const matchesSearch =
        `${article.title} ${article.excerpt} ${article.category}`
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  return (
    <div>
      {/* Search and filtering */}

      <div className="flex flex-col justify-between gap-6 border-b border-line pb-6 xl:flex-row xl:items-center">
        <div className="flex flex-wrap gap-x-6 gap-y-4">
          {articleCategories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={cn(
                "relative py-2 text-sm font-medium transition-colors",
                category === item
                  ? "text-primary"
                  : "text-muted hover:text-primary"
              )}
            >
              {item}

              <span
                className={cn(
                  "absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary transition-transform duration-300",
                  category === item
                    ? "scale-x-100"
                    : "scale-x-0"
                )}
              />
            </button>
          ))}
        </div>

        <div className="relative w-full xl:max-w-[300px]">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            aria-label="Search articles"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search articles"
            className="h-12 w-full rounded-lg border border-line bg-white pl-11 pr-10 text-sm outline-none focus:border-primary [&::-webkit-search-cancel-button]:hidden"
          />

          {search && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted"
            >
              <X size={17} />
            </button>
          )}
        </div>
      </div>

      <p
        aria-live="polite"
        className="mt-6 text-xs text-muted"
      >
        Showing {filteredArticles.length}{" "}
        {filteredArticles.length === 1
          ? "article"
          : "articles"}
      </p>

      {filteredArticles.length > 0 ? (
        <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <ArticleCard
              key={article.slug}
              article={article}
            />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <BookOpen
            size={50}
            strokeWidth={1.2}
            className="mx-auto text-sage"
          />

          <h2 className="mt-6 font-heading text-2xl text-primary-dark">
            No matching articles
          </h2>

          <p className="mt-3 text-sm text-muted">
            Try a different keyword or category.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("All articles");
            }}
            className="mt-6 rounded-lg border border-primary px-6 py-3 text-sm font-medium text-primary"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}