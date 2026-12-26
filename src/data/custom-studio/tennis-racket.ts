import type {
  EquipmentDefinition,
} from "@/types/customization";

export const tennisRacketDefinition: EquipmentDefinition = {
  slug: "tennis-racket",

  name: "Tennis Racket",

  description:
    "Configure frame geometry, grip dimensions, string preferences and finish.",

  background: "#501C29",
  accent: "#B49A70",

  dimensions: [
    {
      id: "length",
      label: "Overall length",
      unit: "in",
      min: 25,
      max: 29,
      step: 0.25,
      defaultValue: 27,
    },
    {
      id: "headSize",
      label: "Head size",
      unit: "in²",
      min: 90,
      max: 115,
      step: 1,
      defaultValue: 100,
    },
    {
      id: "gripSize",
      label: "Grip circumference",
      unit: "in",
      min: 4,
      max: 4.75,
      step: 0.125,
      defaultValue: 4.375,
    },
    {
      id: "beamWidth",
      label: "Frame thickness",
      unit: "mm",
      min: 18,
      max: 30,
      step: 1,
      defaultValue: 23,
    },
    {
      id: "tension",
      label: "Requested string tension",
      unit: "lbs",
      min: 40,
      max: 65,
      step: 1,
      defaultValue: 52,
    },
    {
      id: "weight",
      label: "Target weight",
      unit: "g",
      min: 250,
      max: 350,
      step: 5,
      defaultValue: 300,
    },
  ],

  materials: [
    {
      id: "graphite",
      name: "Graphite Composite",
      description:
        "Traditional composite frame construction.",
      color: "#424842",
    },
    {
      id: "carbon",
      name: "Carbon Fiber",
      description:
        "Woven carbon-inspired finish.",
      color: "#252925",
    },
    {
      id: "aluminium",
      name: "Aluminium Alloy",
      description:
        "Metallic frame appearance.",
      color: "#A4ABA6",
    },
  ],

  colours: [
    {
      id: "green",
      name: "Racing Green",
      value: "#294638",
    },
    {
      id: "burgundy",
      name: "Oxblood Burgundy",
      value: "#762E40",
    },
    {
      id: "black",
      name: "Carbon Black",
      value: "#202420",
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
      id: "control",
      name: "Control",
      description:
        "Traditional oval frame styling.",
    },
    {
      id: "balanced",
      name: "Balanced",
      description:
        "Versatile frame geometry.",
    },
    {
      id: "power",
      name: "Power",
      description:
        "Broader illustrative frame geometry.",
    },
  ],

  personalization: {
    enabled: true,
    label: "Frame personalization",
    maxLength: 16,
  },
};