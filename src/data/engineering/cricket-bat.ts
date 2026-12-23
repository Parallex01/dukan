export const batParts = [
  {
    id: "handle",
    name: "The handle",
    material: "Cane and rubber",
    description:
      "The handle connects the player's grip to the blade. Traditional constructions combine cane with flexible inserts and an external textured grip.",
    y: 130,
    height: 150,
    centerY: 205,
  },
  {
    id: "shoulders",
    name: "The shoulders",
    material: "Willow",
    description:
      "The shoulders form the transition from the narrow handle into the wider blade, creating the characteristic silhouette of a cricket bat.",
    y: 280,
    height: 70,
    centerY: 315,
  },
  {
    id: "blade",
    name: "The willow blade",
    material: "English willow",
    description:
      "The blade forms the striking surface. Its grain, profile, thickness and distribution of material influence the characteristics of the bat.",
    y: 350,
    height: 220,
    centerY: 460,
  },
  {
    id: "sweet-spot",
    name: "The striking region",
    material: "Willow profile",
    description:
      "The illustrated striking region represents an area of interest within the blade. The actual sweet spot depends on the individual bat's geometry, mass distribution and construction.",
    y: 480,
    height: 100,
    centerY: 530,
  },
  {
    id: "toe",
    name: "The toe",
    material: "Willow",
    description:
      "The toe forms the lower end of the blade. Its shape and finish are important considerations in the construction and maintenance of a cricket bat.",
    y: 640,
    height: 45,
    centerY: 662,
  },
] as const;

export type BatPart = (typeof batParts)[number];

export type BatPartId = BatPart["id"];

export type BatView = "front" | "side";