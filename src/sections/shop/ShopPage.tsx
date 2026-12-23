"use client";

import { Suspense } from "react";

import { useSearchParams } from "next/navigation";

import ShopHero from "./ShopHero";
import ShopCatalogue from "./ShopCatalogue";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import { products } from "@/data/products";
import { categories } from "@/data/categories";

function CatalogueWithSearchParams() {
  const searchParams = useSearchParams();

  const requestedCategory =
    searchParams.get("category") ?? "all";

  const category =
    requestedCategory === "all" ||
    categories.some(
      (item) =>
        item.slug === requestedCategory
    )
      ? requestedCategory
      : "all";

  const search =
    searchParams.get("search") ?? "";

  return (
    <ShopCatalogue
      key={searchParams.toString()}
      initialFilters={{
        category,
        search,
      }}
    />
  );
}

function CatalogueFallback() {
  return (
    <section className="bg-white py-12">
      <Container>
        <div
          className="
            mb-8
            border-b
            border-field-border
            pb-6
            font-interface
            text-field-muted
          "
        >
          Explore our equipment
        </div>

        <div
          className="
            grid
            grid-cols-2
            gap-5
            lg:grid-cols-3
          "
        >
          {Array.from(
            { length: 6 },
            (_, index) => (
              <div key={index}>
                <div
                  className="
                    aspect-[4/5]
                    bg-field-silver
                  "
                />

                <div
                  className="
                    mt-5
                    h-4
                    w-2/3
                    bg-field-silver
                  "
                />

                <div
                  className="
                    mt-3
                    h-3
                    w-1/2
                    bg-field-silver
                  "
                />
              </div>
            )
          )}
        </div>
      </Container>
    </section>
  );
}

export default function ShopPage() {
  return (
    <main
      id="main-content"
      className="
        min-w-0
        bg-white
      "
    >
      <ShopHero
        productCount={products.length}
        categoryCount={categories.length}
      />

      <Suspense fallback={<CatalogueFallback />}>
        <CatalogueWithSearchParams />
      </Suspense>

      {/* Craftsmanship connection */}

      <section
        className="
          bg-field-green
          py-14
          text-white
          md:py-20
        "
      >
        <Container>
          <div
            className="
              grid
              items-center
              gap-8
              lg:grid-cols-[1fr_auto]
              lg:gap-20
            "
          >
            <div>
              <h2
                className="
                  max-w-[850px]
                  font-display
                  text-[clamp(2.5rem,4.5vw,4.75rem)]
                  leading-[1.1]
                  tracking-[-0.025em]
                "
              >
                Discover what goes into the game.
              </h2>

              <p
                className="
                  mt-5
                  max-w-[580px]
                  text-sm
                  leading-[1.9]
                  text-white/70
                  md:text-base
                "
              >
                Explore the materials, construction
                and geometry behind sporting equipment
                in our interactive craftsmanship
                studios.
              </p>
            </div>

            <div>
              <Button
                href="/engineering/"
                variant="light-outline"
                size="lg"
              >
                Explore craftsmanship
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}