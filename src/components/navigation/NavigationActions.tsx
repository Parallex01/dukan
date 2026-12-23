
"use client";

import Link from "next/link";

import {
  Heart,
  ShoppingBag,
} from "lucide-react";

import {
  useCartStore,
  getCartQuantity,
} from "@/stores/cart.store";

import {
  useWishlistStore,
} from "@/stores/wishlist.store";

import { useMounted } from "@/hooks/useMounted";

const actionStyles = `
  relative
  inline-flex
  size-10
  shrink-0
  items-center
  justify-center
  text-field-green
  transition-colors
  duration-300
  hover:text-field-burgundy
  lg:size-11
`;

function ItemCounter({
  count,
}: {
  count: number;
}) {
  if (count <= 0) return null;

  return (
    <span
      aria-hidden="true"
      className="
        pointer-events-none
        absolute right-0 top-0
        flex h-[18px]
        min-w-[18px]
        items-center justify-center
        rounded-full
        border border-white
        bg-field-burgundy
        px-1 font-interface
        text-[10px]
        font-medium leading-none
        tabular-nums text-white
      "
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}

export default function NavigationActions() {
  const mounted = useMounted();

  const cartQuantity = useCartStore(
    (state) => getCartQuantity(state.items)
  );

  const wishlistQuantity = useWishlistStore(
    (state) => state.productIds.length
  );

  const cartCount =
    mounted ? cartQuantity : 0;

  const wishlistCount =
    mounted ? wishlistQuantity : 0;

  return (
    <div
      className="
        flex
        items-center
        gap-1
        md:gap-3
        xl:gap-5
      "
    >
      <Link
        href="/wishlist/"
        aria-label={`Saved equipment, ${wishlistCount} products`}
        title="Saved equipment"
        className={`
          ${actionStyles}
          hidden
          md:inline-flex
        `}
      >
        <Heart
          size={23}
          strokeWidth={1.45}
        />

        <ItemCounter count={wishlistCount} />
      </Link>

      <Link
        href="/cart/"
        aria-label={`Shopping bag, ${cartCount} items`}
        title="Shopping bag"
        className={actionStyles}
      >
        <ShoppingBag
          size={24}
          strokeWidth={1.45}
        />

        <ItemCounter count={cartCount} />
      </Link>
    </div>
  );
}
