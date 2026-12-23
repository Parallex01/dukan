import { unsplash } from "./unsplash";

export const images = {
  hero: {
    home: "/images/hero/heritage-hero.png",
  },

  categories: {
    cricket: unsplash("photo-1531415074968-036ba1b575da", { width: 1400 }),

    football: unsplash(
      "photo-1517466787929-bc90951d0974",
      { width: 1200, height: 900 }
    ),

    basketball: unsplash(
      "photo-1546519638-68e109498ffc",
      { width: 1400 }
    ),

    tennis: unsplash(
      "photo-1595435934249-5df7ed86e1c0",
      { width: 1400 }
    ),

    badminton: unsplash("photo-1626224583764-f87db24ac4ea", { width: 1400 }),

    fitness: unsplash(
      "photo-1534438327276-14e5300c3a48",
      { width: 1400 }
    ),

    outdoor: unsplash(
      "photo-1551632811-561732d1e306",
      { width: 1600 }
    ),
  },

  outdoor: {
    hiking: unsplash(
      "photo-1551632811-561732d1e306",
      { width: 1800 }
    ),

    camping: unsplash(
      "photo-1478131143081-80f7f84ca84d",
      { width: 1400 }
    ),

    mountains: unsplash(
      "photo-1464822759023-fed622ff2c3b",
      { width: 1800 }
    ),

    forest: unsplash(
      "photo-1441974231531-c6227db76b6e",
      { width: 1600 }
    ),
  },

  activities: {
    match: unsplash(
      "photo-1574629810360-7efbbe195018",
      { width: 1400 }
    ),

    training: unsplash(
      "photo-1517836357463-d25dfeac3438",
      { width: 1400 }
    ),

    outdoor: unsplash(
      "photo-1551632811-561732d1e306",
      { width: 1400 }
    ),
  },

  collections: {
    heritage: unsplash("photo-1531415074968-036ba1b575da", { width: 1600 }),

    performance: unsplash(
      "photo-1517836357463-d25dfeac3438",
      { width: 1600 }
    ),

    expedition: unsplash(
      "photo-1464822759023-fed622ff2c3b",
      { width: 1600 }
    ),
  },

  about: {
    training: unsplash(
      "photo-1534438327276-14e5300c3a48",
      { width: 1600 }
    ),

    outdoor: unsplash(
      "photo-1441974231531-c6227db76b6e",
      { width: 1600 }
    ),
  },

  engineering: {
    cricketBall: {
      complete:
        "/images/cricket/anatomy/ball-complete.png",

      leatherLeft:
        "/images/cricket/anatomy/leather-left.png",

      leatherRight:
        "/images/cricket/anatomy/leather-right.png",

      seam:
        "/images/cricket/anatomy/seam.png",

      yarn:
        "/images/cricket/anatomy/yarn-layer.png",

      core:
        "/images/cricket/anatomy/cork-core.png",
    },
  },
} as const;
