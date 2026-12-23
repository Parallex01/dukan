"use client";

import {
  useEffect,
  useState,
} from "react";

import { Heart } from "lucide-react";

import {
  useWishlistStore,
} from "@/stores/wishlist.store";

import { cn } from "@/lib/utils";

interface WishlistButtonProps {
  productId: string;

  className?: string;
}

export default function WishlistButton({
  productId,
  className,
}: WishlistButtonProps) {
  const [mounted, setMounted] =
    useState(false);

  const saved = useWishlistStore(
    (state) =>
      state.productIds.includes(productId)
  );

  const toggleProduct = useWishlistStore(
    (state) => state.toggleProduct
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  const active = mounted && saved;

  return (
    <button
      type="button"
      aria-label={
        active
          ? "Remove from wishlist"
          : "Add to wishlist"
      }
      aria-pressed={active}
      title={
        active
          ? "Remove from wishlist"
          : "Save to wishlist"
      }
      onClick={() =>
        toggleProduct(productId)
      }
      className={cn(
        "flex h-[58px] w-[58px] shrink-0 items-center justify-center border transition-colors",
        active
          ? "border-field-burgundy bg-field-burgundy text-white"
          : "border-field-green bg-white text-field-green hover:bg-field-green hover:text-white",
        className
      )}
    >
      <Heart
        size={23}
        strokeWidth={1.5}
        fill={
          active
            ? "currentColor"
            : "none"
        }
      />
    </button>
  );
}