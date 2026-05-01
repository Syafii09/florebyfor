import { getProducts } from "@/lib/supabase-data";
import { categories } from "@/data/categories";
import { catalogMetadata } from "@/lib/seo";
import CatalogClient from "./CatalogClient";

export const metadata = catalogMetadata();

// Revalidate every 60 seconds so new products appear without redeploy
export const revalidate = 60;

export default async function CatalogPage() {
  const products = await getProducts();

  // Fallback to static data if Supabase is not configured
  const staticModule = await import("@/data/products");
  const displayProducts = products.length > 0 ? products : staticModule.products;

  return <CatalogClient products={displayProducts} categories={categories} />;
}