"use client";

import {
  useEffect,
  useState,
} from "react";

import { RotateCcw } from "lucide-react";

import Container from "@/components/ui/Container";

import StudioViewport from
  "@/components/custom-studio/StudioViewport";

import DimensionControls from
  "@/components/custom-studio/DimensionControls";

import MaterialSelector from
  "@/components/custom-studio/MaterialSelector";

import ColourSelector from
  "@/components/custom-studio/ColourSelector";

import Personalization from
  "@/components/custom-studio/Personalization";

import ConfigurationSummary from
  "@/components/custom-studio/ConfigurationSummary";

import EquipmentSelector from
  "@/components/custom-studio/EquipmentSelector";

import {
  createDefaultConfiguration,
} from "@/data/custom-studio/equipment";

import {
  useCustomStudioStore,
} from "@/stores/custom-studio.store";

import { cn } from "@/lib/utils";

import type {
  EquipmentDefinition,
  EquipmentConfiguration,
} from "@/types/customization";

interface EquipmentConfiguratorProps {
  equipment: EquipmentDefinition;
}

function ConfiguratorWorkspace({
  equipment,
}: EquipmentConfiguratorProps) {
  const [configuration, setConfiguration] =
    useState<EquipmentConfiguration>(() =>
      createDefaultConfiguration(equipment)
    );

  const [ready, setReady] =
    useState(false);

  const [confirmReset, setConfirmReset] =
    useState(false);

  const [viewportKey, setViewportKey] =
    useState(0);

  const setDraft = useCustomStudioStore(
    (state) => state.setDraft
  );

  /* Restore saved draft after hydration */

  useEffect(() => {
    let active = true;

    function restoreDraft() {
      if (!active) return;

      const draft =
        useCustomStudioStore.getState()
          .drafts[equipment.slug];

      const defaults =
        createDefaultConfiguration(equipment);

      if (draft) {
        setConfiguration({
          ...defaults,
          ...draft,

          dimensions: {
            ...defaults.dimensions,
            ...draft.dimensions,
          },
        });
      }

      setReady(true);
    }

    if (
      useCustomStudioStore.persist.hasHydrated()
    ) {
      restoreDraft();

      return () => {
        active = false;
      };
    }

    const unsubscribe =
      useCustomStudioStore.persist
        .onFinishHydration(restoreDraft);

    return () => {
      active = false;
      unsubscribe();
    };
  }, [equipment]);

  /* Automatically save draft */

  useEffect(() => {
    if (!ready) return;

    const timer = window.setTimeout(
      () => setDraft(configuration),
      250
    );

    return () =>
      window.clearTimeout(timer);
  }, [configuration, ready, setDraft]);

  function updateDimension(
    id: string,
    value: number
  ) {
    setConfiguration((current) => ({
      ...current,

      dimensions: {
        ...current.dimensions,
        [id]: value,
      },
    }));
  }

  function updateConfiguration(
    patch: Partial<EquipmentConfiguration>
  ) {
    setConfiguration((current) => ({
      ...current,
      ...patch,
    }));
  }

  function resetConfiguration() {
    setConfiguration(
      createDefaultConfiguration(equipment)
    );

    setViewportKey(
      (current) => current + 1
    );

    setConfirmReset(false);
  }

  function loadConfiguration(
    saved: EquipmentConfiguration
  ) {
    if (
      saved.equipment !== equipment.slug
    ) {
      return;
    }

    setConfiguration({
      ...saved,

      dimensions: {
        ...saved.dimensions,
      },
    });

    setViewportKey(
      (current) => current + 1
    );
  }

  const selectedMaterial =
    equipment.materials.find(
      (item) =>
        item.id === configuration.material
    );

  const selectedProfile =
    equipment.profiles.find(
      (item) =>
        item.id === configuration.profile
    );

  const selectedColour =
    equipment.colours.find(
      (item) =>
        item.id === configuration.colour
    );

  if (!ready) {
    return (
      <section
        className="
          min-h-[450px] bg-white py-20
        "
      >
        <Container>
          <p className="text-field-muted">
            Preparing your equipment studio...
          </p>
        </Container>
      </section>
    );
  }

  return (
    <>
      <section
        id="equipment-configurator"
        className="
          scroll-mt-40 bg-white
          py-12 text-field-green
          lg:py-20
        "
      >
        <Container>
          <div
            className="
              mb-8 flex flex-wrap
              items-end justify-between
              gap-5
            "
          >
            <div>
              <h2
                className="
                  font-display
                  text-[clamp(2.5rem,4vw,4.5rem)]
                  leading-none
                "
              >
                Your custom{" "}
                {equipment.name.toLowerCase()}.
              </h2>

              <p
                className="
                  mt-4 max-w-xl
                  text-sm leading-relaxed
                  text-field-muted
                "
              >
                Adjust the specifications
                and inspect your equipment
                as it takes shape.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setConfirmReset(true)
              }
              className="
                flex items-center gap-2
                border border-field-border
                px-5 py-3
                font-interface text-sm
                transition-colors
                hover:border-field-green
              "
            >
              <RotateCcw size={16} />

              Reset configuration
            </button>
          </div>

          {confirmReset && (
            <div
              className="
                mb-7 flex flex-wrap
                items-center justify-between
                gap-4 border
                border-field-border p-5
              "
            >
              <p className="text-sm">
                Reset the current configuration
                to its original specifications?
                Saved designs will remain available.
              </p>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setConfirmReset(false)
                  }
                  className="
                    border border-field-border
                    px-5 py-2 text-sm
                  "
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={resetConfiguration}
                  className="
                    bg-field-burgundy
                    px-5 py-2 text-sm
                    text-white
                  "
                >
                  Reset
                </button>
              </div>
            </div>
          )}

          <div
            className="
              grid min-w-0 items-start
              gap-10
              lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]
              lg:gap-12
              xl:gap-16
            "
          >
            {/* Equipment drawing */}

            <div
              className="
                min-w-0
                lg:sticky lg:top-[155px]
              "
            >
              <StudioViewport
                key={viewportKey}
                equipment={equipment}
                configuration={configuration}
              />

              {/* Live specification strip */}

              <div
                className="
                  grid grid-cols-3
                  border-x border-b
                  border-field-border
                "
              >
                {equipment.dimensions
                  .slice(0, 3)
                  .map((dimension, index) => (
                    <div
                      key={dimension.id}
                      className={cn(
                        "min-w-0 p-3 sm:p-5",

                        index > 0 &&
                          "border-l border-field-border"
                      )}
                    >
                      <p
                        className="
                          text-[11px]
                          text-field-muted
                          sm:text-xs
                        "
                      >
                        {dimension.label}
                      </p>

                      <p
                        className="
                          mt-2 font-interface
                          text-lg font-medium
                          sm:text-2xl
                        "
                      >
                        {
                          configuration.dimensions[
                            dimension.id
                          ]
                        }

                        <span
                          className="
                            ml-1 text-xs
                            font-normal
                          "
                        >
                          {dimension.unit}
                        </span>
                      </p>
                    </div>
                  ))}
              </div>

              <div
                className="
                  mt-5 flex flex-wrap
                  gap-x-5 gap-y-2
                  font-interface text-sm
                  text-field-muted
                "
              >
                <span>
                  {selectedMaterial?.name}
                </span>

                <span>
                  {selectedProfile?.name}
                </span>

                <span>
                  {selectedColour?.name}
                </span>
              </div>

              <p
                className="
                  mt-3 text-xs
                  leading-relaxed
                  text-field-muted
                "
              >
                Illustrative equipment preview.
                Dimensions are not manufacturing
                tolerances.
              </p>
            </div>

            {/* Configuration panel */}

            <div className="min-w-0">
              <DimensionControls
                definitions={equipment.dimensions}
                values={configuration.dimensions}
                onChange={updateDimension}
              />

              {/* Profile selector */}

              {equipment.profiles.length > 0 && (
                <section
                  className="
                    border-b
                    border-field-border
                    py-8
                  "
                >
                  <h3
                    className="
                      font-display text-3xl
                    "
                  >
                    Equipment profile
                  </h3>

                  <p
                    className="
                      mt-2 text-sm
                      leading-relaxed
                      text-field-muted
                    "
                  >
                    Choose the construction
                    profile suited to your
                    preferences.
                  </p>

                  <div
                    role="group"
                    aria-label="Equipment profile"
                    className="
                      mt-6 space-y-3
                    "
                  >
                    {equipment.profiles.map(
                      (profile) => {
                        const active =
                          configuration.profile ===
                          profile.id;

                        return (
                          <button
                            key={profile.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() =>
                              updateConfiguration({
                                profile: profile.id,
                              })
                            }
                            className={cn(
                              `
                                flex w-full
                                items-center
                                justify-between
                                gap-4 border
                                p-4 text-left
                                transition-colors
                              `,
                              active
                                ? "border-field-green bg-field-green/[0.035]"
                                : "border-field-border hover:border-field-green"
                            )}
                          >
                            <div>
                              <p
                                className="
                                  font-interface
                                  font-medium
                                "
                              >
                                {profile.name}
                              </p>

                              <p
                                className="
                                  mt-2 text-xs
                                  leading-relaxed
                                  text-field-muted
                                "
                              >
                                {profile.description}
                              </p>
                            </div>

                            <span
                              aria-hidden="true"
                              className={cn(
                                `
                                  flex size-5
                                  shrink-0
                                  items-center
                                  justify-center
                                  rounded-full
                                  border
                                `,
                                active
                                  ? "border-field-green"
                                  : "border-field-border"
                              )}
                            >
                              {active && (
                                <span
                                  className="
                                    size-2.5
                                    rounded-full
                                    bg-field-green
                                  "
                                />
                              )}
                            </span>
                          </button>
                        );
                      }
                    )}
                  </div>
                </section>
              )}

              <MaterialSelector
                materials={equipment.materials}
                selected={configuration.material}
                onChange={(material) =>
                  updateConfiguration({
                    material,
                  })
                }
              />

              <ColourSelector
                colours={equipment.colours}
                selected={configuration.colour}
                label={
                  equipment.slug === "cricket-bat"
                    ? "Grip colour"
                    : "Equipment colour"
                }
                onChange={(colour) =>
                  updateConfiguration({
                    colour,
                  })
                }
              />

              <Personalization
                enabled={
                  equipment.personalization.enabled
                }
                label={
                  equipment.personalization.label
                }
                maxLength={
                  equipment.personalization.maxLength
                }
                engraving={configuration.engraving}
                notes={configuration.notes}
                onEngravingChange={(engraving) =>
                  updateConfiguration({
                    engraving,
                  })
                }
                onNotesChange={(notes) =>
                  updateConfiguration({
                    notes,
                  })
                }
              />

              <ConfigurationSummary
                equipment={equipment}
                configuration={configuration}
                onLoad={loadConfiguration}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Other equipment studios */}

      <section
        className="
          border-t border-field-border
          bg-white py-16 lg:py-24
        "
      >
        <Container>
          <h2
            className="
              font-display
              text-[clamp(2.5rem,4vw,4rem)]
              text-field-green
            "
          >
            Explore the studios.
          </h2>

          <div className="mt-9">
            <EquipmentSelector
              active={equipment.slug}
            />
          </div>
        </Container>
      </section>
    </>
  );
}

export default function EquipmentConfigurator({
  equipment,
}: EquipmentConfiguratorProps) {
  return (
    <ConfiguratorWorkspace
      key={equipment.slug}
      equipment={equipment}
    />
  );
}