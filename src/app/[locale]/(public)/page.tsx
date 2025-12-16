import { FilterBar } from "@/components/landing/FilterBar";
import { FeaturedBundle } from "@/components/landing/FeaturedBundle";
import { HeroSection } from "@/components/landing/HeroSection";
import { ProductGrid } from "@/components/landing/ProductGrid";
import { getProducts } from "@/lib/api";

export default async function Page() {
  const { data: products } = await getProducts();

  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Products Section */}
      <div
        id="products"
        className="container mx-auto px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                Our Collection
              </h2>
              <p className="mt-2 text-gray-600">
                Handcrafted baby clothing made with love
              </p>
            </div>
            <FilterBar />
          </div>

          {/* Featured Bundle Section */}
          <div id="bundles">
            <FeaturedBundle />
          </div>

          <ProductGrid products={products} />
        </div>
      </div>
    </>
  );
}
