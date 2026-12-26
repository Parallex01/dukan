"use client";

import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  MaterialOption,
} from "@/types/customization";

interface MaterialSelectorProps {
  materials: MaterialOption[];
  selected: string;
  onChange: (id: string) => void;
}

export default function MaterialSelector({
  materials,
  selected,
  onChange,
}: MaterialSelectorProps) {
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
        Material
      </h3>

      <p
        className="
          mt-2 text-sm
          leading-relaxed
          text-field-muted
        "
      >
        Select your preferred construction
        material.
      </p>

      <div
        role="group"
        aria-label="Equipment material"
        className="mt-6 space-y-3"
      >
        {materials.map((material) => {
          const isSelected =
            selected === material.id;

          return (
            <button
              key={material.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() =>
                onChange(material.id)
              }
              className={cn(
                `
                  flex w-full
                  items-center gap-4
                  border p-3
                  text-left
                  transition-colors
                  duration-300
                  sm:p-4
                `,
                isSelected
                  ? "border-field-green bg-field-green/[0.035]"
                  : "border-field-border hover:border-field-green"
              )}
            >
              {/* Material sample */}

              <div
                className="
                  relative size-16
                  shrink-0 overflow-hidden
                  sm:size-20
                "
                style={{
                  backgroundColor:
                    material.color,
                }}
              >
                <svg
                  viewBox="0 0 80 80"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  {Array.from(
                    { length: 16 },
                    (_, index) => (
                      <path
                        key={index}
                        d={`
                          M ${index * 5} 0

                          Q ${
                            index * 5 +
                            Math.sin(index) * 5
                          } 40

                          ${index * 5 + 2} 80
                        `}
                        stroke="#765A37"
                        strokeWidth={
                          index % 3 === 0
                            ? 1.2
                            : 0.5
                        }
                        opacity=".35"
                        fill="none"
                      />
                    )
                  )}
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <h4
                  className="
                    font-interface
                    text-base font-medium
                    text-field-green
                  "
                >
                  {material.name}
                </h4>

                <p
                  className="
                    mt-1 text-xs
                    leading-relaxed
                    text-field-muted
                    sm:text-sm
                  "
                >
                  {material.description}
                </p>
              </div>

              <div
                className={cn(
                  `
                    flex size-6
                    shrink-0
                    items-center justify-center
                    border
                  `,
                  isSelected
                    ? "border-field-green bg-field-green text-white"
                    : "border-field-border"
                )}
              >
                {isSelected && (
                  <Check size={15} />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}