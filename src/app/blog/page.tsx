import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWA from "@/components/shared/FloatingWA";
import { blogListMetadata } from "@/lib/seo";
import BlogClient from "./BlogClient";
import { getBlogPosts } from "@/lib/supabase-data";

export const metadata = blogListMetadata();
export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getBlogPosts();

  // Fallback to static data if Supabase not configured
  if (posts.length === 0) {
    const { blogPosts: staticPosts } = await import("@/data/blog");
    return <BlogClient posts={staticPosts} />;
  }

  return <BlogClient posts={posts} />;
}