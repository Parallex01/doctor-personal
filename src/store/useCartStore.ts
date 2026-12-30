"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { medicines } from "@/data/medicines";
import type { CartEntry } from "@/types/medicine";

interface CartStore {
  items: CartEntry[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (
    productId: string,
    quantity: number
  ) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],

      addItem: (productId) => {
        const product = medicines.find(
          (item) => item.id === productId
        );

        if (
          !product ||
          !product.inStock ||
          product.prescriptionRequired
        ) {
          return;
        }

        set((state) => {
          const existing = state.items.find(
            (item) => item.productId === productId
          );

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === productId
                  ? {
                      ...item,
                      quantity: Math.min(
                        item.quantity + 1,
                        10
                      ),
                    }
                  : item
              ),
            };
          }

          return {
            items: [
              ...state.items,
              { productId, quantity: 1 },
            ],
          };
        });
      },

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item.productId !== productId
          ),
        })),

      updateQuantity: (productId, quantity) => {
        if (!Number.isFinite(quantity)) return;

        const nextQuantity = Math.min(
          10,
          Math.max(0, Math.floor(quantity))
        );

        set((state) => ({
          items:
            nextQuantity === 0
              ? state.items.filter(
                  (item) => item.productId !== productId
                )
              : state.items.map((item) =>
                  item.productId === productId
                    ? { ...item, quantity: nextQuantity }
                    : item
                ),
        }));
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "clinic-demo-cart",
      version: 1,
    }
  )
);