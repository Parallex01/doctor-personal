"use client";

import { useMemo } from "react";

import { medicines } from "@/data/medicines";

import type {
  CategoryFilterValue,
} from "@/data/categories";

export type ProductSort =
  | "featured"
  | "price-low"
  | "price-high"
  | "name";

export function useProductSearch(
  query: string,
  category: CategoryFilterValue,
  sort: ProductSort
) {
  return useMemo(() => {
    const search = query.trim().toLowerCase();

    const products = medicines.filter((product) => {
      const matchesCategory =
        category === "all" ||
        product.category === category;

      const matchesSearch =
        product.name.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });

    return products.sort((a, b) => {
      if (sort === "name") {
        return a.name.localeCompare(b.name);
      }

      if (sort === "price-low" || sort === "price-high") {
        if (a.prescriptionRequired !== b.prescriptionRequired) {
          return a.prescriptionRequired ? 1 : -1;
        }

        return sort === "price-low"
          ? a.price - b.price
          : b.price - a.price;
      }

      return 0;
    });
  }, [query, category, sort]);
}