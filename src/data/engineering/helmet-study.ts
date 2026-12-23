export type HelmetPartId =
  | "shell"
  | "peak"
  | "ventilation"
  | "padding"
  | "grille"
  | "strap";

export type HelmetView =
  | "exterior"
  | "section"
  | "exploded";

export interface HelmetPart {
  id: HelmetPartId;
  name: string;
  material: string;
  description: string;
}

export const helmetParts: HelmetPart[] = [
  {
    id: "shell",
    name: "Outer shell",
    material: "Moulded polymer or composite",
    description:
      "The outer shell forms the external structure of the helmet. Its curved geometry encloses the head, while its composition varies between manufacturers and helmet designs.",
  },
  {
    id: "peak",
    name: "Integrated peak",
    material: "Moulded shell material",
    description:
      "The projecting peak extends over the forehead and forms part of the helmet's external geometry. Its shape and relationship with the grille are important aspects of the overall design.",
  },
  {
    id: "ventilation",
    name: "Ventilation openings",
    material: "Integrated shell openings",
    description:
      "Openings positioned across the shell allow air to circulate. Their number, shape and arrangement depend on the construction of the helmet.",
  },
  {
    id: "padding",
    name: "Internal padding",
    material: "Energy-absorbing foam and textile",
    description:
      "Internal liners and comfort padding sit between the shell and the wearer. Different helmet designs use different foam structures, thicknesses and textile finishes.",
  },
  {
    id: "grille",
    name: "Face grille",
    material: "Steel or titanium alloy",
    description:
      "The face grille consists of shaped metal members attached to the helmet. Its geometry, spacing and mounting arrangement vary between models.",
  },
  {
    id: "strap",
    name: "Retention system",
    material: "Woven webbing and buckle",
    description:
      "The chin strap and fastening assembly help retain the helmet in its intended position. Adjustment and correct fitting depend on the manufacturer's instructions.",
  },
];

export const helmetViews: {
  id: HelmetView;
  label: string;
}[] = [
  {
    id: "exterior",
    label: "Exterior",
  },
  {
    id: "section",
    label: "Cross-section",
  },
  {
    id: "exploded",
    label: "Exploded view",
  },
];