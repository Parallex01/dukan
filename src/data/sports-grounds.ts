export type SportId =
  | "cricket"
  | "football"
  | "basketball"
  | "tennis"
  | "badminton"
  | "fitness"
  | "outdoor";

export interface SportGround {
  id: SportId;
  name: string;
  title: string;
  description: string;
  drawingName: string;
  href: string;
  background: string;
  surface: string;
  lineColor: string;
  equipment: string[];
}

export const sportsGrounds: SportGround[] = [
  {
    id: "cricket",
    name: "Cricket",
    title: "Every innings begins here.",
    description:
      "From the first delivery to the final boundary, discover equipment for every part of the game.",
    drawingName: "Cricket ground",
    href: "/categories/cricket/",
    background: "#142820",
    surface: "#203B2B",
    lineColor: "#D9C7A4",
    equipment: [
      "Cricket bats",
      "Cricket balls",
      "Helmets",
      "Protective equipment",
    ],
  },
  {
    id: "football",
    name: "Football",
    title: "For the beautiful game.",
    description:
      "Equipment for the training pitch, competitive matches and everything in between.",
    drawingName: "Football pitch",
    href: "/categories/football/",
    background: "#172E21",
    surface: "#31583A",
    lineColor: "#E8EDE2",
    equipment: [
      "Footballs",
      "Training equipment",
      "Goalkeeping",
      "Accessories",
    ],
  },
  {
    id: "basketball",
    name: "Basketball",
    title: "Own your court.",
    description:
      "Discover equipment for developing your technique, finding your rhythm and competing on the court.",
    drawingName: "Basketball court",
    href: "/categories/basketball/",
    background: "#35291F",
    surface: "#986D43",
    lineColor: "#F5E5CD",
    equipment: [
      "Basketballs",
      "Training accessories",
      "Hoops",
      "Court equipment",
    ],
  },
  {
    id: "tennis",
    name: "Tennis",
    title: "Find your rhythm.",
    description:
      "Explore rackets, balls and court essentials for practice and competitive play.",
    drawingName: "Tennis court",
    href: "/categories/tennis/",
    background: "#263C36",
    surface: "#456B58",
    lineColor: "#F0EDE2",
    equipment: [
      "Tennis rackets",
      "Tennis balls",
      "Grips",
      "Accessories",
    ],
  },
  {
    id: "badminton",
    name: "Badminton",
    title: "Precision in every movement.",
    description:
      "Equipment for controlled movement, accurate placement and fast exchanges across the net.",
    drawingName: "Badminton court",
    href: "/categories/badminton/",
    background: "#1C3038",
    surface: "#365C65",
    lineColor: "#E8EDE7",
    equipment: [
      "Badminton rackets",
      "Shuttlecocks",
      "Grips",
      "Court accessories",
    ],
  },
  {
    id: "fitness",
    name: "Fitness",
    title: "Progress through practice.",
    description:
      "Build your training environment with equipment for strength, mobility and conditioning.",
    drawingName: "Training facility",
    href: "/categories/fitness/",
    background: "#242824",
    surface: "#414940",
    lineColor: "#CFC9B8",
    equipment: [
      "Strength equipment",
      "Resistance bands",
      "Training mats",
      "Conditioning equipment",
    ],
  },
  {
    id: "outdoor",
    name: "Outdoor Adventure",
    title: "Beyond the familiar.",
    description:
      "Discover equipment for mountain trails, campsites and journeys beyond the playing field.",
    drawingName: "Expedition terrain",
    href: "/categories/outdoor-adventure/",
    background: "#29382B",
    surface: "#40533B",
    lineColor: "#D6C39E",
    equipment: [
      "Backpacks",
      "Camping equipment",
      "Hiking accessories",
      "Outdoor essentials",
    ],
  },
];