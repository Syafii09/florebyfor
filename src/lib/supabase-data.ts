/**
 * FLORÈ by FOR — Supabase Data Access Layer
 * Helpers for fetching products, blog posts, and testimonials.
 *
 * These functions gracefully degrade — if Supabase env vars are not set,
 * they return empty arrays / null so the UI stays functional.
 */

import { supabase } from "./supabase";
import type { Product, BlogPost, Testimonial, CategorySlug } from "@/types";

// ─── Type helpers ───────────────────────────────────────────────────────────

function mapProduct(row: Record<string, unknown>): Product {
  return {
    id: row.id as string,
    name: row.name as string,
    slug: row.slug as string,
    description: (row.description as string) ?? "",
    fullDescription: (row.full_description as string) ?? "",
    price: Number(row.price),
    comparePrice: row.compare_price ? Number(row.compare_price) : undefined,
    category: row.category as CategorySlug,
    sizes: (row.sizes as Product["sizes"]) ?? [],
    colors: (row.colors as string[]) ?? [],
    images: (row.images as string[]) ?? [],
    badge: (row.badge as Product["badge"]) ?? undefined,
    occasion: (row.occasion as Product["occasion"]) ?? [],
    stockStatus: (row.stock_status as Product["stockStatus"]) ?? "Tersedia",
    isFeatured: Boolean(row.is_featured),
    isActive: Boolean(row.is_active),
    rating: Number(row.rating ?? 0),
    reviewCount: Number(row.review_count ?? 0),
    composition: (row.composition as string) ?? undefined,
    careInfo: (row.care_info as string) ?? undefined,
    tags: (row.tags as string[]) ?? undefined,
  };
}

function mapBlogPost(row: Record<string, unknown>): BlogPost {
  return {
    id: row.id as string,
    title: row.title as string,
    slug: row.slug as string,
    excerpt: (row.excerpt as string) ?? "",
    content: (row.content as string) ?? "",
    coverImage: (row.cover_image as string) ?? "",
    category: (row.category as BlogPost["category"]) ?? "Tips",
    readTime: Number(row.read_time ?? 5),
    publishedAt: (row.published_at as string) ?? new Date().toISOString(),
    isPublished: Boolean(row.is_published),
    author: (row.author as string) ?? "FLORÈ by FOR",
  };
}

function mapTestimonial(row: Record<string, unknown>): Testimonial {
  return {
    id: row.id as string,
    name: row.name as string,
    purchaseInfo: row.purchase_info as string,
    content: row.content as string,
    rating: Number(row.rating ?? 5),
    productImage: (row.product_image as string) ?? "",
    isFeatured: Boolean(row.is_featured),
    isVisible: Boolean(row.is_visible),
    date: row.date as string,
    avatar: (row.avatar as string) ?? undefined,
  };
}

// ─── Products ──────────────────────────────────────────────────────────────

/** Fetch all active products, ordered newest first */
export async function getProducts(): Promise<Product[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });
  if (error) { console.error("[FLORÈ DB] getProducts:", error.message); return []; }
  return (data ?? []).map(mapProduct);
}

/** Fetch products by category slug */
export async function getProductsByCategory(category: CategorySlug): Promise<Product[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("category", category)
    .eq("is_active", true)
    .order("created_at", { ascending: false });
  if (error) { console.error("[FLORÈ DB] getProductsByCategory:", error.message); return []; }
  return (data ?? []).map(mapProduct);
}

/** Fetch a single product by slug */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();
  if (error) { console.error("[FLORÈ DB] getProductBySlug:", error.message); return null; }
  return data ? mapProduct(data) : null;
}

/** Fetch featured products */
export async function getFeaturedProducts(): Promise<Product[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_featured", true)
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(6);
  if (error) { console.error("[FLORÈ DB] getFeaturedProducts:", error.message); return []; }
  return (data ?? []).map(mapProduct);
}

// ─── Blog Posts ────────────────────────────────────────────────────────────

/** Fetch all published blog posts */
export async function getBlogPosts(): Promise<BlogPost[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("is_published", true)
    .order("published_at", { ascending: false });
  if (error) { console.error("[FLORÈ DB] getBlogPosts:", error.message); return []; }
  return (data ?? []).map(mapBlogPost);
}

/** Fetch a single blog post by slug */
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  if (error) { console.error("[FLORÈ DB] getBlogPostBySlug:", error.message); return null; }
  return data ? mapBlogPost(data) : null;
}

// ─── Testimonials ───────────────────────────────────────────────────────────

/** Fetch featured/visible testimonials */
export async function getTestimonials(): Promise<Testimonial[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("is_visible", true)
    .order("created_at", { ascending: false });
  if (error) { console.error("[FLORÈ DB] getTestimonials:", error.message); return []; }
  return (data ?? []).map(mapTestimonial);
}

/** Fetch featured testimonials only */
export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("is_featured", true)
    .eq("is_visible", true)
    .order("created_at", { ascending: false })
    .limit(6);
  if (error) { console.error("[FLORÈ DB] getFeaturedTestimonials:", error.message); return []; }
  return (data ?? []).map(mapTestimonial);
}