import type { Metadata } from "next";

import { notFound } from "next/navigation";

import CategoryPage from
  "@/sections/category/CategoryPage";

import {
  categories,
  getCategoryBySlug,
} from "@/data/categories";

import {
  getCategoryExperience,
} from "@/data/category-experiences";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category not found",
    };
  }

  const experience = getCategoryExperience(
    category.slug
  );

  return {
    title: `${category.name} Equipment`,

    description: experience.introduction,

    openGraph: {
      title: `${category.name} Equipment | FIELDWORK`,

      description: experience.introduction,

      ...(category.imageReady
        ? {
            images: [
              {
                url: category.image,
                alt: category.name,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function Page({
  params,
}: PageProps) {
  const { slug } = await params;

  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return <CategoryPage category={category} />;
}