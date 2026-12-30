import Image from "next/image";
import Link from "next/link";

import AddToCartButton from "./AddToCartButton";

import type { Medicine } from "@/types/medicine";

import { categories } from "@/data/categories";
import { formatCurrency } from "@/lib/currency";

interface ProductCardProps {
  product: Medicine;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const category = categories.find(
    (item) => item.id === product.category
  );

  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/pharmacy/${product.slug}`}
        className="relative aspect-square overflow-hidden rounded-2xl bg-surface"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {product.prescriptionRequired && (
          <span className="absolute left-3 top-3 rounded-md bg-white px-3 py-1.5 text-[10px] font-semibold text-primary">
            Rx Only
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col pt-5">
        <p className="text-[11px] font-medium text-muted">
          {category?.label}
        </p>

        <Link href={`/pharmacy/${product.slug}`}>
          <h3 className="mt-2 text-sm font-semibold leading-relaxed text-primary-dark sm:text-base">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 text-xs text-muted">
          {product.packSize}
        </p>

        <div className="mt-auto pt-5">
          <div className="mb-4 flex min-h-7 flex-wrap items-center gap-2">
            {product.prescriptionRequired ? (
              <span className="text-xs text-muted">
                Not available for purchase
              </span>
            ) : (
              <>
                <span className="text-lg font-semibold text-primary-dark">
                  {formatCurrency(product.price)}
                </span>

                {product.mrp > product.price && (
                  <span className="text-xs text-muted line-through">
                    {formatCurrency(product.mrp)}
                  </span>
                )}
              </>
            )}
          </div>

          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}