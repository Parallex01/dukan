"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Link from "next/link";
import { Check } from "lucide-react";

import Button from "@/components/ui/Button";

import { useCartStore } from "@/stores/cart.store";

import type {
  Product,
  ProductVariant,
} from "@/types/product";

interface AddToCartButtonProps {
  product: Product;
  variant?: ProductVariant;
  quantity: number;
}

export default function AddToCartButton({
  product,
  variant,
  quantity,
}: AddToCartButtonProps) {
  const addItem = useCartStore(
    (state) => state.addItem
  );

  const [added, setAdded] = useState(false);

  const timeoutRef =
    useRef<ReturnType<typeof setTimeout> | null>(
      null
    );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  function handleAdd() {
    if (!product.inStock) return;

    addItem(product, variant, quantity);

    setAdded(true);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setAdded(false);
    }, 3000);
  }

  return (
    <div className="min-w-0 flex-1">
      <Button
        type="button"
        size="lg"
        fullWidth
        disabled={!product.inStock}
        onClick={handleAdd}
        className="
          min-h-[58px]
          text-base
        "
      >
        {added && (
          <Check
            size={19}
            strokeWidth={1.7}
          />
        )}

        {!product.inStock
          ? "Unavailable"
          : added
            ? "Added to bag"
            : "Add to bag"}
      </Button>

      <div
        aria-live="polite"
        className="sr-only"
      >
        {added
          ? `${product.name} added to your bag`
          : ""}
      </div>

      {added && (
        <Link
          href="/cart/"
          className="
            mt-3 inline-block
            font-interface
            text-sm
            text-field-green
            underline
            underline-offset-4
          "
        >
          View your bag
        </Link>
      )}
    </div>
  );
}