import { STATIC_PRODUCTS } from "./products";

export const STATIC_CATEGORIES: string[] = [
  ...new Set(STATIC_PRODUCTS.map((p) => p.category)),
];
