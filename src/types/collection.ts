export interface Collection {
  id: string;

  slug: string;

  name: string;

  headline: string;

  shortDescription: string;

  description: string;

  philosophy: string;

  image: string;

  imageReady: boolean;

  imageAlt: string;

  background: string;

  accent: string;

  categories: string[];

  productIds?: string[];

  principles: {
    title: string;
    description: string;
  }[];
}