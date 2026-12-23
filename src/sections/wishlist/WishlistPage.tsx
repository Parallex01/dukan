
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Link from "next/link";

import {
  Heart,
  ShoppingBag,
  Check,
  Trash2,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import ProductCard from
  "@/components/product/ProductCard";

import {
  useWishlistStore,
} from "@/stores/wishlist.store";

import {
  useCartStore,
} from "@/stores/cart.store";

import {
  products,
  featuredProducts,
} from "@/data/products";

import type { Product } from "@/types/product";

import { useMounted } from "@/hooks/useMounted";

interface SavedProductProps {
  product: Product;
}

function SavedProduct({
  product,
}: SavedProductProps) {
  const addItem = useCartStore(
    (state) => state.addItem
  );

  const removeProduct = useWishlistStore(
    (state) => state.removeProduct
  );

  const [added, setAdded] =
    useState(false);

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

  function handleAddToBag() {
    if (!product.inStock) return;

    addItem(
      product,
      product.variants[0],
      1
    );

    setAdded(true);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setAdded(false);
    }, 2500);
  }

  return (
    <div className="flex min-w-0 flex-col">
      <ProductCard product={product} />

      <div
        className="
          mt-auto flex flex-col
          gap-3 pt-5
        "
      >
        {!product.inStock ? (
          <Button
            disabled
            fullWidth
            variant="outline"
          >
            Currently unavailable
          </Button>
        ) : product.variants.length > 1 ? (
          <Button
            href={`/products/${product.slug}/`}
            fullWidth
          >
            Choose options
          </Button>
        ) : (
          <Button
            fullWidth
            disabled={added}
            onClick={handleAddToBag}
            className="
              disabled:opacity-100
              disabled:bg-field-green-light
            "
          >
            {added ? (
              <>
                <Check
                  size={17}
                  strokeWidth={1.7}
                />

                Added to bag
              </>
            ) : (
              <>
                <ShoppingBag
                  size={17}
                  strokeWidth={1.5}
                />

                Add to bag
              </>
            )}
          </Button>
        )}

        <span
          className="sr-only"
          aria-live="polite"
        >
          {added
            ? `${product.name} added to shopping bag`
            : ""}
        </span>

        <button
          type="button"
          onClick={() =>
            removeProduct(product.id)
          }
          aria-label={`Remove ${product.name} from wishlist`}
          className="
            flex min-h-10
            items-center justify-center
            gap-2 font-interface
            text-sm text-field-muted
            transition-colors
            hover:text-field-burgundy
          "
        >
          <Trash2
            size={15}
            strokeWidth={1.5}
          />

          Remove
        </button>
      </div>
    </div>
  );
}

export default function WishlistPage() {
  const mounted = useMounted();

  const productIds = useWishlistStore(
    (state) => state.productIds
  );

  const clearWishlist = useWishlistStore(
    (state) => state.clearWishlist
  );

  const [confirmClear, setConfirmClear] =
    useState(false);

  const savedProducts = productIds
    .map((id) =>
      products.find(
        (product) => product.id === id
      )
    )
    .filter(
      (product): product is Product =>
        product !== undefined
    );

  const recommendedProducts =
    featuredProducts
      .filter(
        (product) =>
          !productIds.includes(product.id)
      )
      .slice(0, 4);

  const count = savedProducts.length;

  return (
    <main
      id="main-content"
      className="min-w-0 bg-white"
    >
      {/* Wishlist heading */}

      <section
        className="
          bg-field-burgundy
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
              Wishlist
            </span>
          </nav>

          <div
            className="
              flex items-end
              justify-between gap-8
              py-10 md:py-14
              xl:py-16
            "
          >
            <div className="min-w-0">
              <h1
                className="
                  max-w-[1050px]
                  font-display
                  text-[clamp(3.25rem,6.5vw,7rem)]
                  leading-[1.05]
                  tracking-[-0.04em]
                "
              >
                Saved for your
                <span className="block">
                  next pursuit.
                </span>
              </h1>

              <p
                className="
                  mt-5 max-w-[600px]
                  text-sm leading-relaxed
                  text-white/70
                  md:text-base
                "
              >
                Keep your favourite equipment
                together and return to your
                selection whenever you like.
              </p>
            </div>

            <Heart
              size={72}
              strokeWidth={0.8}
              className="
                hidden shrink-0
                text-field-brass
                md:block
              "
            />
          </div>
        </Container>
      </section>

      {/* Saved equipment */}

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
              Loading saved equipment...
            </div>
          ) : count === 0 ? (
            /* Empty wishlist */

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
                <Heart
                  size={46}
                  strokeWidth={1}
                  className="
                    text-field-burgundy
                  "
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
                Nothing saved yet.
              </h2>

              <p
                className="
                  mt-5 max-w-[460px]
                  text-sm leading-[1.9]
                  text-field-muted
                  md:text-base
                "
              >
                Explore the FIELDWORK catalogue
                and select the heart icon on
                equipment you would like to
                revisit.
              </p>

              <div
                className="
                  mt-8 flex flex-wrap
                  justify-center gap-3
                "
              >
                <Button href="/shop/" size="lg">
                  Discover equipment
                </Button>

                <Button
                  href="/collections/"
                  variant="outline"
                  size="lg"
                >
                  Explore collections
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div
                className="
                  flex flex-wrap
                  items-center
                  justify-between gap-4
                  border-b
                  border-field-border pb-5
                "
              >
                <div>
                  <h2
                    className="
                      font-interface
                      text-lg font-medium
                      text-field-green
                    "
                  >
                    Saved equipment
                  </h2>

                  <p
                    aria-live="polite"
                    className="
                      mt-1 font-interface
                      text-sm text-field-muted
                    "
                  >
                    {count}{" "}
                    {count === 1
                      ? "saved product"
                      : "saved products"}
                  </p>
                </div>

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
                  Clear wishlist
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
                    Remove all products
                    from your wishlist?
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
                        clearWishlist();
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

              <div
                className="
                  mt-8 grid grid-cols-2
                  gap-x-4 gap-y-10
                  md:grid-cols-3
                  md:gap-x-6
                  xl:grid-cols-4
                  xl:gap-x-8
                "
              >
                {savedProducts.map((product) => (
                  <SavedProduct
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>

              <div
                className="
                  mt-10 flex flex-wrap
                  items-center
                  justify-between gap-4
                  border-t
                  border-field-border pt-7
                "
              >
                <p
                  className="
                    text-xs leading-relaxed
                    text-field-muted
                    sm:text-sm
                  "
                >
                  Your wishlist is saved
                  on this device.
                </p>

                <Button
                  href="/cart/"
                  variant="outline"
                >
                  View shopping bag
                </Button>
              </div>
            </>
          )}
        </Container>
      </section>

      {/* Recommended products */}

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
                  More to discover.
                </h2>

                <Button
                  href="/shop/"
                  variant="outline"
                >
                  View catalogue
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
