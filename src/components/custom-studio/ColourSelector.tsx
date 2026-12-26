"use client";

import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  ColourOption,
} from "@/types/customization";

interface ColourSelectorProps {
  colours: ColourOption[];
  selected: string;
  label?: string;
  onChange: (id: string) => void;
}

export default function ColourSelector({
  colours,
  selected,
  label = "Colour",
  onChange,
}: ColourSelectorProps) {
  const activeColour = colours.find(
    (colour) => colour.id === selected
  );

  return (
    <section
      className="
        border-b border-field-border
        py-8
      "
    >
      <h3
        className="
          font-display text-3xl
          text-field-green
        "
      >
        {label}
      </h3>

      <p
        className="
          mt-3 font-interface
          text-sm text-field-muted
        "
      >
        Selected:{" "}
        <span
          className="
            font-medium
            text-field-green
          "
        >
          {activeColour?.name}
        </span>
      </p>

      <div
        role="group"
        aria-label={label}
        className="
          mt-5 flex flex-wrap gap-3
        "
      >
        {colours.map((colour) => {
          const isSelected =
            selected === colour.id;

          return (
            <button
              key={colour.id}
              type="button"
              title={colour.name}
              aria-label={colour.name}
              aria-pressed={isSelected}
              onClick={() =>
                onChange(colour.id)
              }
              className={cn(
                `
                  flex size-14
                  items-center justify-center
                  border p-1
                  transition-colors
                `,
                isSelected
                  ? "border-field-green"
                  : "border-transparent hover:border-field-border"
              )}
            >
              <span
                className="
                  flex h-full w-full
                  items-center justify-center
                  border border-black/10
                "
                style={{
                  backgroundColor:
                    colour.value,
                }}
              >
                {isSelected && (
                  <Check
                    size={19}
                    strokeWidth={1.8}
                    color={
                      colour.id === "white"
                        ? "#142820"
                        : "#FFFFFF"
                    }
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}