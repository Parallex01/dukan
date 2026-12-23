"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistStore {
  productIds: string[];

  toggleProduct: (id: string) => void;

  removeProduct: (id: string) => void;

  clearWishlist: () => void;
}

export const useWishlistStore =
  create<WishlistStore>()(
    persist(
      (set) => ({
        productIds: [],

        toggleProduct: (id) =>
          set((state) => ({
            productIds:
              state.productIds.includes(id)
                ? state.productIds.filter(
                    (productId) =>
                      productId !== id
                  )
                : [
                    ...state.productIds,
                    id,
                  ],
          })),

        removeProduct: (id) =>
          set((state) => ({
            productIds:
              state.productIds.filter(
                (productId) =>
                  productId !== id
              ),
          })),

        clearWishlist: () =>
          set({ productIds: [] }),
      }),

      {
        name: "fieldwork-wishlist-v1",
      }
    )
  );