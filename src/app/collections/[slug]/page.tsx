import type { Metadata } from "next";

import { notFound } from "next/navigation";

import CollectionPage from
  "@/sections/collection/CollectionPage";

import {
  collections,
  getCollectionBySlug,
} from "@/data/collections";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map(
    (collection) => ({
      slug: collection.slug,
    })
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const collection =
    getCollectionBySlug(slug);

  if (!collection) {
    return {
      title: "Collection not found",
    };
  }

  return {
    title: collection.name,

    description:
      collection.shortDescription,

    openGraph: {
      title:
        `${collection.name} | FIELDWORK`,

      description:
        collection.shortDescription,

      ...(collection.imageReady &&
      collection.image
        ? {
            images: [
              {
                url: collection.image,

                alt: collection.imageAlt,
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

  const collection =
    getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  return (
    <CollectionPage
      collection={collection}
    />
  );
}