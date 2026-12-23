import type { Category } from "@/data/categories";

import {
  sportsGrounds,
  type SportId,
} from "@/data/sports-grounds";

interface CategoryExperience {
  sportId: SportId;
  headline: string;
  introduction: string;
  editorialTitle: string;
  editorialDescription: string;
  background: string;
  accent: string;
  activities: string[];
}

export const categoryExperiences: Record<
  Category["slug"],
  CategoryExperience
> = {
  cricket: {
    sportId: "cricket",

    headline: "For the love of cricket.",

    introduction:
      "From early morning practice to the final delivery, explore equipment shaped around the traditions and demands of the game.",

    editorialTitle:
      "The craftsmanship behind every innings.",

    editorialDescription:
      "Discover how willow grain, leather construction and protective equipment come together. Explore the geometry and materials behind the game through our interactive craftsmanship studios.",

    background: "#142820",
    accent: "#D9C7A4",

    activities: [
      "Batting",
      "Bowling",
      "Fielding",
      "Match preparation",
    ],
  },

  football: {
    sportId: "football",

    headline: "Made for the beautiful game.",

    introduction:
      "From the training ground to the matchday pitch, discover football equipment for movement, control and competition.",

    editorialTitle:
      "The game begins long before kick-off.",

    editorialDescription:
      "Explore the equipment that accompanies every training session, every pass and every moment on the pitch. Discover footwear, footballs and goalkeeping essentials.",

    background: "#172E21",
    accent: "#D9E4D9",

    activities: [
      "Match play",
      "Footwork",
      "Goalkeeping",
      "Team training",
    ],
  },

  basketball: {
    sportId: "basketball",

    headline: "Make the court your own.",

    introduction:
      "Equipment for the hours spent developing your shot, finding your rhythm and moving with confidence across the court.",

    editorialTitle:
      "Every possession begins with preparation.",

    editorialDescription:
      "Discover court footwear, basketballs, training apparel and equipment storage for the routines that shape your game.",

    background: "#35291F",
    accent: "#E8C9A1",

    activities: [
      "Shooting",
      "Ball handling",
      "Court training",
      "Match play",
    ],
  },

  tennis: {
    sportId: "tennis",

    headline: "Find your rhythm on court.",

    introduction:
      "From the opening serve to the final rally, explore rackets, footwear and court essentials for every part of your game.",

    editorialTitle:
      "Precision is built through practice.",

    editorialDescription:
      "Discover the materials, proportions and equipment choices that accompany your time on court, from racket construction to everyday training essentials.",

    background: "#38121C",
    accent: "#DCC6AD",

    activities: [
      "Serving",
      "Baseline play",
      "Net play",
      "Court practice",
    ],
  },

  badminton: {
    sportId: "badminton",

    headline: "Precision in every movement.",

    introduction:
      "Discover equipment for fast exchanges, controlled movement and the concentration that defines every rally.",

    editorialTitle:
      "Movement, timing and control.",

    editorialDescription:
      "Explore lightweight racket designs, feather shuttlecocks, indoor footwear and equipment bags for your next session on court.",

    background: "#1C3038",
    accent: "#CADDE0",

    activities: [
      "Singles",
      "Doubles",
      "Footwork",
      "Racket practice",
    ],
  },

  fitness: {
    sportId: "fitness",

    headline: "Build strength through practice.",

    introduction:
      "Discover training equipment for developing strength, improving mobility and creating a consistent exercise routine.",

    editorialTitle:
      "Progress begins with showing up.",

    editorialDescription:
      "Build your training environment with thoughtfully selected weights, resistance equipment and everyday conditioning essentials.",

    background: "#242824",
    accent: "#D0D3CA",

    activities: [
      "Strength training",
      "Conditioning",
      "Mobility",
      "Recovery",
    ],
  },

  "outdoor-adventure": {
    sportId: "outdoor",

    headline: "Beyond the familiar.",

    introduction:
      "Explore equipment for changing landscapes, open trails and the journeys that take you beyond your everyday surroundings.",

    editorialTitle:
      "The journey is worth preparing for.",

    editorialDescription:
      "Discover outdoor equipment for carrying, walking, camping and exploring. From structured backpacks to trekking accessories, prepare for your next adventure.",

    background: "#29382B",
    accent: "#D6C39E",

    activities: [
      "Hiking",
      "Trekking",
      "Camping",
      "Exploration",
    ],
  },
};

export function getCategoryExperience(
  slug: Category["slug"]
) {
  return categoryExperiences[slug];
}

export function getCategoryGround(
  slug: Category["slug"]
) {
  const experience = getCategoryExperience(slug);

  return sportsGrounds.find(
    (sport) => sport.id === experience.sportId
  );
}