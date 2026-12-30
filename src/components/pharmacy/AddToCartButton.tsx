"use client";

import {
  Plus,
  Minus,
  ShoppingBag,
  LockKeyhole,
} from "lucide-react";

import type { Medicine } from "@/types/medicine";

import { useCartStore } from "@/store/useCartStore";
import { useMounted } from "@/hooks/useMounted";

interface AddToCartButtonProps {
  product: Medicine;
}

export default function AddToCartButton({
  product,
}: AddToCartButtonProps) {
  const mounted = useMounted();

  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);

  const updateQuantity = useCartStore(
    (state) => state.updateQuantity
  );

  const quantity = mounted
    ? items.find(
        (item) => item.productId === product.id
      )?.quantity || 0
    : 0;

  if (product.prescriptionRequired) {
    return (
      <button
        disabled
        className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-sage-light text-xs font-medium text-primary"
      >
        <LockKeyhole size={16} />

        Prescription Required
      </button>
    );
  }

  if (!product.inStock) {
    return (
      <button
        disabled
        className="h-12 w-full rounded-lg bg-surface text-sm text-muted"
      >
        Out of Stock
      </button>
    );
  }

  if (quantity > 0) {
    return (
      <div className="flex h-12 w-full items-center justify-between overflow-hidden rounded-lg border border-primary">
        <button
          type="button"
          aria-label={`Decrease ${product.name} quantity`}
          onClick={() =>
            updateQuantity(product.id, quantity - 1)
          }
          className="flex h-full w-12 items-center justify-center text-primary hover:bg-sage-light"
        >
          <Minus size={18} />
        </button>

        <span
          aria-live="polite"
          className="text-sm font-semibold text-primary"
        >
          {quantity}
        </span>

        <button
          type="button"
          disabled={quantity >= 10}
          aria-label={`Increase ${product.name} quantity`}
          onClick={() =>
            updateQuantity(product.id, quantity + 1)
          }
          className="flex h-full w-12 items-center justify-center text-primary hover:bg-sage-light disabled:opacity-40"
        >
          <Plus size={18} />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => addItem(product.id)}
      className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
    >
      <ShoppingBag size={17} />

      Add to Cart
    </button>
  );
}