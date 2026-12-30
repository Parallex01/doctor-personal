import Image from "next/image";
import Link from "next/link";

import {
  ChevronLeft,
  ShieldCheck,
  Info,
} from "lucide-react";

import Container from "@/components/ui/Container";
import AddToCartButton from "./AddToCartButton";
import ProductCard from "./ProductCard";

import type { Medicine } from "@/types/medicine";

import { medicines } from "@/data/medicines";
import { formatCurrency } from "@/lib/currency";

interface ProductDetailsProps {
  product: Medicine;
}

export default function ProductDetails({
  product,
}: ProductDetailsProps) {
  const relatedProducts = medicines
    .filter(
      (item) =>
        item.id !== product.id &&
        item.category === product.category
    )
    .slice(0, 4);

  return (
    <>
      <section className="py-12 lg:py-20">
        <Container>
          <Link
            href="/pharmacy"
            className="mb-8 inline-flex items-center gap-2 text-sm text-primary"
          >
            <ChevronLeft size={17} />

            Back to Pharmacy
          </Link>

          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="relative aspect-square overflow-hidden rounded-[24px] bg-surface">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="lg:py-8">
              <h1 className="font-heading text-4xl leading-tight tracking-[-0.04em] text-primary-dark sm:text-5xl">
                {product.name}
              </h1>

              <p className="mt-4 text-sm text-muted">
                {product.packSize}
              </p>

              {!product.prescriptionRequired && (
                <div className="mt-7 flex items-center gap-4">
                  <span className="text-3xl font-semibold text-primary-dark">
                    {formatCurrency(product.price)}
                  </span>

                  {product.mrp > product.price && (
                    <span className="text-lg text-muted line-through">
                      {formatCurrency(product.mrp)}
                    </span>
                  )}
                </div>
              )}

              <p className="mt-6 border-t border-line pt-6 text-base leading-relaxed text-muted">
                {product.description}
              </p>

              {product.prescriptionRequired && (
                <div className="mt-6 flex items-start gap-4 rounded-xl bg-sage-light p-5">
                  <ShieldCheck
                    size={24}
                    className="shrink-0 text-primary"
                  />

                  <div>
                    <h2 className="text-sm font-semibold text-primary-dark">
                      Prescription required
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      This illustrative product cannot
                      be purchased. Consult a qualified
                      healthcare professional for
                      prescription medicines.
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-8 max-w-sm">
                <AddToCartButton product={product} />
              </div>

              <Link
                href="/cart"
                className="mt-4 inline-block text-sm font-medium text-primary underline underline-offset-4"
              >
                View Shopping Cart
              </Link>

              <div className="mt-8 flex items-start gap-3 border-t border-line pt-6 text-xs leading-relaxed text-muted">
                <Info size={18} className="shrink-0" />

                This product listing is for demonstration
                purposes. No actual purchase or dispensing
                is available.
              </div>
            </div>
          </div>
        </Container>
      </section>

      {relatedProducts.length > 0 && (
        <section className="border-t border-line py-14 lg:py-20">
          <Container>
            <h2 className="font-heading text-3xl text-primary-dark">
              Related essentials
            </h2>

            <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}