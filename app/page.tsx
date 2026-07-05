import Link from "next/link";
import { products } from "../data/products";
import { HeroSection } from "../components/HeroSection";
import { ProductGrid } from "../components/ProductGrid";

export default function Home() {
  const featuredProducts = products.filter((product) => product.featured);
  const newProducts = products.filter((product) => product.isNew);

  return (
    <main className="mx-auto flex max-w-7xl flex-1 flex-col gap-8 px-4 py-6 sm:px-6 sm:py-8 lg:gap-12 lg:px-8 lg:py-10">
      <HeroSection />

      <section className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">Featured</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-zinc-900">Best sellers for your next favorite ritual</h2>
          </div>
          <Link href="/search" className="text-sm font-medium text-zinc-900 underline-offset-4 hover:underline">
            View all
          </Link>
        </div>
        <ProductGrid products={featuredProducts} />
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">New arrivals</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-zinc-900">Fresh pieces worth discovering</h2>
          </div>
        </div>
        <ProductGrid products={newProducts} />
      </section>
    </main>
  );
}
