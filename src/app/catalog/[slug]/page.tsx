import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getProductBySlug, getProductsByCategory } from "@/lib/supabase-data";
import { categories } from "@/data/categories";
import { productMetadata, productSchema, breadcrumbSchema } from "@/lib/seo";
import type { Product } from "@/types";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";
import FloatingWA from "@/components/shared/FloatingWA";
import ProductDetailClient from "./ProductDetailClient";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  // Fallback: try static data
  if (!product) {
    const staticModule = await import("@/data/products");
    const staticProduct = staticModule.products.find((p: Product) => p.slug === slug);
    if (!staticProduct) return {};
    return productMetadata(staticProduct);
  }

  return productMetadata(product);
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let product = await getProductBySlug(slug);
  let related: Product[] = [];

  // Fallback to static data if Supabase not configured
  if (!product) {
    const staticModule = await import("@/data/products");
    const found = staticModule.products.find((p: Product) => p.slug === slug);
    if (!found) notFound();
    product = found;
    related = staticModule.products.filter((p: Product) => p.category === product!.category && p.id !== product!.id).slice(0, 3);
  } else {
    const dbRelated = await getProductsByCategory(product.category);
    related = dbRelated.filter((p) => p.id !== product!.id).slice(0, 3);
  }

  const category = categories.find((c) => c.slug === product.category);

  const jsonLd = {
    ...productSchema(product),
    ...breadcrumbSchema([
      { name: "Home", url: "https://florebyfore.com" },
      { name: "Katalog", url: "https://florebyfore.com/catalog" },
      { name: category?.name ?? product.category, url: `https://florebyfore.com/catalog?category=${product.category}` },
      { name: product.name, url: `https://florebyfore.com/catalog/${product.slug}` },
    ]),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="pt-20" style={{ backgroundColor: "#F7F4EF", minHeight: "100vh" }}>
        {/* Breadcrumb */}
        <div className="py-4 px-4 border-b" style={{ borderColor: "#DDD5C8", backgroundColor: "#EDE8DF" }}>
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 text-xs" style={{ color: "#A89880", fontFamily: "var(--font-lato)" }}>
              <Link href="/" className="hover:text-[#3D5A3E]">Home</Link>
              <span>›</span>
              <Link href="/catalog" className="hover:text-[#3D5A3E]">Katalog</Link>
              <span>›</span>
              <Link href={`/catalog?category=${product.category}`} className="hover:text-[#3D5A3E]">{category?.name}</Link>
              <span>›</span>
              <span style={{ color: "#6B5E4E" }}>{product.name}</span>
            </div>
          </div>
        </div>

        <ProductDetailClient product={product} related={related} />
      </main>
      <Footer />
      <CartDrawer />
      <FloatingWA />
    </>
  );
}