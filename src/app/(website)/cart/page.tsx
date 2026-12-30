"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
} from "lucide-react";

import Container from "@/components/ui/Container";

import { medicines } from "@/data/medicines";
import { useCartStore } from "@/store/useCartStore";
import { useMounted } from "@/hooks/useMounted";
import { formatCurrency } from "@/lib/currency";

export default function CartPage() {
  const mounted = useMounted();

  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
  } = useCartStore();

  const products = (mounted ? items : []).flatMap(
    (entry) => {
      const product = medicines.find(
        (item) => item.id === entry.productId
      );

      return product &&
        product.inStock &&
        !product.prescriptionRequired
        ? [{ ...entry, product }]
        : [];
    }
  );

  const subtotal = products.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  const totalQuantity = products.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <section className="min-h-[65vh] py-12 lg:py-20">
      <Container>
        <h1 className="font-heading text-4xl tracking-tight text-primary-dark sm:text-5xl">
          Your shopping cart
        </h1>

        {!mounted ? (
          <p className="mt-8 text-sm text-muted">
            Loading your cart...
          </p>
        ) : products.length === 0 ? (
          <div className="py-24 text-center">
            <ShoppingBag
              size={60}
              strokeWidth={1}
              className="mx-auto text-sage"
            />

            <h2 className="mt-6 font-heading text-2xl text-primary-dark">
              Your cart is empty
            </h2>

            <Link
              href="/pharmacy"
              className="mt-7 inline-flex rounded-lg bg-primary px-7 py-4 text-sm font-semibold text-white"
            >
              Explore Pharmacy
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_360px]">
            <div>
              <div className="flex items-center justify-between border-b border-line pb-5">
                <p className="text-sm text-muted">
                  {totalQuantity} items
                </p>

                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs text-muted underline"
                >
                  Clear cart
                </button>
              </div>

              <div className="divide-y divide-line">
                {products.map(({ product, quantity }) => (
                  <article
                    key={product.id}
                    className="flex flex-wrap items-center gap-5 py-6"
                  >
                    <Link
                      href={`/pharmacy/${product.slug}`}
                      className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface sm:h-32 sm:w-32"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="128px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="min-w-[130px] flex-1">
                      <h2 className="text-sm font-semibold text-primary-dark sm:text-base">
                        {product.name}
                      </h2>

                      <p className="mt-2 text-xs text-muted">
                        {product.packSize}
                      </p>

                      <p className="mt-3 text-sm font-semibold text-primary">
                        {formatCurrency(product.price)}
                      </p>

                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        className="mt-3 flex items-center gap-2 text-xs text-muted"
                      >
                        <Trash2 size={13} />

                        Remove
                      </button>
                    </div>

                    <div className="flex items-center gap-3 rounded-lg border border-line">
                      <button
                        type="button"
                        aria-label={`Decrease ${product.name} quantity`}
                        onClick={() =>
                          updateQuantity(
                            product.id,
                            quantity - 1
                          )
                        }
                        className="p-3 text-primary"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="text-sm">
                        {quantity}
                      </span>

                      <button
                        type="button"
                        disabled={quantity >= 10}
                        aria-label={`Increase ${product.name} quantity`}
                        onClick={() =>
                          updateQuantity(
                            product.id,
                            quantity + 1
                          )
                        }
                        className="p-3 text-primary disabled:opacity-40"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <p className="min-w-20 text-right text-sm font-semibold text-primary-dark">
                      {formatCurrency(
                        product.price * quantity
                      )}
                    </p>
                  </article>
                ))}
              </div>

              <Link
                href="/pharmacy"
                className="mt-6 inline-block text-sm font-medium text-primary underline"
              >
                Continue Shopping
              </Link>
            </div>

            <aside className="rounded-2xl bg-surface p-7 lg:sticky lg:top-28">
              <h2 className="font-heading text-2xl text-primary-dark">
                Order summary
              </h2>

              <div className="mt-7 space-y-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">
                    Subtotal
                  </span>

                  <span>
                    {formatCurrency(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted">
                    Delivery
                  </span>

                  <span>Not applicable</span>
                </div>
              </div>

              <div className="mt-6 flex justify-between border-t border-line pt-6 text-lg font-semibold text-primary-dark">
                <span>Total</span>

                <span>
                  {formatCurrency(subtotal)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="mt-7 flex h-14 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-white"
              >
                Preview Checkout
              </Link>

              <p className="mt-5 text-xs leading-relaxed text-muted">
                This is a demonstration cart.
                No payments will be collected.
              </p>
            </aside>
          </div>
        )}
      </Container>
    </section>
  );
}