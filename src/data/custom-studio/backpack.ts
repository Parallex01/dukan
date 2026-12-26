import type {
  EquipmentDefinition,
} from "@/types/customization";

export const backpackDefinition: EquipmentDefinition = {
  slug: "backpack",

  name: "Expedition Backpack",

  description:
    "Configure carrying capacity, torso fit, storage layout and material preferences.",

  background: "#35443B",
  accent: "#B49A70",

  dimensions: [
    {
      id: "capacity",
      label: "Target capacity",
      unit: "L",
      min: 20,
      max: 80,
      step: 5,
      defaultValue: 45,
    },
    {
      id: "torsoLength",
      label: "Torso length",
      unit: "cm",
      min: 38,
      max: 60,
      step: 1,
      defaultValue: 48,
    },
    {
      id: "width",
      label: "Pack width",
      unit: "cm",
      min: 24,
      max: 42,
      step: 1,
      defaultValue: 32,
    },
    {
      id: "depth",
      label: "Pack depth",
      unit: "cm",
      min: 15,
      max: 35,
      step: 1,
      defaultValue: 24,
    },
    {
      id: "pockets",
      label: "External pockets",
      unit: "",
      min: 1,
      max: 5,
      step: 1,
      defaultValue: 3,
    },
  ],

  materials: [
    {
      id: "ripstop",
      name: "Ripstop Nylon",
      description:
        "Grid-woven fabric appearance.",
      color: "#68756B",
    },
    {
      id: "canvas",
      name: "Heavyweight Canvas",
      description:
        "Traditional textured fabric finish.",
      color: "#9D8C70",
    },
    {
      id: "polyester",
      name: "Technical Polyester",
      description:
        "Smooth technical fabric appearance.",
      color: "#5C655E",
    },
  ],

  colours: [
    {
      id: "green",
      name: "Forest Green",
      value: "#435A46",
    },
    {
      id: "black",
      name: "Carbon Black",
      value: "#242824",
    },
    {
      id: "burgundy",
      name: "Oxblood Burgundy",
      value: "#501C29",
    },
    {
      id: "navy",
      name: "Midnight Navy",
      value: "#243650",
    },
    {
      id: "khaki",
      name: "Expedition Khaki",
      value: "#A39270",
    },
  ],

  profiles: [
    {
      id: "daypack",
      name: "Daypack",
      description:
        "Compact storage configuration.",
    },
    {
      id: "trekking",
      name: "Trekking",
      description:
        "Extended carrying and support layout.",
    },
    {
      id: "expedition",
      name: "Expedition",
      description:
        "Additional compression and support straps.",
    },
  ],

  personalization: {
    enabled: true,
    label: "Personal identification patch",
    maxLength: 18,
  },
};