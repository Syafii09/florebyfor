import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWA from "@/components/shared/FloatingWA";

function BlogCardSkeleton() {
  return (
    <div
      className="rounded-sm overflow-hidden bg-white animate-pulse"
      style={{ border: "1px solid #DDD5C8" }}
    >
      <div className="relative aspect-[16/9] bg-[#EDE8DF]" />
      <div className="p-5 space-y-3">
        <div className="h-4 rounded bg-[#EDE8DF] w-3/4" />
        <div className="h-4 rounded bg-[#EDE8DF] w-full" />
        <div className="h-4 rounded bg-[#EDE8DF] w-2/3" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-3 rounded bg-[#EDE8DF] w-20" />
          <div className="h-3 rounded bg-[#EDE8DF] w-16" />
        </div>
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <>
      <Navbar />
      <main className="pt-20" style={{ backgroundColor: "#F7F4EF", minHeight: "100vh" }}>
        {/* Header skeleton */}
        <div className="py-16 px-4 text-center" style={{ backgroundColor: "#EDE8DF" }}>
          <div className="space-y-4 max-w-lg mx-auto">
            <div className="h-3 rounded bg-[#DDD5C8] w-24 mx-auto animate-pulse" />
            <div className="h-12 rounded bg-[#DDD5C8] w-80 mx-auto animate-pulse" />
            <div className="h-4 rounded bg-[#DDD5C8] w-64 mx-auto animate-pulse" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <BlogCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWA />
    </>
  );
}
