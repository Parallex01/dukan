"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import type {
  EquipmentSlug,
  EquipmentConfiguration,
  SavedConfiguration,
} from "@/types/customization";

interface CustomStudioStore {
  drafts: Partial<
    Record<EquipmentSlug, EquipmentConfiguration>
  >;

  savedConfigurations: SavedConfiguration[];

  setDraft: (
    configuration: EquipmentConfiguration
  ) => void;

  removeDraft: (
    equipment: EquipmentSlug
  ) => void;

  saveConfiguration: (
    name: string,
    configuration: EquipmentConfiguration
  ) => void;

  removeConfiguration: (
    id: string
  ) => void;

  clearSavedConfigurations: () => void;
}

export const useCustomStudioStore =
  create<CustomStudioStore>()(
    persist(
      (set) => ({
        drafts: {},

        savedConfigurations: [],

        setDraft: (configuration) =>
          set((state) => ({
            drafts: {
              ...state.drafts,

              [configuration.equipment]:
                configuration,
            },
          })),

        removeDraft: (equipment) =>
          set((state) => {
            const drafts = {
              ...state.drafts,
            };

            delete drafts[equipment];

            return { drafts };
          }),

        saveConfiguration: (
          name,
          configuration
        ) =>
          set((state) => ({
            savedConfigurations: [
              {
                id: crypto.randomUUID(),

                name,

                createdAt:
                  new Date().toISOString(),

                configuration: {
                  ...configuration,

                  dimensions: {
                    ...configuration.dimensions,
                  },
                },
              },

              ...state.savedConfigurations,
            ],
          })),

        removeConfiguration: (id) =>
          set((state) => ({
            savedConfigurations:
              state.savedConfigurations.filter(
                (item) => item.id !== id
              ),
          })),

        clearSavedConfigurations: () =>
          set({
            savedConfigurations: [],
          }),
      }),

      {
        name: "gameon-custom-studio-v1",
      }
    )
  );