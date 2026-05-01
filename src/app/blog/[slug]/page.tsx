import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBlogPostBySlug } from "@/lib/supabase-data";
import { blogPostMetadata } from "@/lib/seo";
import BlogPostClient from "./BlogPostClient";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  // Fallback to static data
  if (!post) {
    const staticModule = await import("@/data/blog");
    const found = staticModule.blogPosts.find((p) => p.slug === slug);
    if (!found) return {};
    return blogPostMetadata(found);
  }

  return blogPostMetadata(post);
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let post = await getBlogPostBySlug(slug);

  // Fallback to static data if Supabase not configured
  if (!post) {
    const staticModule = await import("@/data/blog");
    const found = staticModule.blogPosts.find((p) => p.slug === slug);
    if (!found) notFound();
    post = found;
  }

  return <BlogPostClient post={post} />;
}