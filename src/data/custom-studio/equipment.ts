import { cricketBatDefinition } from "./cricket-bat";

import { cricketHelmetDefinition } from "./cricket-helmet";

import { tennisRacketDefinition } from "./tennis-racket";

import { backpackDefinition } from "./backpack";

import type {
  EquipmentDefinition,
  EquipmentConfiguration,
} from "@/types/customization";

export const customEquipment: EquipmentDefinition[] = [
  cricketBatDefinition,
  cricketHelmetDefinition,
  tennisRacketDefinition,
  backpackDefinition,
];

export function getEquipmentDefinition(
  slug: string
): EquipmentDefinition | undefined {
  return customEquipment.find(
    (equipment) => equipment.slug === slug
  );
}

export function createDefaultConfiguration(
  equipment: EquipmentDefinition
): EquipmentConfiguration {
  return {
    equipment: equipment.slug,

    dimensions: Object.fromEntries(
      equipment.dimensions.map((dimension) => [
        dimension.id,
        dimension.defaultValue,
      ])
    ),

    material:
      equipment.materials[0]?.id ?? "",

    colour:
      equipment.colours[0]?.id ?? "",

    profile:
      equipment.profiles.find(
        (profile) => profile.id === "balanced"
      )?.id ??
      equipment.profiles[0]?.id ??
      "",

    engraving: "",

    notes: "",
  };
}