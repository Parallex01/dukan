export const designConfig = {
  colors: {
    background: "#FFFFFF",

    green: "#142820",
    greenDeep: "#0C1B14",
    greenLight: "#294638",

    burgundy: "#501C29",
    burgundyDeep: "#38121C",

    brass: "#B49A70",
    brassDark: "#806B48",

    black: "#171917",
    white: "#FFFFFF",

    offWhite: "#F6F7F6",
    silver: "#F2F3F2",

    surface: "#F6F7F6",
    muted: "#686F69",
    border: "#DCDEDC",

    accent: "#B49A70",
    leather: "#501C29",
  },

  breakpoints: {
    mobile: 480,
    tablet: 768,
    desktop: 1024,
    wide: 1440,
  },

  layout: {
    containerMax: 1680,
    containerNarrow: 1120,
    headerDesktop: 84,
    headerMobile: 68,
  },

  fonts: {
    display: "Bodoni Moda",
    interface: "Jost",
    body: "Manrope",
    mono: "IBM Plex Mono",
  },

  motion: {
    fast: 0.18,
    normal: 0.35,
    slow: 0.7,
    editorial: 1.2,
  },
} as const;