"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { products } from "../../data/products";
import { ProductGrid } from "../../components/ProductGrid";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);

    return () => window.clearTimeout(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.toLowerCase();

    const matches = products.filter((product) => {
      const haystack = [product.name, product.description, product.category, ...product.tags]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });

    return [...matches].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "newest":
          return Number(b.isNew) - Number(a.isNew);
        default:
          return Number(b.featured) - Number(a.featured);
      }
    });
  }, [query, sortBy]);

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:gap-8 lg:px-8 lg:py-10">
      <Card id="search-section" className="scroll-mt-24 overflow-hidden border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/90">
        <CardContent className="p-8 lg:p-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">Search</p>
              <h1 className="mt-2 text-3xl font-semibold text-zinc-900 dark:text-zinc-100">Find the piece that fits your style.</h1>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
                <Input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search products"
                  className="w-full pl-10 sm:w-64"
                />
              </div>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="h-10 rounded-full border border-zinc-300 bg-white px-4 text-sm text-zinc-700 outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
              >
                <option value="featured">All</option>
                <option value="feature">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Apparel</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-600 dark:text-zinc-300">{filteredProducts.length} results</p>
        <Button asChild variant="ghost" size="sm">
          <Link href="/">Back home</Link>
        </Button>
      </div>

      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <Card className="border-dashed border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-900">
          <CardContent className="p-10 text-center text-zinc-600 dark:text-zinc-300">
            No products match your search. Try another keyword.
          </CardContent>
        </Card>
      )}
    </main>
  );
}
