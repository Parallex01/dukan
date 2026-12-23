"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  Search,
  X,
  ChevronDown,
  Grid2X2,
  LayoutGrid,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import ProductCard from
  "@/components/product/ProductCard";

import {
  getCategoryBySlug,
} from "@/data/categories";

import type {
  Collection,
} from "@/types/collection";

import type {
  Product,
} from "@/types/product";

import { cn } from "@/lib/utils";

interface CollectionProductsProps {
  collection: Collection;

  products: Product[];
}

type SortMode =
  | "featured"
  | "price-low"
  | "price-high"
  | "name-asc"
  | "name-desc";

type GridMode =
  | "comfortable"
  | "compact";

export default function CollectionProducts({
  collection,
  products,
}: CollectionProductsProps) {
  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState("all");

  const [
    selectedType,
    setSelectedType,
  ] = useState("all");

  const [search, setSearch] =
    useState("");

  const [sort, setSort] =
    useState<SortMode>("featured");

  const [gridMode, setGridMode] =
    useState<GridMode>("comfortable");

  const categoryOptions = useMemo(
    () =>
      Array.from(
        new Set(
          products.map(
            (product) => product.category
          )
        )
      ),
    [products]
  );

  const equipmentTypes = useMemo(() => {
    const relevantProducts =
      selectedCategory === "all"
        ? products
        : products.filter(
            (product) =>
              product.category ===
              selectedCategory
          );

    return Array.from(
      new Set(
        relevantProducts.map(
          (product) =>
            product.subcategory
        )
      )
    ).sort();
  }, [products, selectedCategory]);

  const filteredProducts = useMemo(() => {
    const terms = search
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    const result = products.filter(
      (product) => {
        const matchesCategory =
          selectedCategory === "all" ||
          product.category ===
            selectedCategory;

        const matchesType =
          selectedType === "all" ||
          product.subcategory ===
            selectedType;

        const searchableText = [
          product.name,
          product.category.replaceAll(
            "-",
            " "
          ),
          product.subcategory,
          product.material,
          product.color,
          product.description,
          product.shortDescription,
        ]
          .join(" ")
          .toLowerCase();

        const matchesSearch =
          terms.every((term) =>
            searchableText.includes(term)
          );

        return (
          matchesCategory &&
          matchesType &&
          matchesSearch
        );
      }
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

      case "name-asc":
        return result.sort(
          (a, b) =>
            a.name.localeCompare(b.name)
        );

      case "name-desc":
        return result.sort(
          (a, b) =>
            b.name.localeCompare(a.name)
        );

      default:
        return result.sort(
          (a, b) =>
            Number(b.featured) -
            Number(a.featured)
        );
    }
  }, [
    products,
    selectedCategory,
    selectedType,
    search,
    sort,
  ]);

  const hasFilters =
    selectedCategory !== "all" ||
    selectedType !== "all" ||
    search.trim() !== "" ||
    sort !== "featured";

  function resetFilters() {
    setSelectedCategory("all");
    setSelectedType("all");
    setSearch("");
    setSort("featured");
  }

  const controlClass = `
    flex h-11 w-11
    items-center justify-center
    border border-field-border
    transition-colors
  `;

  return (
    <section
      id="collection-equipment"
      className="
        bg-white
        py-16 md:py-24
      "
    >
      <Container>
        <div
          className="
            mb-10 grid items-end
            gap-6 lg:grid-cols-[1fr_auto]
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
              Explore the collection.
            </h2>

            <p
              className="
                mt-4 max-w-[580px]
                text-sm leading-[1.8]
                text-field-muted
                md:text-base
              "
            >
              Discover the equipment within{" "}
              {collection.name.toLowerCase()}.
            </p>
          </div>

          <Button
            href="/shop/"
            variant="outline"
          >
            Shop all equipment
          </Button>
        </div>

        {/* Sport navigation */}

        {categoryOptions.length > 1 && (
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
              {[
                "all",
                ...categoryOptions,
              ].map((category) => {
                const active =
                  selectedCategory ===
                  category;

                const label =
                  category === "all"
                    ? "All disciplines"
                    : getCategoryBySlug(
                        category
                      )?.name ?? category;

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedCategory(
                        category
                      );

                      setSelectedType(
                        "all"
                      );
                    }}
                    className={cn(
                      "relative shrink-0 whitespace-nowrap pb-5 pt-3 font-interface text-base transition-colors",
                      active
                        ? "font-medium text-field-green"
                        : "text-field-muted hover:text-field-green"
                    )}
                  >
                    {label}

                    <span
                      className={cn(
                        "absolute inset-x-0 bottom-0 h-0.5 origin-left bg-field-green transition-transform duration-300",
                        active
                          ? "scale-x-100"
                          : "scale-x-0"
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Filter toolbar */}

        <div
          className="
            grid gap-4
            border-b border-field-border
            py-5
            lg:grid-cols-[auto_1fr]
            lg:items-center
          "
        >
          <div
            className="
              flex items-center gap-4
            "
          >
            <span
              aria-live="polite"
              className="
                whitespace-nowrap
                font-interface text-sm
                text-field-muted
              "
            >
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1
                ? "product"
                : "products"}
            </span>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="
                  font-interface text-xs
                  text-field-green
                  underline underline-offset-4
                "
              >
                Clear filters
              </button>
            )}
          </div>

          <div
            className="
              flex flex-wrap
              items-center gap-3
              lg:justify-end
            "
          >
            {/* Search */}

            <div
              className="
                relative min-w-[180px]
                flex-1 lg:max-w-[250px]
              "
            >
              <Search
                size={17}
                className="
                  pointer-events-none
                  absolute left-3
                  top-1/2
                  -translate-y-1/2
                  text-field-muted
                "
              />

              <input
                type="search"
                value={search}
                aria-label="Search collection"
                placeholder="Search collection"
                onChange={(event) =>
                  setSearch(
                    event.target.value
                  )
                }
                className="
                  h-11 w-full
                  border border-field-border
                  bg-white pl-10 pr-9
                  font-interface text-sm
                  outline-none
                  focus:border-field-green
                  [&::-webkit-search-cancel-button]:hidden
                "
              />

              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() =>
                    setSearch("")
                  }
                  className="
                    absolute right-3
                    top-1/2
                    -translate-y-1/2
                  "
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Equipment filter */}

            <div
              className="
                relative flex-1
                sm:flex-none
              "
            >
              <select
                aria-label="Equipment type"
                value={selectedType}
                onChange={(event) =>
                  setSelectedType(
                    event.target.value
                  )
                }
                className="
                  h-11 w-full
                  appearance-none
                  border border-field-border
                  bg-white pl-4 pr-10
                  font-interface text-sm
                  outline-none
                  focus:border-field-green
                  sm:w-[190px]
                "
              >
                <option value="all">
                  All equipment
                </option>

                {equipmentTypes.map(
                  (type) => (
                    <option
                      key={type}
                      value={type}
                    >
                      {type}
                    </option>
                  )
                )}
              </select>

              <ChevronDown
                size={16}
                className="
                  pointer-events-none
                  absolute right-3
                  top-1/2
                  -translate-y-1/2
                "
              />
            </div>

            {/* Sort */}

            <div
              className="
                relative flex-1
                sm:flex-none
              "
            >
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(event) =>
                  setSort(
                    event.target.value as SortMode
                  )
                }
                className="
                  h-11 w-full
                  appearance-none
                  border border-field-border
                  bg-white pl-4 pr-10
                  font-interface text-sm
                  outline-none
                  focus:border-field-green
                  sm:w-[180px]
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

                <option value="name-asc">
                  Name: A to Z
                </option>

                <option value="name-desc">
                  Name: Z to A
                </option>
              </select>

              <ChevronDown
                size={16}
                className="
                  pointer-events-none
                  absolute right-3
                  top-1/2
                  -translate-y-1/2
                "
              />
            </div>

            {/* Grid controls */}

            <div className="hidden gap-1 lg:flex">
              <button
                type="button"
                aria-label="Comfortable grid"
                aria-pressed={
                  gridMode === "comfortable"
                }
                onClick={() =>
                  setGridMode("comfortable")
                }
                className={cn(
                  controlClass,
                  gridMode === "comfortable"
                    ? "border-field-green bg-field-green text-white"
                    : "text-field-muted hover:text-field-green"
                )}
              >
                <Grid2X2 size={19} />
              </button>

              <button
                type="button"
                aria-label="Compact grid"
                aria-pressed={
                  gridMode === "compact"
                }
                onClick={() =>
                  setGridMode("compact")
                }
                className={cn(
                  controlClass,
                  gridMode === "compact"
                    ? "border-field-green bg-field-green text-white"
                    : "text-field-muted hover:text-field-green"
                )}
              >
                <LayoutGrid size={19} />
              </button>
            </div>
          </div>
        </div>

        {/* Product grid */}

        {filteredProducts.length > 0 ? (
          <div
            className={cn(
              "mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6",
              gridMode === "comfortable"
                ? "lg:grid-cols-3 xl:grid-cols-4"
                : "lg:grid-cols-4 xl:grid-cols-5"
            )}
          >
            {filteredProducts.map(
              (product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              )
            )}
          </div>
        ) : (
          <div
            className="
              flex min-h-[380px]
              flex-col items-center
              justify-center px-5
              text-center
            "
          >
            <Search
              size={36}
              strokeWidth={1}
              className="
                mb-6 text-field-muted
              "
            />

            <h3
              className="
                font-display text-4xl
                text-field-green
              "
            >
              No matching equipment.
            </h3>

            <p
              className="
                mt-4 max-w-[400px]
                text-sm leading-relaxed
                text-field-muted
              "
            >
              Try another search or
              remove your selected filters.
            </p>

            <Button
              onClick={resetFilters}
              className="mt-7"
            >
              Reset filters
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}