
"use client";

import { useState } from "react";

import Link from "next/link";

import {
  ShoppingBag,
  Heart,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import CartItem from
  "@/components/cart/CartItem";

import CartSummary from
  "@/components/cart/CartSummary";

import ProductCard from
  "@/components/product/ProductCard";

import {
  useCartStore,
  getCartQuantity,
} from "@/stores/cart.store";

import {
  featuredProducts,
} from "@/data/products";

import { useMounted } from "@/hooks/useMounted";

export default function CartPage() {
  const mounted = useMounted();

  const items = useCartStore(
    (state) => state.items
  );

  const clearCart = useCartStore(
    (state) => state.clearCart
  );

  const [confirmClear, setConfirmClear] =
    useState(false);

  const quantity = getCartQuantity(items);

  const cartProductIds = new Set(
    items.map((item) => item.productId)
  );

  const recommendedProducts =
    featuredProducts
      .filter(
        (product) =>
          !cartProductIds.has(product.id)
      )
      .slice(0, 4);

  return (
    <main
      id="main-content"
      className="min-w-0 bg-white"
    >
      {/* Shopping bag heading */}

      <section
        className="
          bg-field-green
          text-white
        "
      >
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="
              flex items-center gap-3
              border-b border-white/15
              py-5 font-interface
              text-sm text-white/60
            "
          >
            <Link
              href="/"
              className="hover:text-white"
            >
              Home
            </Link>

            <span aria-hidden="true">/</span>

            <span
              aria-current="page"
              className="text-white"
            >
              Shopping bag
            </span>
          </nav>

          <div
            className="
              flex flex-wrap
              items-end justify-between
              gap-6 py-10
              md:py-14 xl:py-16
            "
          >
            <div>
              <h1
                className="
                  font-display
                  text-[clamp(3.5rem,6.5vw,7rem)]
                  leading-[1.05]
                  tracking-[-0.04em]
                "
              >
                Your shopping bag.
              </h1>

              <p
                aria-live="polite"
                className="
                  mt-4 font-interface
                  text-base text-white/65
                  md:text-lg
                "
              >
                {mounted
                  ? `${quantity} ${
                      quantity === 1
                        ? "item"
                        : "items"
                    } in your bag`
                  : "Loading your selection"}
              </p>
            </div>

            <ShoppingBag
              size={64}
              strokeWidth={0.8}
              className="
                hidden text-field-brass
                sm:block
              "
            />
          </div>
        </Container>
      </section>

      {/* Shopping bag content */}

      <section className="py-10 md:py-16">
        <Container>
          {!mounted ? (
            <div
              role="status"
              className="
                flex min-h-[340px]
                items-center justify-center
                font-interface
                text-field-muted
              "
            >
              Loading shopping bag...
            </div>
          ) : items.length === 0 ? (
            /* Empty state */

            <div
              className="
                mx-auto flex
                min-h-[400px]
                max-w-[640px]
                flex-col items-center
                justify-center
                py-12 text-center
              "
            >
              <div
                className="
                  mb-8 flex size-24
                  items-center justify-center
                  border border-field-border
                  bg-field-surface
                "
              >
                <ShoppingBag
                  size={45}
                  strokeWidth={1}
                  className="text-field-green"
                />
              </div>

              <h2
                className="
                  font-display
                  text-[clamp(2.5rem,4vw,4.5rem)]
                  leading-tight
                  text-field-green
                "
              >
                Your bag is empty.
              </h2>

              <p
                className="
                  mt-5 max-w-[440px]
                  text-sm leading-[1.9]
                  text-field-muted
                  md:text-base
                "
              >
                Discover equipment for your
                favourite sporting disciplines
                and add your selection to the bag.
              </p>

              <div
                className="
                  mt-8 flex flex-wrap
                  justify-center gap-3
                "
              >
                <Button href="/shop/" size="lg">
                  Explore equipment
                </Button>

                <Button
                  href="/wishlist/"
                  variant="outline"
                  size="lg"
                >
                  View wishlist
                </Button>
              </div>
            </div>
          ) : (
            /* Populated shopping bag */

            <div
              className="
                grid items-start gap-10
                lg:grid-cols-[minmax(0,1.65fr)_minmax(300px,1fr)]
                lg:gap-12 xl:gap-20
              "
            >
              <div className="min-w-0">
                <div
                  className="
                    flex items-center
                    justify-between gap-4
                    border-b
                    border-field-border pb-5
                  "
                >
                  <h2
                    className="
                      font-interface
                      text-lg font-medium
                      text-field-green
                    "
                  >
                    Selected equipment
                  </h2>

                  <button
                    type="button"
                    onClick={() =>
                      setConfirmClear(true)
                    }
                    className="
                      font-interface text-sm
                      text-field-muted
                      underline
                      underline-offset-4
                      hover:text-field-burgundy
                    "
                  >
                    Clear bag
                  </button>
                </div>

                {confirmClear && (
                  <div
                    className="
                      mt-5 border
                      border-field-border
                      bg-field-surface p-5
                    "
                  >
                    <p
                      className="
                        font-interface
                        text-field-green
                      "
                    >
                      Remove all equipment
                      from your shopping bag?
                    </p>

                    <div
                      className="
                        mt-4 flex
                        flex-wrap gap-3
                      "
                    >
                      <Button
                        size="sm"
                        variant="burgundy"
                        onClick={() => {
                          clearCart();
                          setConfirmClear(false);
                        }}
                      >
                        Remove all
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setConfirmClear(false)
                        }
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}

                <div>
                  {items.map((item) => (
                    <CartItem
                      key={item.id}
                      item={item}
                    />
                  ))}
                </div>

                <div
                  className="
                    mt-7 flex flex-wrap
                    items-center
                    justify-between gap-4
                  "
                >
                  <Link
                    href="/shop/"
                    className="
                      font-interface text-sm
                      text-field-green
                      underline
                      underline-offset-4
                    "
                  >
                    Continue shopping
                  </Link>

                  <Link
                    href="/wishlist/"
                    className="
                      inline-flex items-center
                      gap-2 font-interface
                      text-sm text-field-muted
                      hover:text-field-burgundy
                    "
                  >
                    <Heart
                      size={17}
                      strokeWidth={1.5}
                    />

                    Saved equipment
                  </Link>
                </div>
              </div>

              <div
                className="
                  min-w-0
                  lg:sticky lg:top-[155px]
                "
              >
                <CartSummary />
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Recommended equipment */}

      {mounted &&
        recommendedProducts.length > 0 && (
          <section
            className="
              border-t border-field-border
              py-14 md:py-20
            "
          >
            <Container>
              <div
                className="
                  mb-9 flex flex-wrap
                  items-end
                  justify-between gap-5
                "
              >
                <h2
                  className="
                    font-display
                    text-[clamp(2.5rem,4.5vw,4.75rem)]
                    leading-tight
                    text-field-green
                  "
                >
                  Complete your equipment.
                </h2>

                <Button
                  href="/shop/"
                  variant="outline"
                >
                  Explore all equipment
                </Button>
              </div>

              <div
                className="
                  grid grid-cols-2
                  gap-x-4 gap-y-8
                  md:gap-6
                  lg:grid-cols-4
                "
              >
                {recommendedProducts.map(
                  (product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  )
                )}
              </div>
            </Container>
          </section>
        )}
    </main>
  );
}
