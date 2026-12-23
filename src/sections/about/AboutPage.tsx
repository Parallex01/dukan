import AboutHero from "./AboutHero";

import BrandStory from "./BrandStory";

import MaterialPhilosophy from
  "./MaterialPhilosophy";

import OurApproach from "./OurApproach";

import AboutClosing from "./AboutClosing";

export default function AboutPage() {
  return (
    <main
      id="main-content"
      className="
        min-w-0
        bg-white
      "
    >
      <AboutHero />

      <BrandStory />

      <MaterialPhilosophy />

      <OurApproach />

      <AboutClosing />
    </main>
  );
}