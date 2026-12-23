
"use client";

import Link from "next/link";

import {
  Minus,
  Plus,
  Trash2,
  Heart,
} from "lucide-react";

import CampaignImage from
  "@/components/shared/CampaignImage";

import {
  useCartStore,
  type CartItem as CartItemData,
} from "@/stores/cart.store";

import {
  useWishlistStore,
} from "@/stores/wishlist.store";

import { formatPrice } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface CartItemProps {
  item: CartItemData;
}

export default function CartItem({
  item,
}: CartItemProps) {
  const removeItem = useCartStore(
    (state) => state.removeItem
  );

  const updateQuantity = useCartStore(
    (state) => state.updateQuantity
  );

  const saved = useWishlistStore(
    (state) =>
      state.productIds.includes(item.productId)
  );

  const toggleProduct = useWishlistStore(
    (state) => state.toggleProduct
  );

  const productHref =
    `/products/${item.slug}/`;

  const quantityButtonClass = `
    flex h-10 w-10
    shrink-0 items-center
    justify-center
    text-field-green
    transition-colors
    hover:bg-field-silver
    disabled:cursor-not-allowed
    disabled:opacity-30
  `;

  function moveToWishlist() {
    if (!saved) {
      toggleProduct(item.productId);
    }

    removeItem(item.id);
  }

  return (
    <article
      className="
        grid
        grid-cols-[105px_minmax(0,1fr)]
        items-start gap-4
        border-b border-field-border
        py-7
        sm:grid-cols-[150px_minmax(0,1fr)]
        sm:gap-6 sm:py-8
        xl:grid-cols-[175px_minmax(0,1fr)]
        xl:gap-8
      "
    >
      {/* Product photograph */}

      <Link
        href={productHref}
        aria-label={`View ${item.name}`}
        className="
          group relative block
          aspect-[4/5]
          overflow-hidden
          bg-field-silver
        "
      >
        <CampaignImage
          src={item.imageReady ? item.image : ""}
          alt={item.name}
          fit="contain"
          background="#F2F3F2"
          placeholderLabel={item.name}
          sizes="(max-width: 640px) 105px, 175px"
          className="h-full w-full"
          imageClassName="
            p-3 sm:p-5
            transition-transform
            duration-500
            group-hover:scale-105
          "
        />
      </Link>

      {/* Product information */}

      <div className="min-w-0">
        <div
          className="
            flex items-start
            justify-between gap-3
          "
        >
          <div className="min-w-0">
            <Link
              href={`/categories/${item.category}/`}
              className="
                font-interface text-xs
                capitalize text-field-muted
                hover:text-field-green
                sm:text-sm
              "
            >
              {item.category.replace(/-/g, " ")}
            </Link>

            <h2
              className="
                mt-1 font-display
                text-xl leading-tight
                text-field-green
                sm:text-2xl xl:text-3xl
              "
            >
              <Link
                href={productHref}
                className="
                  transition-colors
                  hover:text-field-burgundy
                "
              >
                {item.name}
              </Link>
            </h2>

            <p
              className="
                mt-2 font-interface
                text-xs text-field-muted
                sm:text-sm
              "
            >
              {item.variantName}
            </p>
          </div>

          <button
            type="button"
            aria-label={`Remove ${item.name}`}
            title="Remove product"
            onClick={() => removeItem(item.id)}
            className="
              flex size-9 shrink-0
              items-center justify-center
              text-field-muted
              transition-colors
              hover:bg-field-silver
              hover:text-field-burgundy
            "
          >
            <Trash2 size={18} strokeWidth={1.5} />
          </button>
        </div>

        <p
          className="
            mt-3 font-interface
            text-sm text-field-muted
          "
        >
          {formatPrice(item.price)} per item
        </p>

        {/* Quantity and total */}

        <div
          className="
            mt-5 flex flex-wrap
            items-center
            justify-between gap-4
          "
        >
          <div
            className="
              inline-flex items-center
              border border-field-border
            "
            aria-label={`Quantity for ${item.name}`}
          >
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={item.quantity <= 1}
              onClick={() =>
                updateQuantity(
                  item.id,
                  item.quantity - 1
                )
              }
              className={quantityButtonClass}
            >
              <Minus size={15} />
            </button>

            <span
              aria-live="polite"
              className="
                min-w-9 text-center
                font-interface text-sm
                tabular-nums
              "
            >
              {item.quantity}
            </span>

            <button
              type="button"
              aria-label="Increase quantity"
              disabled={item.quantity >= 99}
              onClick={() =>
                updateQuantity(
                  item.id,
                  item.quantity + 1
                )
              }
              className={quantityButtonClass}
            >
              <Plus size={15} />
            </button>
          </div>

          <p
            aria-live="polite"
            className="
              font-interface text-lg
              font-medium tabular-nums
              text-field-green
              sm:text-xl
            "
          >
            {formatPrice(
              item.price * item.quantity
            )}
          </p>
        </div>

        {/* Save for later */}

        <button
          type="button"
          onClick={moveToWishlist}
          className="
            mt-5 inline-flex
            items-center gap-2
            font-interface text-xs
            text-field-muted
            transition-colors
            hover:text-field-burgundy
            sm:text-sm
          "
        >
          <Heart
            size={16}
            strokeWidth={1.5}
            className={cn(
              saved &&
                "fill-field-burgundy text-field-burgundy"
            )}
          />

          Save for later
        </button>
      </div>
    </article>
  );
}
