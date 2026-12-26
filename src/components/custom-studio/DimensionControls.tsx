"use client";

import type {
  DimensionDefinition,
} from "@/types/customization";

interface DimensionControlsProps {
  definitions: DimensionDefinition[];

  values: Record<string, number>;

  onChange: (
    id: string,
    value: number
  ) => void;
}

export default function DimensionControls({
  definitions,
  values,
  onChange,
}: DimensionControlsProps) {
  function updateValue(
    definition: DimensionDefinition,
    value: number
  ) {
    if (!Number.isFinite(value)) return;

    const clamped = Math.max(
      definition.min,
      Math.min(definition.max, value)
    );

    const steps = Math.round(
      (clamped - definition.min) /
        definition.step
    );

    const normalized = Math.min(
      definition.max,
      definition.min +
        steps * definition.step
    );

    onChange(
      definition.id,
      Number(normalized.toFixed(2))
    );
  }

  return (
    <section
      className="
        border-b border-field-border
        pb-8
      "
    >
      <h3
        className="
          font-display
          text-3xl
          text-field-green
        "
      >
        Dimensions
      </h3>

      <p
        className="
          mt-2 text-sm
          leading-relaxed
          text-field-muted
        "
      >
        Adjust the equipment to your
        preferred measurements.
      </p>

      <div className="mt-7 space-y-7">
        {definitions.map((definition) => {
          const value =
            values[definition.id] ??
            definition.defaultValue;

          const progress =
            ((value - definition.min) /
              (definition.max -
                definition.min)) *
            100;

          return (
            <div key={definition.id}>
              <div
                className="
                  flex items-center
                  justify-between gap-4
                "
              >
                <label
                  htmlFor={`dimension-${definition.id}`}
                  className="
                    font-interface
                    text-[15px]
                    font-medium
                    text-field-green
                  "
                >
                  {definition.label}
                </label>

                <div
                  className="
                    flex items-center
                    border border-field-border
                  "
                >
                  <input
                    type="number"
                    aria-label={`${definition.label} exact value`}
                    min={definition.min}
                    max={definition.max}
                    step={definition.step}
                    key={`${definition.id}-${value}`}
                    defaultValue={value}
                    onBlur={(event) => {
                      const next =
                        event.currentTarget
                          .valueAsNumber;

                      updateValue(
                        definition,
                        next
                      );

                      if (!Number.isFinite(next)) {
                        event.currentTarget.value =
                          String(value);
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.currentTarget.blur();
                      }
                    }}
                    className="
                      w-[75px]
                      bg-transparent
                      px-2 py-2
                      text-right
                      font-mono text-sm
                      text-field-green
                      outline-none
                    "
                  />

                  <span
                    className="
                      pr-3 font-mono
                      text-xs
                      text-field-muted
                    "
                  >
                    {definition.unit}
                  </span>
                </div>
              </div>

              <input
                id={`dimension-${definition.id}`}
                type="range"
                min={definition.min}
                max={definition.max}
                step={definition.step}
                value={value}
                onChange={(event) =>
                  updateValue(
                    definition,
                    Number(event.target.value)
                  )
                }
                className="
                  mt-4 block
                  h-[5px] w-full
                  cursor-pointer
                  appearance-none
                  accent-field-green

                  [&::-webkit-slider-thumb]:size-4
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-field-green

                  [&::-moz-range-thumb]:size-4
                  [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:border-0
                  [&::-moz-range-thumb]:bg-field-green
                "
                style={{
                  background: `
                    linear-gradient(
                      to right,
                      #142820 ${progress}%,
                      #DCDedC ${progress}%
                    )
                  `,
                }}
              />

              <div
                className="
                  mt-3 flex
                  justify-between
                  font-mono text-[11px]
                  text-field-muted
                "
              >
                <span>
                  {definition.min}{" "}
                  {definition.unit}
                </span>

                <span>
                  {definition.max}{" "}
                  {definition.unit}
                </span>
              </div>

              {definition.description && (
                <p
                  className="
                    mt-2 text-xs
                    leading-relaxed
                    text-field-muted
                  "
                >
                  {definition.description}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}