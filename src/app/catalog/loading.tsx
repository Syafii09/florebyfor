import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";
import FloatingWA from "@/components/shared/FloatingWA";

function SkeletonCard() {
  return (
    <div
      className="rounded-sm overflow-hidden bg-white animate-pulse"
      style={{ border: "1px solid #DDD5C8" }}
    >
      <div
        className="aspect-[3/4] bg-[#EDE8DF]"
        style={{ backgroundColor: "#EDE8DF" }}
      />
      <div className="p-4 space-y-3">
        <div className="h-3 rounded bg-[#EDE8DF] w-2/5" />
        <div className="h-4 rounded bg-[#EDE8DF] w-4/5" />
        <div className="h-3 rounded bg-[#EDE8DF] w-1/3" />
        <div className="flex items-center justify-between pt-1">
          <div className="h-5 rounded bg-[#EDE8DF] w-1/3" />
          <div className="h-3 rounded bg-[#EDE8DF] w-1/4" />
        </div>
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <>
      <Navbar />
      <main className="pt-24" style={{ backgroundColor: "#F7F4EF", minHeight: "100vh" }}>
        {/* Header skeleton */}
        <div className="py-16 px-4" style={{ backgroundColor: "#EDE8DF" }}>
          <div className="max-w-7xl mx-auto space-y-4">
            <div className="h-3 rounded bg-[#DDD5C8] w-24 animate-pulse" />
            <div className="h-12 rounded bg-[#DDD5C8] w-80 animate-pulse" />
            <div className="h-4 rounded bg-[#DDD5C8] w-48 animate-pulse" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex gap-8">
            {/* Sidebar skeleton */}
            <aside className="hidden lg:block w-56 flex-shrink-0">
              <div
                className="sticky top-28 p-6 rounded-sm bg-white animate-pulse"
                style={{ border: "1px solid #DDD5C8", backgroundColor: "#FFFFFF" }}
              >
                <div className="space-y-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="space-y-2">
                      <div className="h-3 rounded bg-[#EDE8DF] w-16 animate-pulse" />
                      {[1, 2, 3, 4].map((j) => (
                        <div key={j} className="h-8 rounded bg-[#EDE8DF] animate-pulse" />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* Grid skeleton */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="h-11 rounded-sm bg-[#EDE8DF] flex-1 min-w-[200px] animate-pulse" />
                <div className="h-11 w-36 rounded-sm bg-[#EDE8DF] animate-pulse" />
              </div>

              <div className="h-4 rounded bg-[#EDE8DF] w-32 mb-6 animate-pulse" />

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
      <FloatingWA />
    </>
  );
}
