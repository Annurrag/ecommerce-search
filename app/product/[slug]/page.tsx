"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { products } from "../../../data/products";
import { useCart } from "../../../components/CartProvider";
import { ProductGrid } from "../../../components/ProductGrid";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";

export default function ProductPage() {
  const params = useParams();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const product = products.find((item) => item.slug === slug);
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] ?? "");

  if (!product) {
    return (
      <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-6 py-10 lg:px-8">
        <Card className="border-dashed border-zinc-300 bg-white">
          <CardContent className="p-10 text-center text-zinc-600">This product could not be found.</CardContent>
        </Card>
      </main>
    );
  }

  const relatedProducts = products.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 sm:py-8 lg:gap-12 lg:px-8 lg:py-10">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-100">
          <Image src={product.image} alt={product.name} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>

        <div className="flex flex-col justify-center gap-6">
          <div>
            <Badge className="mb-4 border-zinc-200 bg-zinc-50 text-zinc-500">{product.category}</Badge>
            <h1 className="text-4xl font-semibold text-zinc-900">{product.name}</h1>
            <p className="mt-4 text-lg leading-8 text-zinc-600">{product.description}</p>
          </div>

          <div className="flex flex-wrap items-end gap-4">
            <div>
              <p className="text-sm text-zinc-500">Price</p>
              <p className="text-3xl font-semibold text-zinc-900">
                {product.currency} {product.price.toFixed(product.price % 1 === 0 ? 0 : 2)}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-2 text-sm text-zinc-700">
              <Star className="h-4 w-4 fill-amber-500 text-amber-500" /> {product.rating} · {product.reviewCount} reviews
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {product.colors.map((color) => {
              const isSelected = selectedColor === color;

              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`rounded-full border px-3 py-2 text-sm transition ${
                    isSelected
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-900 hover:text-zinc-900"
                  }`}
                >
                  {color}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button onClick={() => addToCart(product)} size="lg" className="gap-2">
              <ShoppingBag className="h-4 w-4" /> Add to cart
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/search">Browse more</Link>
            </Button>
          </div>
        </div>
      </div>

      <Card className="border-zinc-200 bg-zinc-50">
        <CardContent className="p-8">
          <h2 className="text-2xl font-semibold text-zinc-900">Why people love it</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-600">
            Designed for comfort, craftsmanship, and visual simplicity. This product offers a premium feel without sacrificing everyday practicality.
          </p>
        </CardContent>
      </Card>

      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-zinc-900">Related products</h2>
          <Button asChild variant="ghost" size="sm">
            <Link href="/search">View all</Link>
          </Button>
        </div>
        <ProductGrid products={relatedProducts} />
      </section>
    </main>
  );
}
