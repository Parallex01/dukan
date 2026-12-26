import type {
  EquipmentDefinition,
} from "@/types/customization";

export const cricketBatDefinition: EquipmentDefinition = {
  slug: "cricket-bat",

  name: "Cricket Bat",

  description:
    "Configure a willow bat around your preferred dimensions, balance and playing style.",

  background: "#142820",

  accent: "#B49A70",

  dimensions: [
    {
      id: "length",
      label: "Overall length",
      unit: "cm",
      min: 65,
      max: 96.5,
      step: 0.5,
      defaultValue: 85,
      description:
        "The total length from the handle to the toe.",
    },

    {
      id: "bladeWidth",
      label: "Blade width",
      unit: "mm",
      min: 85,
      max: 108,
      step: 1,
      defaultValue: 106,
    },

    {
      id: "handleLength",
      label: "Handle length",
      unit: "cm",
      min: 20,
      max: 32,
      step: 0.5,
      defaultValue: 28,
    },

    {
      id: "edgeThickness",
      label: "Edge thickness",
      unit: "mm",
      min: 25,
      max: 40,
      step: 1,
      defaultValue: 36,
    },

    {
      id: "weight",
      label: "Target weight",
      unit: "g",
      min: 950,
      max: 1400,
      step: 10,
      defaultValue: 1180,
      description:
        "Preferred finished weight, subject to material and construction feasibility.",
    },
  ],

  materials: [
    {
      id: "english-willow",
      name: "English Willow",
      description:
        "Traditional willow with a light natural finish.",
      color: "#DFC69B",
    },

    {
      id: "kashmir-willow",
      name: "Kashmir Willow",
      description:
        "A denser willow with a warmer natural appearance.",
      color: "#C7A477",
    },

    {
      id: "premium-willow",
      name: "Selected English Willow",
      description:
        "A selected willow finish with prominent straight grain.",
      color: "#E8D4AF",
    },
  ],

  colours: [
    {
      id: "burgundy",
      name: "Oxblood Burgundy",
      value: "#501C29",
    },

    {
      id: "green",
      name: "Racing Green",
      value: "#142820",
    },

    {
      id: "black",
      name: "Carbon Black",
      value: "#171917",
    },

    {
      id: "white",
      name: "Classic White",
      value: "#F1F1ED",
    },

    {
      id: "navy",
      name: "Midnight Navy",
      value: "#243650",
    },
  ],

  profiles: [
    {
      id: "lightweight",
      name: "Lightweight",
      description:
        "A slimmer illustrative blade profile.",
    },

    {
      id: "balanced",
      name: "Balanced",
      description:
        "An evenly distributed blade profile.",
    },

    {
      id: "power",
      name: "Power",
      description:
        "A more pronounced central blade profile.",
    },
  ],

  personalization: {
    enabled: true,
    label: "Blade engraving",
    maxLength: 18,
  },
};