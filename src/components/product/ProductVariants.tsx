"use client";

import type {
  ProductVariant,
} from "@/types/product";

import { cn } from "@/lib/utils";

interface ProductVariantsProps {
  variants: ProductVariant[];

  selectedId?: string;

  onChange: (
    variant: ProductVariant
  ) => void;
}

export default function ProductVariants({
  variants,
  selectedId,
  onChange,
}: ProductVariantsProps) {
  if (!variants.length) return null;

  return (
    <fieldset className="min-w-0">
      <legend
        className="
          mb-4 font-interface
          text-base font-medium
          text-field-green
        "
      >
        Select variant
      </legend>

      <div className="flex flex-wrap gap-3">
        {variants.map((variant) => {
          const active =
            selectedId === variant.id;

          return (
            <button
              key={variant.id}
              type="button"
              aria-pressed={active}
              onClick={() =>
                onChange(variant)
              }
              className={cn(
                "min-h-[48px] border px-5 py-3 font-interface text-sm transition-colors",
                active
                  ? "border-field-green bg-field-green text-white"
                  : "border-field-border bg-white text-field-green hover:border-field-green"
              )}
            >
              {variant.name}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}