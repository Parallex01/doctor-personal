"use client";

import { useMemo, useState } from "react";

import { Search, X } from "lucide-react";

import ServiceItem from "./ServiceItem";

import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "All Services" },
  { id: "clinic", label: "In-clinic" },
  { id: "online", label: "Online" },
] as const;

type Filter = (typeof filters)[number]["id"];

export default function ServiceDirectory() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const filteredServices = useMemo(() => {
    const search = query.trim().toLowerCase();

    return services.filter((service) => {
      const matchesQuery =
        service.title.toLowerCase().includes(search) ||
        service.description.toLowerCase().includes(search);

      const matchesFilter =
        filter === "all" ||
        service.consultationType === filter ||
        service.consultationType === "both";

      return matchesQuery && matchesFilter;
    });
  }, [query, filter]);

  return (
    <div>
      <div className="flex flex-col justify-between gap-5 border-b border-line pb-6 lg:flex-row lg:items-center">

        {/* Filters */}

        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={cn(
                "rounded-lg px-5 py-3 text-sm font-medium transition-colors",
                filter === item.id
                  ? "bg-primary text-white"
                  : "bg-surface text-muted hover:bg-sage-light"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Search */}

        <div className="relative w-full lg:max-w-sm">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            aria-label="Search medical services"
            placeholder="Search medical services..."
            value={query}
            onChange={(event) =>
              setQuery(event.target.value)
            }
            className="h-12 w-full rounded-lg border border-line bg-white pl-12 pr-10 text-sm outline-none focus:border-primary"
          />

          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted"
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
        {filteredServices.length} services available
      </p>

      {filteredServices.map((service) => (
        <ServiceItem
          key={service.slug}
          service={service}
        />
      ))}

      {filteredServices.length === 0 && (
        <div className="py-24 text-center">
          <Search
            size={42}
            strokeWidth={1.3}
            className="mx-auto text-sage"
          />

          <h3 className="mt-5 font-heading text-2xl text-primary">
            No matching services
          </h3>

          <p className="mt-3 text-sm text-muted">
            Try a different search or consultation type.
          </p>

          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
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