import { Header } from "@/components/landing/Header";
import { FilterBar } from "@/components/landing/FilterBar";
import { FeaturedBundle } from "@/components/landing/FeaturedBundle";
import { HeroSection } from "@/components/landing/HeroSection";
import { ProductGrid } from "@/components/landing/ProductGrid";
import { Footer } from "@/components/landing/Footer";
import { getProducts } from "@/lib/api";
import { products as sampleProducts } from "@/data/products";

type PageProps = {
  params: { locale: string };
};

export default async function Page({ params: _params }: PageProps) {
  const productsResponse = await getProducts({
    status: "published",
    perPage: 16,
    page: 1,
  }).catch(() => null);

  let availableProducts = productsResponse?.data ?? [];

  // Fallback to local sample products when API returns nothing so preview shows items
  if (!availableProducts || availableProducts.length === 0) {
    availableProducts = sampleProducts.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description ?? "",
      category: (p as any).category ?? "",
      size: p.sizes ? p.sizes.join(", ") : "",
      gender: (p as any).gender ?? "",
      price: p.price,
      stock: (p as any).stock ?? 0,
      status: "published" as const,
      coverImage: p.image,
      image1: null,
      image2: null,
      images: p.images ?? (p.image ? [p.image] : []),
      color: "",
      colorValues: [],
      colors: [],
      createdAt: null,
      itemNumber: (p as any).itemNumber ?? null,
      rating: null,
      reviewCount: null,
    }));
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />

      {/* Hero Section (uses local images from /public) */}
      <HeroSection />

      {/* Products Section */}
      <main
        id="products"
        className="container mx-auto flex-1 px-4 py-12 sm:px-6 lg:px-8"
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

          <div id="bundles">
            <FeaturedBundle />
          </div>

          <ProductGrid products={availableProducts} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
