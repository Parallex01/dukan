import type { Metadata } from "next";

import CategoriesPage from
  "@/sections/category/CategoriesPage";

export const metadata: Metadata = {
  title: "Sports & Activities",

  description:
    "Explore cricket, football, tennis, basketball, badminton, fitness and outdoor adventure equipment at FIELDWORK.",

  openGraph: {
    title: "Sports & Activities | FIELDWORK",

    description:
      "Find your pursuit across grounds, courts, training spaces and open landscapes.",
  },
};

export default function Page() {
  return <CategoriesPage />;
}