"use client";

import {
  useMemo,
  useState,
} from "react";

import { ChevronDown } from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import ProductCard from
  "@/components/product/ProductCard";

import type { Product } from "@/types/product";
import type { Category } from "@/data/categories";

import { cn } from "@/lib/utils";

interface CategoryProductsProps {
  category: Category;
  products: Product[];
}

type SortMode =
  | "featured"
  | "price-low"
  | "price-high"
  | "name";

export default function CategoryProducts({
  category,
  products,
}: CategoryProductsProps) {
  const [selectedType, setSelectedType] =
    useState("all");

  const [sort, setSort] =
    useState<SortMode>("featured");

  const equipmentTypes = useMemo(
    () => [
      "all",
      ...Array.from(
        new Set(
          products.map(
            (product) => product.subcategory
          )
        )
      ),
    ],
    [products]
  );

  const visibleProducts = useMemo(() => {
    const result =
      selectedType === "all"
        ? [...products]
        : products.filter(
            (product) =>
              product.subcategory === selectedType
          );

    switch (sort) {
      case "price-low":
        return result.sort(
          (a, b) => a.price - b.price
        );

      case "price-high":
        return result.sort(
          (a, b) => b.price - a.price
        );

      case "name":
        return result.sort(
          (a, b) => a.name.localeCompare(b.name)
        );

      default:
        return result.sort(
          (a, b) =>
            Number(b.featured) -
            Number(a.featured)
        );
    }
  }, [products, selectedType, sort]);

  return (
    <section
      id="category-equipment"
      className="
        scroll-mt-[150px]
        bg-white py-14
        md:py-20 xl:py-24
      "
    >
      <Container>
        <div
          className="
            mb-9 grid items-end gap-5
            lg:grid-cols-[1fr_auto]
          "
        >
          <div>
            <h2
              className="
                font-display
                text-[clamp(2.75rem,5vw,5rem)]
                leading-[1.08]
                tracking-[-0.03em]
                text-field-green
              "
            >
              {category.name} equipment.
            </h2>

            <p
              className="
                mt-4 max-w-[560px]
                text-sm leading-[1.8]
                text-field-muted md:text-base
              "
            >
              Explore our selection of equipment,
              materials and designs for your pursuit.
            </p>
          </div>

          <div>
            <Button
              href={`/shop/?category=${category.slug}`}
              variant="outline"
            >
              Open full catalogue
            </Button>
          </div>
        </div>

        {/* Equipment type navigation */}

        <div
          className="
            overflow-x-auto
            border-b border-field-border
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          <div
            className="
              flex w-max min-w-full
              items-center gap-7
              lg:gap-10
            "
          >
            {equipmentTypes.map((type) => (
              <button
                key={type}
                type="button"
                aria-pressed={selectedType === type}
                onClick={() =>
                  setSelectedType(type)
                }
                className={cn(
                  "relative shrink-0 whitespace-nowrap pb-5 pt-3 font-interface text-base transition-colors",
                  selectedType === type
                    ? "font-medium text-field-green"
                    : "text-field-muted hover:text-field-green"
                )}
              >
                {type === "all"
                  ? "All equipment"
                  : type}

                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.5 origin-left bg-field-green transition-transform duration-300",
                    selectedType === type
                      ? "scale-x-100"
                      : "scale-x-0"
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product toolbar */}

        <div
          className="
            flex flex-wrap items-center
            justify-between gap-4 py-5
          "
        >
          <span
            aria-live="polite"
            className="
              font-interface text-sm
              text-field-muted
            "
          >
            {visibleProducts.length}{" "}
            {visibleProducts.length === 1
              ? "product"
              : "products"}
          </span>

          <div className="relative">
            <select
              aria-label="Sort category products"
              value={sort}
              onChange={(event) =>
                setSort(
                  event.target.value as SortMode
                )
              }
              className="
                min-h-11 appearance-none
                border border-field-border
                bg-white py-2 pl-4 pr-10
                font-interface text-sm
              "
            >
              <option value="featured">
                Featured
              </option>

              <option value="price-low">
                Price: Low to high
              </option>

              <option value="price-high">
                Price: High to low
              </option>

              <option value="name">
                Name: A to Z
              </option>
            </select>

            <ChevronDown
              size={16}
              className="
                pointer-events-none absolute
                right-3 top-1/2
                -translate-y-1/2
              "
            />
          </div>
        </div>

        {/* Product grid */}

        {visibleProducts.length > 0 ? (
          <div
            className="
              grid grid-cols-2
              gap-x-4 gap-y-9
              sm:gap-x-6
              lg:grid-cols-4
              xl:gap-x-8
            "
          >
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div
            className="
              flex min-h-[300px]
              flex-col items-center
              justify-center text-center
            "
          >
            <h3
              className="
                font-display text-4xl
                text-field-green
              "
            >
              Explore our other equipment.
            </h3>

            <Button
              className="mt-6"
              onClick={() => setSelectedType("all")}
            >
              View all equipment
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}