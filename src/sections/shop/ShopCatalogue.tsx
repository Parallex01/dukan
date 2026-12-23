"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { X, Search } from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import ProductCard from
  "@/components/product/ProductCard";

import ShopFilters from "./ShopFilters";

import ShopToolbar, {
  type ShopGridMode,
} from "./ShopToolbar";

import {
  PRODUCT_PRICE_LIMIT,
  useProductFilters,
  type ProductFilters,
} from "@/hooks/useProductFilters";

import { categories } from "@/data/categories";
import { products } from "@/data/products";

import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ShopCatalogueProps {
  initialFilters?: Partial<ProductFilters>;
}

const catalogueCategories = [
  {
    slug: "all",
    name: "All equipment",
  },
  ...categories,
];

export default function ShopCatalogue({
  initialFilters = {},
}: ShopCatalogueProps) {
  const rootRef = useRef<HTMLElement>(null);

  const categoryNavRef =
    useRef<HTMLDivElement>(null);

  const underlineRef =
    useRef<HTMLDivElement>(null);

  const mobileDialogRef =
    useRef<HTMLDialogElement>(null);

  const [desktopFiltersOpen, setDesktopFiltersOpen] =
    useState(false);

  const [mobileFiltersOpen, setMobileFiltersOpen] =
    useState(false);

  const [isDesktop, setIsDesktop] =
    useState(false);

  const [gridMode, setGridMode] =
    useState<ShopGridMode>("comfortable");

  const {
    filters,
    filteredProducts,
    subcategories,
    activeFilterCount,
    setCategory,
    setSearch,
    toggleSubcategory,
    setMaxPrice,
    setInStockOnly,
    setSort,
    resetFilters,
  } = useProductFilters(
    products,
    initialFilters
  );

  const activeCategoryName =
    catalogueCategories.find(
      (category) =>
        category.slug === filters.category
    )?.name ?? "All equipment";

  // Track desktop and mobile layouts.

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px)"
    );

    const update = () => {
      setIsDesktop(media.matches);

      if (media.matches) {
        setMobileFiltersOpen(false);
      }
    };

    update();

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener(
        "change",
        update
      );
    };
  }, []);

  // Mobile filter dialog.

  useEffect(() => {
    const dialog = mobileDialogRef.current;

    if (!dialog) return;

    if (mobileFiltersOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }

      const previousOverflow =
        document.body.style.overflow;

      document.body.style.overflow = "hidden";

      return () => {
        document.body.style.overflow =
          previousOverflow;

        if (dialog.open) {
          dialog.close();
        }
      };
    }

    if (dialog.open) {
      dialog.close();
    }
  }, [mobileFiltersOpen]);

  // Animated category indicator.

  useGSAP(
    () => {
      const navigation =
        categoryNavRef.current;

      const underline =
        underlineRef.current;

      if (!navigation || !underline) {
        return;
      }

      const activeButton =
        navigation.querySelector<HTMLButtonElement>(
          '[aria-pressed="true"]'
        );

      if (!activeButton) return;

      const reducedMotion =
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

      const updateUnderline = (
        animate: boolean
      ) => {
        gsap.to(underline, {
          x: activeButton.offsetLeft,
          width: activeButton.offsetWidth,
          duration:
            animate && !reducedMotion
              ? 0.45
              : 0,
          ease: "power3.out",
          overwrite: true,
        });
      };

      updateUnderline(true);

      const observer = new ResizeObserver(
        () => updateUnderline(false)
      );

      observer.observe(navigation);
      observer.observe(activeButton);

      let cancelled = false;

      document.fonts.ready.then(() => {
        if (!cancelled) {
          updateUnderline(false);
        }
      });

      return () => {
        cancelled = true;
        observer.disconnect();
        gsap.killTweensOf(underline);
      };
    },
    {
      scope: rootRef,
      dependencies: [filters.category],
      revertOnUpdate: true,
    }
  );

  const handleToggleFilters = () => {
    if (isDesktop) {
      setDesktopFiltersOpen(
        (previous) => !previous
      );
    } else {
      setMobileFiltersOpen(true);
    }
  };

  const filterProps = {
    filters,
    subcategories,
    onToggleSubcategory: toggleSubcategory,
    onMaxPriceChange: setMaxPrice,
    onAvailabilityChange: setInStockOnly,
    onReset: resetFilters,
  };

  return (
    <section
      ref={rootRef}
      id="catalogue"
      className="
        bg-white
        pb-20
        pt-8
        md:pb-28
        md:pt-12
      "
    >
      <Container>
        {/* Category navigation */}

        <div
          className="
            mb-8
            overflow-x-auto
            border-b
            border-field-border
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          <div
            ref={categoryNavRef}
            className="
              relative
              flex
              w-max
              min-w-full
              items-center
              gap-7
              xl:gap-10
            "
          >
            {catalogueCategories.map(
              (category) => (
                <button
                  key={category.slug}
                  type="button"
                  aria-pressed={
                    filters.category ===
                    category.slug
                  }
                  onClick={(event) => {
                    setCategory(category.slug);

                    event.currentTarget.scrollIntoView({
                      behavior: "auto",
                      block: "nearest",
                      inline: "nearest",
                    });
                  }}
                  className={cn(
                    "shrink-0 whitespace-nowrap pb-5 pt-2 font-interface text-[16px] transition-colors md:text-[17px]",
                    filters.category ===
                      category.slug
                      ? "font-medium text-field-green"
                      : "text-field-muted hover:text-field-green"
                  )}
                >
                  {category.name}
                </button>
              )
            )}

            <div
              ref={underlineRef}
              className="
                pointer-events-none
                absolute
                bottom-0
                left-0
                h-[2px]
                bg-field-green
              "
            />
          </div>
        </div>

        {/* Catalogue title */}

        <div
          className="
            mb-7
            flex
            flex-col
            justify-between
            gap-4
            md:flex-row
            md:items-end
          "
        >
          <h2
            className="
              font-display
              text-[clamp(2.25rem,4vw,4rem)]
              leading-[1.1]
              tracking-[-0.025em]
              text-field-green
            "
          >
            {activeCategoryName}
          </h2>

          <p
            className="
              max-w-[360px]
              text-sm
              leading-relaxed
              text-field-muted
            "
          >
            {filters.category === "all"
              ? "Explore our equipment across every sporting discipline."
              : categories.find(
                  (category) =>
                    category.slug === filters.category
                )?.description}
          </p>
        </div>

        <ShopToolbar
          count={filteredProducts.length}
          search={filters.search}
          sort={filters.sort}
          gridMode={gridMode}
          filtersOpen={
            isDesktop
              ? desktopFiltersOpen
              : mobileFiltersOpen
          }
          activeFilterCount={activeFilterCount}
          onSearchChange={setSearch}
          onSortChange={setSort}
          onGridModeChange={setGridMode}
          onToggleFilters={handleToggleFilters}
        />

        {/* Active filters */}

        {activeFilterCount > 0 && (
          <div
            className="
              flex
              flex-wrap
              items-center
              gap-2
              border-b
              border-field-border
              py-4
            "
          >
            {filters.category !== "all" && (
              <button
                type="button"
                onClick={() => setCategory("all")}
                className="
                  flex
                  items-center
                  gap-3
                  bg-field-surface
                  px-3
                  py-2
                  font-interface
                  text-sm
                "
              >
                {activeCategoryName}
                <X size={14} />
              </button>
            )}

            {filters.search.trim() && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="
                  flex
                  items-center
                  gap-3
                  bg-field-surface
                  px-3
                  py-2
                  font-interface
                  text-sm
                "
              >
                {filters.search}
                <X size={14} />
              </button>
            )}

            {filters.subcategories.map(
              (subcategory) => (
                <button
                  key={subcategory}
                  type="button"
                  onClick={() =>
                    toggleSubcategory(subcategory)
                  }
                  className="
                    flex
                    items-center
                    gap-3
                    bg-field-surface
                    px-3
                    py-2
                    font-interface
                    text-sm
                  "
                >
                  {subcategory}
                  <X size={14} />
                </button>
              )
            )}

            {filters.maxPrice <
              PRODUCT_PRICE_LIMIT && (
              <button
                type="button"
                onClick={() =>
                  setMaxPrice(PRODUCT_PRICE_LIMIT)
                }
                className="
                  flex
                  items-center
                  gap-3
                  bg-field-surface
                  px-3
                  py-2
                  font-interface
                  text-sm
                "
              >
                Under ₹
                {filters.maxPrice.toLocaleString(
                  "en-IN"
                )}
                <X size={14} />
              </button>
            )}

            {filters.inStockOnly && (
              <button
                type="button"
                onClick={() =>
                  setInStockOnly(false)
                }
                className="
                  flex
                  items-center
                  gap-3
                  bg-field-surface
                  px-3
                  py-2
                  font-interface
                  text-sm
                "
              >
                In stock
                <X size={14} />
              </button>
            )}

            <button
              type="button"
              onClick={resetFilters}
              className="
                px-3
                py-2
                font-interface
                text-sm
                text-field-muted
                underline
                underline-offset-4
              "
            >
              Clear all
            </button>
          </div>
        )}

        {/* Desktop layout */}

        <div
          className={cn(
            "mt-8 grid items-start gap-8 xl:gap-12",
            desktopFiltersOpen
              ? "lg:grid-cols-[230px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)]"
              : "grid-cols-1"
          )}
        >
          {desktopFiltersOpen && (
            <aside
              className="
                hidden
                min-w-0
                lg:block
              "
            >
              <ShopFilters {...filterProps} />
            </aside>
          )}

          <div className="min-w-0">
            {filteredProducts.length > 0 ? (
              <div
                className={cn(
                  "grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 xl:gap-y-12",
                  gridMode === "comfortable"
                    ? desktopFiltersOpen
                      ? "xl:grid-cols-3"
                      : "lg:grid-cols-3"
                    : desktopFiltersOpen
                      ? "lg:grid-cols-3 xl:grid-cols-4"
                      : "md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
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
                  flex
                  min-h-[380px]
                  flex-col
                  items-center
                  justify-center
                  px-6
                  py-16
                  text-center
                "
              >
                <Search
                  size={42}
                  strokeWidth={1}
                  className="
                    mb-6
                    text-field-muted
                  "
                />

                <h3
                  className="
                    font-display
                    text-4xl
                    text-field-green
                  "
                >
                  No matching equipment.
                </h3>

                <p
                  className="
                    mt-4
                    max-w-[400px]
                    text-sm
                    leading-relaxed
                    text-field-muted
                  "
                >
                  Try a different search or adjust
                  your filters to explore more of
                  our collection.
                </p>

                <Button
                  onClick={resetFilters}
                  className="mt-7"
                >
                  View all equipment
                </Button>
              </div>
            )}

            {filteredProducts.length > 0 && (
              <div
                className="
                  mt-12
                  border-t
                  border-field-border
                  pt-6
                  text-center
                  font-interface
                  text-sm
                  text-field-muted
                "
              >
                Showing all{" "}
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1
                  ? "product"
                  : "products"}
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* Mobile filters */}

      <dialog
        ref={mobileDialogRef}
        aria-label="Product filters"
        onCancel={(event) => {
          event.preventDefault();
          setMobileFiltersOpen(false);
        }}
        onClose={() =>
          setMobileFiltersOpen(false)
        }
        onClick={(event) => {
          if (
            event.target === event.currentTarget
          ) {
            setMobileFiltersOpen(false);
          }
        }}
        className="
          fixed
          inset-y-0
          left-0
          right-auto
          m-0
          h-dvh
          max-h-none
          w-[min(90vw,400px)]
          max-w-none
          bg-white
          p-0
          text-field-black
          backdrop:bg-black/45
        "
      >
        <div
          className="
            flex
            h-full
            flex-col
          "
        >
          <div
            className="
              min-h-0
              flex-1
              overflow-y-auto
              p-6
            "
          >
            <ShopFilters
              {...filterProps}
              onClose={() =>
                setMobileFiltersOpen(false)
              }
            />
          </div>

          <div
            className="
              border-t
              border-field-border
              bg-white
              p-5
            "
          >
            <Button
              fullWidth
              onClick={() =>
                setMobileFiltersOpen(false)
              }
            >
              View {filteredProducts.length}{" "}
              {filteredProducts.length === 1
                ? "product"
                : "products"}
            </Button>
          </div>
        </div>
      </dialog>
    </section>
  );
}