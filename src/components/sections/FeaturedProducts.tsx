import { getFeaturedProducts } from "@/lib/supabase-data";
import { products as staticProducts } from "@/data/products";
import FeaturedProductsClient from "./FeaturedProductsClient";
import type { Product } from "@/types";

export const revalidate = 60;

export default async function FeaturedProducts() {
  let featured = await getFeaturedProducts();

  // Fallback: get from static data if Supabase not configured
  if (featured.length === 0) {
    featured = staticProducts.filter((p: Product) => p.isFeatured).slice(0, 6);
  }

  return <FeaturedProductsClient products={featured} />;
}