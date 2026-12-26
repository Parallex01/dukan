"use client";

import { useState } from "react";

import {
  Minus,
  Plus,
  SlidersHorizontal,
} from "lucide-react";

import Link from "next/link";

import ProductPrice from
  "@/components/product/ProductPrice";

import ProductVariants from
  "@/components/product/ProductVariants";

import ProductAvailability from
  "@/components/product/ProductAvailability";

import ProductSpecifications from
  "@/components/product/ProductSpecifications";

import AddToCartButton from
  "@/components/product/AddToCartButton";

import WishlistButton from
  "@/components/product/WishlistButton";

import {
  getCategoryBySlug,
} from "@/data/categories";

import {
  getEquipmentDefinition,
} from "@/data/custom-studio/equipment";

import type {
  EquipmentSlug,
} from "@/types/customization";

import type {
  Product,
  ProductVariant,
} from "@/types/product";

interface ProductDetailsProps {
  product: Product;
}

const currency = new Intl.NumberFormat(
  "en-IN",
  {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }
);

const customizableProducts: Partial<
  Record<string, EquipmentSlug>
> = {
  "heritage-english-willow-bat":
    "cricket-bat",

  "heritage-cricket-helmet":
    "cricket-helmet",

  "heritage-tennis-racket":
    "tennis-racket",

  "heritage-expedition-backpack":
    "backpack",
};

export default function ProductDetails({
  product,
}: ProductDetailsProps) {
  const [selectedVariant, setSelectedVariant] =
    useState<ProductVariant | undefined>(
      product.variants[0]
    );

  const [quantity, setQuantity] =
    useState(1);

  const price =
    selectedVariant?.price ?? product.price;

  const originalPrice =
    price === product.price &&
    product.originalPrice &&
    product.originalPrice > price
      ? product.originalPrice
      : undefined;

  const category = getCategoryBySlug(
    product.category
  );

  const customizationSlug =
    customizableProducts[product.slug];

  const customEquipment =
    customizationSlug
      ? getEquipmentDefinition(
          customizationSlug
        )
      : undefined;

  return (
    <div className="min-w-0">
      <Link
        href={`/categories/${product.category}/`}
        className="
          font-interface
          text-sm
          text-field-muted
          hover:text-field-green
          hover:underline
          underline-offset-4
        "
      >
        {category?.name ??
          product.category}
        {" / "}
        {product.subcategory}
      </Link>

      <h1
        className="
          mt-5
          font-display
          text-[clamp(2.75rem,4.8vw,5rem)]
          leading-[1.06]
          tracking-[-0.035em]
          text-field-green
        "
      >
        {product.name}
      </h1>

      <div className="mt-6">
        <ProductPrice
          price={price}
          originalPrice={originalPrice}
          className="text-2xl md:text-3xl"
        />

        <p
          className="
            mt-2
            text-xs
            text-field-muted
          "
        >
          Illustrative catalogue price
        </p>
      </div>

      <p
        className="
          mt-7
          max-w-[550px]
          text-sm
          leading-[1.9]
          text-field-muted
          md:text-base
        "
      >
        {product.description}
      </p>

      {/* Standard product variants */}

      <div
        className="
          mt-7
          border-t
          border-field-border
          pt-7
        "
      >
        <ProductVariants
          variants={product.variants}
          selectedId={selectedVariant?.id}
          onChange={setSelectedVariant}
        />
      </div>

      {/* Quantity */}

      <div className="mt-8">
        <p
          className="
            mb-4
            font-interface
            text-base
            font-medium
            text-field-green
          "
        >
          Quantity
        </p>

        <div
          className="
            flex
            flex-wrap
            items-center
            justify-between
            gap-4
          "
        >
          <div
            className="
              inline-flex
              h-12
              items-center
              border
              border-field-border
            "
          >
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={quantity <= 1}
              onClick={() =>
                setQuantity((value) =>
                  Math.max(1, value - 1)
                )
              }
              className="
                flex
                h-full
                w-12
                items-center
                justify-center
                transition-colors
                hover:bg-field-silver
                disabled:opacity-30
              "
            >
              <Minus size={17} />
            </button>

            <output
              aria-live="polite"
              className="
                flex
                h-full
                w-12
                items-center
                justify-center
                font-interface
                text-base
                tabular-nums
              "
            >
              {quantity}
            </output>

            <button
              type="button"
              aria-label="Increase quantity"
              disabled={quantity >= 99}
              onClick={() =>
                setQuantity((value) =>
                  Math.min(99, value + 1)
                )
              }
              className="
                flex
                h-full
                w-12
                items-center
                justify-center
                transition-colors
                hover:bg-field-silver
                disabled:opacity-30
              "
            >
              <Plus size={17} />
            </button>
          </div>

          <div className="text-right">
            <p
              className="
                text-xs
                text-field-muted
              "
            >
              Subtotal
            </p>

            <p
              className="
                mt-1
                font-interface
                text-xl
                text-field-green
                tabular-nums
              "
            >
              {currency.format(
                price * quantity
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Product availability */}

      <div className="mt-6">
        <ProductAvailability
          inStock={product.inStock}
        />
      </div>

      {/* Shopping actions */}

      <div
        className="
          mt-4
          flex
          items-start
          gap-3
        "
      >
        <AddToCartButton
          product={product}
          variant={selectedVariant}
          quantity={quantity}
        />

        <WishlistButton
          productId={product.id}
        />
      </div>

      <p
        className="
          mt-4
          text-xs
          leading-relaxed
          text-field-muted
        "
      >
        Demonstration storefront.
        No payment or order is processed.
      </p>

      {/* Custom Studio */}

      {customEquipment && (
        <section
          className="
            mt-8
            border-y
            border-field-border
            py-7
          "
        >
          <div
            className="
              flex
              items-center
              gap-3
              text-field-green
            "
          >
            <SlidersHorizontal
              size={20}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span
              className="
                font-interface
                text-sm
                font-medium
              "
            >
              GAMEON Custom Studio
            </span>
          </div>

          <h2
            className="
              mt-4
              font-display
              text-[clamp(1.8rem,3vw,2.5rem)]
              font-normal
              leading-[1.15]
              tracking-[-0.025em]
              text-field-green
            "
          >
            Make it your own.
          </h2>

          <p
            className="
              mt-3
              max-w-[450px]
              text-sm
              leading-[1.85]
              text-field-muted
            "
          >
            Explore custom dimensions,
            materials and finishes through
            our interactive equipment studio.
            Create and save a configuration
            around your preferences.
          </p>

          <Link
            href={`/custom-studio/${customEquipment.slug}/`}
            className="
              mt-6
              flex
              min-h-14
              w-full
              items-center
              justify-center
              border
              border-field-green
              px-5
              py-4
              text-center
              font-interface
              text-base
              font-medium
              text-field-green
              transition-colors
              duration-300
              hover:bg-field-green
              hover:text-white
            "
          >
            Customize this equipment
          </Link>

          <p
            className="
              mt-3
              text-xs
              leading-relaxed
              text-field-muted
            "
          >
            Custom specifications are
            illustrative and separate from
            the standard catalogue purchase.
          </p>
        </section>
      )}

      {/* Product specifications */}

      <div className="mt-10">
        <ProductSpecifications
          product={product}
        />
      </div>
    </div>
  );
}