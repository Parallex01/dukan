"use client";

import {
  ChevronDown,
  X,
} from "lucide-react";

import {
  PRODUCT_PRICE_LIMIT,
  type ProductFilters,
} from "@/hooks/useProductFilters";

interface ShopFiltersProps {
  filters: ProductFilters;
  subcategories: string[];
  onToggleSubcategory: (value: string) => void;
  onMaxPriceChange: (value: number) => void;
  onAvailabilityChange: (value: boolean) => void;
  onReset: () => void;
  onClose?: () => void;
}

const currency = new Intl.NumberFormat(
  "en-IN",
  {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }
);

export default function ShopFilters({
  filters,
  subcategories,
  onToggleSubcategory,
  onMaxPriceChange,
  onAvailabilityChange,
  onReset,
  onClose,
}: ShopFiltersProps) {
  return (
    <div className="w-full">
      <div
        className="
          mb-5
          flex
          items-center
          justify-between
          gap-4
        "
      >
        <h2
          className="
            font-interface
            text-xl
            font-medium
            text-field-green
          "
        >
          Filters
        </h2>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onReset}
            className="
              font-interface
              text-sm
              text-field-muted
              underline
              underline-offset-4
              hover:text-field-green
            "
          >
            Clear all
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="p-1 lg:hidden"
            >
              <X size={23} />
            </button>
          )}
        </div>
      </div>

      {/* Equipment type */}

      <details
        open
        className="
          group
          border-t
          border-field-border
          py-5
        "
      >
        <summary
          className="
            flex
            cursor-pointer
            list-none
            items-center
            justify-between
            font-interface
            text-base
            font-medium
            [&::-webkit-details-marker]:hidden
          "
        >
          Equipment type

          <ChevronDown
            size={17}
            className="
              transition-transform
              duration-300
              group-open:rotate-180
            "
          />
        </summary>

        <div
          className="
            mt-5
            max-h-[320px]
            space-y-3
            overflow-y-auto
            pr-2
          "
        >
          {subcategories.map((subcategory) => (
            <label
              key={subcategory}
              className="
                flex
                cursor-pointer
                items-start
                gap-3
                text-sm
                leading-relaxed
                text-field-muted
                hover:text-field-green
              "
            >
              <input
                type="checkbox"
                checked={filters.subcategories.includes(
                  subcategory
                )}
                onChange={() =>
                  onToggleSubcategory(subcategory)
                }
                className="
                  mt-0.5
                  h-4
                  w-4
                  shrink-0
                  accent-field-green
                "
              />

              <span>{subcategory}</span>
            </label>
          ))}
        </div>
      </details>

      {/* Price */}

      <details
        open
        className="
          group
          border-t
          border-field-border
          py-5
        "
      >
        <summary
          className="
            flex
            cursor-pointer
            list-none
            items-center
            justify-between
            font-interface
            text-base
            font-medium
            [&::-webkit-details-marker]:hidden
          "
        >
          Price range

          <ChevronDown
            size={17}
            className="
              transition-transform
              duration-300
              group-open:rotate-180
            "
          />
        </summary>

        <div className="mt-5">
          <div
            className="
              mb-4
              flex
              justify-between
              font-interface
              text-sm
            "
          >
            <span>₹0</span>

            <span className="font-medium">
              {currency.format(filters.maxPrice)}
            </span>
          </div>

          <input
            type="range"
            aria-label="Maximum product price"
            min={0}
            max={PRODUCT_PRICE_LIMIT}
            step={500}
            value={filters.maxPrice}
            onChange={(event) =>
              onMaxPriceChange(
                Number(event.target.value)
              )
            }
            className="
              h-1.5
              w-full
              cursor-pointer
              accent-field-green
            "
          />

          <p
            className="
              mt-3
              text-xs
              leading-relaxed
              text-field-muted
            "
          >
            Showing equipment within your selected
            price range.
          </p>
        </div>
      </details>

      {/* Availability */}

      <details
        open
        className="
          group
          border-y
          border-field-border
          py-5
        "
      >
        <summary
          className="
            flex
            cursor-pointer
            list-none
            items-center
            justify-between
            font-interface
            text-base
            font-medium
            [&::-webkit-details-marker]:hidden
          "
        >
          Availability

          <ChevronDown
            size={17}
            className="
              transition-transform
              duration-300
              group-open:rotate-180
            "
          />
        </summary>

        <label
          className="
            mt-5
            flex
            cursor-pointer
            items-center
            gap-3
            text-sm
            text-field-muted
          "
        >
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(event) =>
              onAvailabilityChange(
                event.target.checked
              )
            }
            className="
              h-4
              w-4
              accent-field-green
            "
          />

          In stock only
        </label>
      </details>
    </div>
  );
}