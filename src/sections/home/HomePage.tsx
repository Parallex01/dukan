import Hero from "./Hero";

import SportsCategories from "./SportsCategories";

import FeaturedEquipment from "./FeaturedEquipment";

import CustomStudioPreview from "./CustomStudioPreview";

import OutdoorAdventure from "./OutdoorAdventure";

import ShopByActivity from "./ShopByActivity";

import BrandPhilosophy from "./BrandPhilosophy";

import HomeCollections from "./HomeCollections";

import HomeNewsletter from "./HomeNewsletter";

export default function HomePage() {
  return (
    <main
      id="main-content"
      className="
        min-w-0
        overflow-x-clip
        bg-white
      "
    >
      <Hero />

      <SportsCategories />

      <FeaturedEquipment />

      <CustomStudioPreview />

      <OutdoorAdventure />

      <ShopByActivity />

      <BrandPhilosophy />

      <HomeCollections />

      <HomeNewsletter />
    </main>
  );
}