"use client";

import {
  Search,
  X,
  SlidersHorizontal,
  Grid2X2,
  LayoutGrid,
  ChevronDown,
} from "lucide-react";

import type {
  ProductSort,
} from "@/hooks/useProductFilters";

import { cn } from "@/lib/utils";

export type ShopGridMode =
  | "comfortable"
  | "compact";

interface ShopToolbarProps {
  count: number;
  search: string;
  sort: ProductSort;
  gridMode: ShopGridMode;
  filtersOpen: boolean;
  activeFilterCount: number;
  onSearchChange: (value: string) => void;
  onSortChange: (value: ProductSort) => void;
  onGridModeChange: (value: ShopGridMode) => void;
  onToggleFilters: () => void;
}

export default function ShopToolbar({
  count,
  search,
  sort,
  gridMode,
  filtersOpen,
  activeFilterCount,
  onSearchChange,
  onSortChange,
  onGridModeChange,
  onToggleFilters,
}: ShopToolbarProps) {
  return (
    <div
      className="
        border-y
        border-field-border
        py-4
      "
    >
      <div
        className="
          flex
          flex-col
          gap-4
          xl:flex-row
          xl:items-center
          xl:justify-between
        "
      >
        <div
          className="
            flex
            flex-wrap
            items-center
            justify-between
            gap-4
            xl:justify-start
          "
        >
          <button
            type="button"
            onClick={onToggleFilters}
            aria-expanded={filtersOpen}
            className="
              flex
              min-h-11
              items-center
              gap-3
              border
              border-field-border
              px-4
              font-interface
              text-sm
              transition-colors
              hover:border-field-green
              hover:bg-field-surface
            "
          >
            <SlidersHorizontal
              size={17}
              strokeWidth={1.6}
            />

            <span>Filters</span>

            {activeFilterCount > 0 && (
              <span className="font-medium">
                ({activeFilterCount})
              </span>
            )}
          </button>

          <span
            aria-live="polite"
            className="
              font-interface
              text-sm
              text-field-muted
            "
          >
            {count} {count === 1 ? "product" : "products"}
          </span>
        </div>

        <div
          className="
            flex
            flex-wrap
            items-center
            gap-4
          "
        >
          {/* Search */}

          <div
            className="
              flex
              min-h-11
              w-full
              items-center
              gap-3
              border
              border-field-border
              px-3
              focus-within:border-field-green
              sm:w-[240px]
            "
          >
            <Search
              size={18}
              strokeWidth={1.5}
              className="shrink-0 text-field-muted"
            />

            <input
              type="search"
              aria-label="Search equipment"
              placeholder="Search equipment"
              value={search}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
              className="
                min-w-0
                flex-1
                bg-transparent
                py-2
                font-interface
                text-sm
                outline-none
                focus-visible:outline-none
                [&::-webkit-search-cancel-button]:hidden
              "
            />

            {search && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Sort */}

          <div className="relative">
            <select
              aria-label="Sort products"
              value={sort}
              onChange={(event) =>
                onSortChange(
                  event.target.value as ProductSort
                )
              }
              className="
                min-h-11
                cursor-pointer
                appearance-none
                border
                border-field-border
                bg-white
                py-2
                pl-4
                pr-10
                font-interface
                text-sm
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
                absolute
                right-3
                top-1/2
                -translate-y-1/2
              "
            />
          </div>

          {/* Grid layout */}

          <div
            className="
              hidden
              items-center
              border
              border-field-border
              md:flex
            "
          >
            <button
              type="button"
              title="Comfortable grid"
              aria-label="Comfortable grid"
              aria-pressed={
                gridMode === "comfortable"
              }
              onClick={() =>
                onGridModeChange("comfortable")
              }
              className={cn(
                "flex h-11 w-11 items-center justify-center transition-colors",
                gridMode === "comfortable"
                  ? "bg-field-green text-white"
                  : "text-field-muted hover:bg-field-surface"
              )}
            >
              <Grid2X2
                size={19}
                strokeWidth={1.5}
              />
            </button>

            <button
              type="button"
              title="Compact grid"
              aria-label="Compact grid"
              aria-pressed={gridMode === "compact"}
              onClick={() =>
                onGridModeChange("compact")
              }
              className={cn(
                "flex h-11 w-11 items-center justify-center transition-colors",
                gridMode === "compact"
                  ? "bg-field-green text-white"
                  : "text-field-muted hover:bg-field-surface"
              )}
            >
              <LayoutGrid
                size={19}
                strokeWidth={1.5}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}