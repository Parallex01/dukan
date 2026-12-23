import type { Metadata } from "next";

import { notFound } from "next/navigation";

import ProductPage from
  "@/sections/product/ProductPage";

import {
  products,
  getProductBySlug,
} from "@/data/products";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product not found",
    };
  }

  return {
    title: product.name,

    description: product.shortDescription,

    openGraph: {
      title: `${product.name} | FIELDWORK`,

      description: product.shortDescription,

      ...(product.imageReady &&
      product.images[0]
        ? {
            images: [
              {
                url: product.images[0],
                alt: product.name,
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

  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductPage product={product} />;
}