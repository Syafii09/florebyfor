import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import About from "@/components/sections/About";
import Categories from "@/components/sections/Categories";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import CustomOrder from "@/components/sections/CustomOrder";
import HowToOrder from "@/components/sections/HowToOrder";
import Gallery from "@/components/sections/Gallery";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import OrderForm from "@/components/sections/OrderForm";
import CTAFinal from "@/components/sections/CTAFinal";
import FloatingWA from "@/components/shared/FloatingWA";
import ScrollToTop from "@/components/shared/ScrollToTop";
import { homeMetadata, localBusinessSchema } from "@/lib/seo";

export const metadata = homeMetadata();

export default function Home() {
  const jsonLd = localBusinessSchema();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Categories />
        <FeaturedProducts />
        <CustomOrder />
        <HowToOrder />
        <Gallery />
        <WhyUs />
        <Testimonials />
        <FAQ />
        <OrderForm />
        <CTAFinal />
      </main>
      <Footer />
      <CartDrawer />
      <FloatingWA />
      <ScrollToTop />
    </>
  );
}
