export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  price?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  subcategory: string;

  price: number;
  originalPrice?: number;

  description: string;
  shortDescription: string;

  images: string[];
  imageReady: boolean;

  material: string;
  color: string;

  featured: boolean;
  inStock: boolean;

  variants: ProductVariant[];
  specifications: ProductSpecification[];

  engineeringHref?: string;
}