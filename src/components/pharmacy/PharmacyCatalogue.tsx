"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { Search, ShoppingBag, X } from "lucide-react";

import ProductCard from "./ProductCard";

import { categories, type CategoryFilterValue } from "@/data/categories";

import { useProductSearch, type ProductSort } from "@/hooks/useProductSearch";

import { useCartStore } from "@/store/useCartStore";
import { useMounted } from "@/hooks/useMounted";
import { cn } from "@/lib/utils";

export default function PharmacyCatalogue() {
  const [query, setQuery] = useState("");

  const [category, setCategory] = useState<CategoryFilterValue>("all");

  const [sort, setSort] = useState<ProductSort>("featured");

  const products = useProductSearch(query, category, sort);

  const mounted = useMounted();

  const items = useCartStore((state) => state.items);

  const cartCount = mounted
    ? items.reduce((total, item) => total + item.quantity, 0)
    : 0;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const requestedCategory = params.get("category");

    const matchedCategory = categories.find(
      (item) => item.id === requestedCategory,
    );

    if (matchedCategory) {
      setCategory(matchedCategory.id);
    }
  }, []);

  return (
    <div>
      {/* Search and cart */}

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={21}
            strokeWidth={1.5}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            aria-label="Search pharmacy products"
            placeholder="Search healthcare essentials..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-14 w-full rounded-xl border border-line bg-surface pl-14 pr-12 text-sm outline-none focus:border-primary"
          />

          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-muted"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <Link
          href="/cart"
          className="flex h-14 items-center justify-center gap-3 rounded-xl bg-primary px-7 text-sm font-semibold text-white"
        >
          <ShoppingBag size={19} />
          View Cart ({cartCount})
        </Link>
      </div>

      {/* Category filters */}

      <div className="mt-8 flex gap-2 overflow-x-auto border-b border-line pb-5">
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={category === item.id}
            onClick={() => setCategory(item.id)}
            className={cn(
              "shrink-0 rounded-lg px-5 py-3 text-sm font-medium transition-colors",
              category === item.id
                ? "bg-primary text-white"
                : "bg-surface text-muted hover:bg-sage-light",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Results and sorting */}

      <div className="my-7 flex flex-wrap items-center justify-between gap-4">
        <p aria-live="polite" className="text-sm text-muted">
          Showing {products.length} products
        </p>

        <select
          aria-label="Sort products"
          value={sort}
          onChange={(event) => setSort(event.target.value as ProductSort)}
          className="rounded-lg border border-line bg-white px-4 py-3 text-xs text-ink"
        >
          <option value="featured">Featured</option>

          <option value="price-low">Price: Low to High</option>

          <option value="price-high">Price: High to Low</option>

          <option value="name">Name: A–Z</option>
        </select>
      </div>

      {/* Product grid */}

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-7 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {products.length === 0 && (
        <div className="py-24 text-center">
          <Search size={44} strokeWidth={1.3} className="mx-auto text-sage" />

          <h2 className="mt-5 font-heading text-2xl text-primary-dark">
            No products found
          </h2>

          <p className="mt-3 text-sm text-muted">
            Try another search or category.
          </p>

          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
              setSort("featured");
            }}
            className="mt-6 rounded-lg bg-primary px-6 py-3 text-sm text-white"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
