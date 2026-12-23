"use client";

import {
  useCallback,
  useMemo,
  useState,
} from "react";

import type { Product } from "@/types/product";

export type ProductSort =
  | "featured"
  | "price-low"
  | "price-high"
  | "name-asc"
  | "name-desc";

export interface ProductFilters {
  category: string;
  search: string;
  subcategories: string[];
  maxPrice: number;
  inStockOnly: boolean;
  sort: ProductSort;
}

export const PRODUCT_PRICE_LIMIT = 25000;

export const defaultProductFilters: ProductFilters = {
  category: "all",
  search: "",
  subcategories: [],
  maxPrice: PRODUCT_PRICE_LIMIT,
  inStockOnly: false,
  sort: "featured",
};

export function useProductFilters(
  products: Product[],
  initialFilters: Partial<ProductFilters> = {}
) {
  const [filters, setFilters] =
    useState<ProductFilters>(() => ({
      ...defaultProductFilters,
      ...initialFilters,
    }));

  const setCategory = useCallback(
    (category: string) => {
      setFilters((previous) => ({
        ...previous,
        category,
        subcategories: [],
      }));
    },
    []
  );

  const setSearch = useCallback(
    (search: string) => {
      setFilters((previous) => ({
        ...previous,
        search,
      }));
    },
    []
  );

  const toggleSubcategory = useCallback(
    (subcategory: string) => {
      setFilters((previous) => ({
        ...previous,
        subcategories:
          previous.subcategories.includes(subcategory)
            ? previous.subcategories.filter(
                (item) => item !== subcategory
              )
            : [
                ...previous.subcategories,
                subcategory,
              ],
      }));
    },
    []
  );

  const setMaxPrice = useCallback(
    (maxPrice: number) => {
      setFilters((previous) => ({
        ...previous,
        maxPrice,
      }));
    },
    []
  );

  const setInStockOnly = useCallback(
    (inStockOnly: boolean) => {
      setFilters((previous) => ({
        ...previous,
        inStockOnly,
      }));
    },
    []
  );

  const setSort = useCallback(
    (sort: ProductSort) => {
      setFilters((previous) => ({
        ...previous,
        sort,
      }));
    },
    []
  );

  const resetFilters = useCallback(() => {
    setFilters({
      ...defaultProductFilters,
    });
  }, []);

  const subcategories = useMemo(() => {
    const items =
      filters.category === "all"
        ? products
        : products.filter(
            (product) =>
              product.category === filters.category
          );

    return Array.from(
      new Set(
        items.map(
          (product) => product.subcategory
        )
      )
    ).sort();
  }, [products, filters.category]);

  const filteredProducts = useMemo(() => {
    const terms = filters.search
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    const items = products.filter((product) => {
      if (
        filters.category !== "all" &&
        product.category !== filters.category
      ) {
        return false;
      }

      if (
        filters.subcategories.length > 0 &&
        !filters.subcategories.includes(
          product.subcategory
        )
      ) {
        return false;
      }

      if (product.price > filters.maxPrice) {
        return false;
      }

      if (
        filters.inStockOnly &&
        !product.inStock
      ) {
        return false;
      }

      if (terms.length > 0) {
        const searchableText = [
          product.name,
          product.category.replaceAll("-", " "),
          product.subcategory,
          product.description,
          product.shortDescription,
          product.material,
          product.color,
        ]
          .join(" ")
          .toLowerCase();

        if (
          !terms.every((term) =>
            searchableText.includes(term)
          )
        ) {
          return false;
        }
      }

      return true;
    });

    switch (filters.sort) {
      case "price-low":
        return items.sort(
          (a, b) => a.price - b.price
        );

      case "price-high":
        return items.sort(
          (a, b) => b.price - a.price
        );

      case "name-asc":
        return items.sort(
          (a, b) => a.name.localeCompare(b.name)
        );

      case "name-desc":
        return items.sort(
          (a, b) => b.name.localeCompare(a.name)
        );

      default:
        return items.sort(
          (a, b) =>
            Number(b.featured) -
            Number(a.featured)
        );
    }
  }, [products, filters]);

  const activeFilterCount =
    Number(filters.category !== "all") +
    Number(filters.search.trim().length > 0) +
    filters.subcategories.length +
    Number(
      filters.maxPrice < PRODUCT_PRICE_LIMIT
    ) +
    Number(filters.inStockOnly);

  return {
    filters,
    filteredProducts,
    subcategories,
    activeFilterCount,
    setCategory,
    setSearch,
    toggleSubcategory,
    setMaxPrice,
    setInStockOnly,
    setSort,
    resetFilters,
  };
}