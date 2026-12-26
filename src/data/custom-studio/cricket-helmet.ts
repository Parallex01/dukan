import type {
  EquipmentDefinition,
} from "@/types/customization";

export const cricketHelmetDefinition: EquipmentDefinition = {
  slug: "cricket-helmet",
  name: "Cricket Helmet",

  description:
    "Configure your preferred helmet fit, shell finish, grille and padding requirements.",

  background: "#171917",
  accent: "#B49A70",

  dimensions: [
    {
      id: "circumference",
      label: "Head circumference",
      unit: "cm",
      min: 48,
      max: 65,
      step: 0.5,
      defaultValue: 58,
    },
    {
      id: "shellWidth",
      label: "Requested shell width",
      unit: "mm",
      min: 170,
      max: 230,
      step: 1,
      defaultValue: 200,
    },
    {
      id: "padding",
      label: "Padding thickness",
      unit: "mm",
      min: 8,
      max: 25,
      step: 1,
      defaultValue: 15,
    },
    {
      id: "weight",
      label: "Target weight",
      unit: "g",
      min: 650,
      max: 1100,
      step: 10,
      defaultValue: 850,
    },
  ],

  materials: [
    {
      id: "fiberglass",
      name: "Fiberglass Composite",
      description:
        "Composite shell with a traditional finish.",
      color: "#777B78",
    },
    {
      id: "carbon",
      name: "Carbon Composite",
      description:
        "Carbon-inspired woven surface finish.",
      color: "#303530",
    },
    {
      id: "polycarbonate",
      name: "Polycarbonate",
      description:
        "Smooth molded polymer appearance.",
      color: "#A0A5A0",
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
      value: "#501C29",
    },
    {
      id: "navy",
      name: "Midnight Navy",
      value: "#243650",
    },
    {
      id: "black",
      name: "Carbon Black",
      value: "#252825",
    },
    {
      id: "white",
      name: "Classic White",
      value: "#F1F1ED",
    },
  ],

  profiles: [
    {
      id: "traditional",
      name: "Traditional",
      description:
        "Classic cricket helmet styling.",
    },
    {
      id: "performance",
      name: "Performance",
      description:
        "Contemporary shell styling with a sculpted finish.",
    },
  ],

  personalization: {
    enabled: true,
    label: "Personal identification",
    maxLength: 16,
  },
};