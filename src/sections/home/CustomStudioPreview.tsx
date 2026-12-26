"use client";

import { useState } from "react";

import Link from "next/link";

import { RotateCcw } from "lucide-react";

import Container from "@/components/ui/Container";

import CustomBat from "@/components/custom-studio/drawings/CustomBat";
import CustomHelmet from "@/components/custom-studio/drawings/CustomHelmet";
import CustomRacket from "@/components/custom-studio/drawings/CustomRacket";
import CustomBackpack from "@/components/custom-studio/drawings/CustomBackpack";

import {
  customEquipment,
  createDefaultConfiguration,
} from "@/data/custom-studio/equipment";

import { useCustomStudioStore } from "@/stores/custom-studio.store";

import { cn } from "@/lib/utils";

import type {
  EquipmentSlug,
  EquipmentConfiguration,
  StudioView,
} from "@/types/customization";

const drawings = {
  "cricket-bat": CustomBat,
  "cricket-helmet": CustomHelmet,
  "tennis-racket": CustomRacket,
  backpack: CustomBackpack,
};

const initialEquipment = customEquipment[0];

export default function CustomStudioPreview() {
  const [activeSlug, setActiveSlug] =
    useState<EquipmentSlug>(
      initialEquipment.slug
    );

  const [configurations, setConfigurations] =
    useState<
      Partial<
        Record<
          EquipmentSlug,
          EquipmentConfiguration
        >
      >
    >(() => ({
      [initialEquipment.slug]:
        createDefaultConfiguration(
          initialEquipment
        ),
    }));

  const [view, setView] =
    useState<StudioView>("front");

  const [showGuides, setShowGuides] =
    useState(true);

  const setDraft = useCustomStudioStore(
    (state) => state.setDraft
  );

  const equipment =
    customEquipment.find(
      (item) => item.slug === activeSlug
    ) ?? initialEquipment;

  const configuration =
    configurations[equipment.slug] ??
    createDefaultConfiguration(equipment);

  const Drawing = drawings[equipment.slug];

  const previewDimensions =
    equipment.dimensions.slice(0, 2);

  const selectedColour =
    equipment.colours.find(
      (colour) =>
        colour.id === configuration.colour
    );

  function selectEquipment(
    slug: EquipmentSlug
  ) {
    const nextEquipment =
      customEquipment.find(
        (item) => item.slug === slug
      );

    if (!nextEquipment) return;

    setConfigurations((current) => {
      if (current[slug]) return current;

      return {
        ...current,
        [slug]:
          createDefaultConfiguration(
            nextEquipment
          ),
      };
    });

    setActiveSlug(slug);
    setView("front");
  }

  function updateConfiguration(
    updates: Partial<EquipmentConfiguration>
  ) {
    setConfigurations((current) => ({
      ...current,
      [equipment.slug]: {
        ...(
          current[equipment.slug] ??
          createDefaultConfiguration(equipment)
        ),
        ...updates,
      },
    }));
  }

  function updateDimension(
    id: string,
    value: number
  ) {
    setConfigurations((current) => {
      const previous =
        current[equipment.slug] ??
        createDefaultConfiguration(equipment);

      return {
        ...current,
        [equipment.slug]: {
          ...previous,
          dimensions: {
            ...previous.dimensions,
            [id]: value,
          },
        },
      };
    });
  }

  function resetConfiguration() {
    setConfigurations((current) => ({
      ...current,
      [equipment.slug]:
        createDefaultConfiguration(equipment),
    }));

    setView("front");
    setShowGuides(true);
  }

  function continueCustomization() {
    setDraft({
      ...configuration,
      dimensions: {
        ...configuration.dimensions,
      },
    });
  }

  return (
    <section
      id="custom-studio"
      className="
        overflow-hidden
        bg-field-green
        py-16
        text-white
        md:py-24
        xl:py-28
      "
    >
      <Container>
        {/* Introduction */}

        <div
          className="
            grid
            gap-6
            lg:grid-cols-[1.2fr_0.8fr]
            lg:items-end
            lg:gap-16
          "
        >
          <h2
            className="
              max-w-[850px]
              font-display
              text-[clamp(2.75rem,5.5vw,6rem)]
              font-normal
              leading-[1.04]
              tracking-[-0.04em]
            "
          >
            Built to your
            <br className="hidden sm:block" />
            {" "}specifications.
          </h2>

          <div
            className="
              max-w-[440px]
              lg:justify-self-end
            "
          >
            <p
              className="
                text-sm
                leading-[1.9]
                text-white/70
                md:text-base
              "
            >
              Every athlete approaches their
              pursuit differently. Explore
              equipment that can be configured
              around your preferred dimensions,
              materials and personal style.
            </p>

            <Link
              href="/custom-studio/"
              className="
                mt-5
                inline-block
                border-b
                border-field-brass
                pb-1
                font-interface
                text-base
                transition-colors
                hover:text-field-brass
              "
            >
              Discover Custom Studio
            </Link>
          </div>
        </div>

        {/* Equipment selection */}

        <div
          role="group"
          aria-label="Select equipment to customize"
          className="
            mt-10
            grid
            grid-cols-2
            border-l
            border-t
            border-white/20
            md:mt-14
            md:grid-cols-4
          "
        >
          {customEquipment.map((item) => {
            const active =
              item.slug === equipment.slug;

            return (
              <button
                key={item.slug}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  selectEquipment(item.slug)
                }
                className={cn(
                  `
                    min-h-[64px]
                    border-b
                    border-r
                    border-white/20
                    px-3
                    py-4
                    text-center
                    font-interface
                    text-sm
                    transition-colors
                    duration-300
                    sm:text-base
                    md:min-h-[76px]
                  `,
                  active
                    ? "bg-white text-field-green"
                    : "text-white/65 hover:bg-white/5 hover:text-white"
                )}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Main interactive workspace */}

        <div
          className="
            grid
            min-w-0
            border-x
            border-b
            border-white/20
            lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]
          "
        >
          {/* Drawing workspace */}

          <div
            style={{
              backgroundColor:
                equipment.background,
            }}
            className="
              relative
              flex
              min-w-0
              flex-col
              overflow-hidden
              transition-colors
              duration-500
            "
          >
            {/* Drawing toolbar */}

            <div
              className="
                relative
                z-10
                flex
                flex-wrap
                items-center
                justify-between
                gap-3
                border-b
                border-white/15
                px-4
                py-4
                sm:px-6
              "
            >
              <div
                role="group"
                aria-label="Equipment view"
                className="
                  inline-flex
                  border
                  border-white/20
                "
              >
                {(
                  ["front", "side"] as const
                ).map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={view === item}
                    onClick={() => setView(item)}
                    className={cn(
                      `
                        min-h-10
                        px-4
                        font-interface
                        text-xs
                        capitalize
                        transition-colors
                        sm:text-sm
                      `,
                      view === item
                        ? "bg-white text-field-green"
                        : "text-white/65 hover:text-white"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  aria-pressed={showGuides}
                  onClick={() =>
                    setShowGuides(
                      (current) => !current
                    )
                  }
                  className={cn(
                    `
                      font-interface
                      text-xs
                      transition-colors
                      sm:text-sm
                    `,
                    showGuides
                      ? "text-field-brass"
                      : "text-white/60"
                  )}
                >
                  Measurements
                </button>

                <button
                  type="button"
                  onClick={resetConfiguration}
                  aria-label="Reset customization"
                  title="Reset customization"
                  className="
                    flex
                    size-10
                    items-center
                    justify-center
                    border
                    border-white/20
                    transition-colors
                    hover:bg-white
                    hover:text-field-green
                  "
                >
                  <RotateCcw
                    size={16}
                    strokeWidth={1.5}
                  />
                </button>
              </div>
            </div>

            {/* Live SVG drawing */}

            <div
              className="
                flex
                h-[380px]
                min-w-0
                items-center
                justify-center
                overflow-hidden
                p-3
                sm:h-[500px]
                sm:p-6
                lg:h-[590px]
                xl:h-[650px]
              "
            >
              <div
                key={equipment.slug}
                className="
                  h-full
                  w-full
                  max-w-[700px]
                "
              >
                <Drawing
                  configuration={configuration}
                  view={view}
                  showGuides={showGuides}
                />
              </div>
            </div>

            {/* Workspace information */}

            <div
              className="
                mt-auto
                flex
                flex-wrap
                items-center
                justify-between
                gap-3
                border-t
                border-white/15
                px-5
                py-4
                font-mono
                text-[10px]
                uppercase
                tracking-[0.08em]
                text-white/45
                sm:px-6
              "
            >
              <span>
                GAMEON Custom Studio
              </span>

              <span>
                {view} elevation
              </span>
            </div>
          </div>

          {/* Customization controls */}

          <div
            className="
              min-w-0
              border-t
              border-white/20
              bg-field-green-deep
              p-5
              sm:p-8
              lg:border-l
              lg:border-t-0
              xl:p-10
            "
          >
            <h3
              className="
                font-display
                text-[clamp(2rem,3vw,3.25rem)]
                font-normal
                leading-[1.1]
                tracking-[-0.025em]
              "
            >
              {equipment.name}
            </h3>

            <p
              className="
                mt-3
                text-sm
                leading-[1.8]
                text-white/60
              "
            >
              {equipment.description}
            </p>

            {/* Dimensions */}

            <div
              className="
                mt-7
                space-y-6
                border-t
                border-white/15
                pt-7
              "
            >
              {previewDimensions.map(
                (dimension) => {
                  const value =
                    configuration.dimensions[
                      dimension.id
                    ] ??
                    dimension.defaultValue;

                  return (
                    <div key={dimension.id}>
                      <label
                        htmlFor={`preview-${equipment.slug}-${dimension.id}`}
                        className="
                          flex
                          items-center
                          justify-between
                          gap-3
                          font-interface
                          text-sm
                        "
                      >
                        <span>
                          {dimension.label}
                        </span>

                        <span
                          className="
                            font-mono
                            text-xs
                            text-field-brass
                            tabular-nums
                          "
                        >
                          {value} {dimension.unit}
                        </span>
                      </label>

                      <input
                        id={`preview-${equipment.slug}-${dimension.id}`}
                        type="range"
                        min={dimension.min}
                        max={dimension.max}
                        step={dimension.step}
                        value={value}
                        onChange={(event) =>
                          updateDimension(
                            dimension.id,
                            Number(
                              event.target.value
                            )
                          )
                        }
                        className="
                          mt-4
                          h-2
                          w-full
                          cursor-pointer
                          accent-[#B49A70]
                        "
                      />

                      <div
                        className="
                          mt-2
                          flex
                          justify-between
                          font-mono
                          text-[10px]
                          text-white/40
                        "
                      >
                        <span>
                          {dimension.min}
                          {" "}
                          {dimension.unit}
                        </span>

                        <span>
                          {dimension.max}
                          {" "}
                          {dimension.unit}
                        </span>
                      </div>
                    </div>
                  );
                }
              )}
            </div>

            {/* Material */}

            <div className="mt-7">
              <label
                htmlFor="preview-material"
                className="
                  mb-3
                  block
                  font-interface
                  text-sm
                "
              >
                Material
              </label>

              <select
                id="preview-material"
                value={configuration.material}
                onChange={(event) =>
                  updateConfiguration({
                    material: event.target.value,
                  })
                }
                className="
                  min-h-12
                  w-full
                  cursor-pointer
                  border
                  border-white/20
                  bg-field-green-deep
                  px-4
                  py-3
                  font-interface
                  text-sm
                  text-white
                  outline-none
                  focus:border-field-brass
                "
              >
                {equipment.materials.map(
                  (material) => (
                    <option
                      key={material.id}
                      value={material.id}
                    >
                      {material.name}
                    </option>
                  )
                )}
              </select>
            </div>

            {/* Profile */}

            {equipment.profiles.length > 0 && (
              <div className="mt-6">
                <label
                  htmlFor="preview-profile"
                  className="
                    mb-3
                    block
                    font-interface
                    text-sm
                  "
                >
                  Equipment profile
                </label>

                <select
                  id="preview-profile"
                  value={configuration.profile}
                  onChange={(event) =>
                    updateConfiguration({
                      profile: event.target.value,
                    })
                  }
                  className="
                    min-h-12
                    w-full
                    cursor-pointer
                    border
                    border-white/20
                    bg-field-green-deep
                    px-4
                    py-3
                    font-interface
                    text-sm
                    text-white
                    outline-none
                    focus:border-field-brass
                  "
                >
                  {equipment.profiles.map(
                    (profile) => (
                      <option
                        key={profile.id}
                        value={profile.id}
                      >
                        {profile.name}
                      </option>
                    )
                  )}
                </select>
              </div>
            )}

            {/* Colours */}

            <fieldset className="mt-6">
              <legend
                className="
                  font-interface
                  text-sm
                "
              >
                Colour
              </legend>

              <div
                className="
                  mt-4
                  flex
                  flex-wrap
                  gap-3
                "
              >
                {equipment.colours.map(
                  (colour) => {
                    const selected =
                      configuration.colour ===
                      colour.id;

                    return (
                      <button
                        key={colour.id}
                        type="button"
                        aria-label={colour.name}
                        aria-pressed={selected}
                        title={colour.name}
                        onClick={() =>
                          updateConfiguration({
                            colour: colour.id,
                          })
                        }
                        className={cn(
                          `
                            flex
                            size-11
                            items-center
                            justify-center
                            rounded-full
                            border
                            transition-colors
                          `,
                          selected
                            ? "border-field-brass"
                            : "border-white/20 hover:border-white/60"
                        )}
                      >
                        <span
                          style={{
                            backgroundColor:
                              colour.value,
                          }}
                          className="
                            size-8
                            rounded-full
                            border
                            border-white/15
                          "
                        />
                      </button>
                    );
                  }
                )}
              </div>

              <p
                className="
                  mt-3
                  text-xs
                  text-white/50
                "
              >
                {selectedColour?.name}
              </p>
            </fieldset>

            {/* Continue to full studio */}

            <div
              className="
                mt-8
                border-t
                border-white/15
                pt-7
              "
            >
              <Link
                href={`/custom-studio/${equipment.slug}/`}
                onClick={continueCustomization}
                className="
                  flex
                  min-h-14
                  w-full
                  items-center
                  justify-center
                  bg-white
                  px-5
                  py-4
                  text-center
                  font-interface
                  text-base
                  font-medium
                  text-field-green
                  transition-colors
                  duration-300
                  hover:bg-field-brass
                "
              >
                Continue customizing
              </Link>

              <p
                className="
                  mt-4
                  text-xs
                  leading-[1.8]
                  text-white/45
                "
              >
                Explore additional dimensions,
                personalization and specification
                export in the full studio.
                Illustrative configurations only;
                manufacturing feasibility and
                safety are not validated.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}