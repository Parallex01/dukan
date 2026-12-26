import type { Metadata } from "next";

import AboutPage from
  "@/sections/about/AboutPage";

import { aboutContent } from "@/data/about";

export const metadata: Metadata = {
  title: "Our Story",

  description:
    "Discover the philosophy behind GAMEON, our approach to sporting culture, materials, craftsmanship and outdoor exploration.",

  openGraph: {
    title: "Our Story | GAMEON",

    description:
      "For the love of the game. Discover the thinking behind GAMEON.",

    ...(aboutContent.hero.image
      ? {
          images: [
            {
              url: aboutContent.hero.image,

              alt: aboutContent.hero.imageAlt,
            },
          ],
        }
      : {}),
  },
};

export default function Page() {
  return <AboutPage />;
}