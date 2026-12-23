"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import type {
  Product,
  ProductVariant,
} from "@/types/product";

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  category: string;
  image: string;
  imageReady: boolean;
  variantId: string;
  variantName: string;
  price: number;
  quantity: number;
}

interface CartStore {
  items: CartItem[];

  addItem: (
    product: Product,
    variant: ProductVariant | undefined,
    quantity: number
  ) => void;

  removeItem: (id: string) => void;

  updateQuantity: (
    id: string,
    quantity: number
  ) => void;

  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],

      addItem: (product, variant, quantity) => {
        if (!product.inStock) return;

        const safeQuantity = Math.min(
          99,
          Math.max(
            1,
            Math.floor(quantity) || 1
          )
        );

        const variantId =
          variant?.id ?? "default";

        const itemId =
          `${product.id}-${variantId}`;

        set((state) => {
          const existing = state.items.find(
            (item) => item.id === itemId
          );

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.id === itemId
                  ? {
                      ...item,
                      quantity: Math.min(
                        99,
                        item.quantity + safeQuantity
                      ),
                    }
                  : item
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                id: itemId,
                productId: product.id,
                slug: product.slug,
                name: product.name,
                category: product.category,
                image: product.images[0] ?? "",
                imageReady: product.imageReady,
                variantId,
                variantName:
                  variant?.name ?? "Standard",
                price:
                  variant?.price ?? product.price,
                quantity: safeQuantity,
              },
            ],
          };
        });
      },

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item.id !== id
          ),
        })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity: Math.min(
                    99,
                    Math.max(
                      1,
                      Math.floor(quantity) || 1
                    )
                  ),
                }
              : item
          ),
        })),

      clearCart: () => set({ items: [] }),
    }),

    {
      name: "fieldwork-cart-v1",
    }
  )
);

export function getCartQuantity(
  items: CartItem[]
) {
  return items.reduce(
    (total, item) => total + item.quantity,
    0
  );
}

export function getCartSubtotal(
  items: CartItem[]
) {
  return items.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );
}