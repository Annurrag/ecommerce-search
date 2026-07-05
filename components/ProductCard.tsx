import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "../types/product";
import { Badge } from "./ui/badge";

type ProductCardProps = {
  product: Product;
  action?: ReactNode;
};

export function ProductCard({ product, action }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-zinc-200/80 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(15,23,42,0.1)]">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="space-y-3 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Badge className="mb-3 border-zinc-200 bg-zinc-50 text-zinc-500">{product.category}</Badge>
            <h3 className="text-lg font-semibold text-zinc-900">{product.name}</h3>
          </div>
          <p className="text-base font-semibold text-zinc-900">
            {product.currency} {product.price.toFixed(product.price % 1 === 0 ? 0 : 2)}
          </p>
        </div>
        <p className="text-sm leading-6 text-zinc-600">{product.description}</p>
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm text-amber-600">★ {product.rating} · {product.reviewCount} reviews</div>
          <Link
            href={`/product/${product.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-700 transition hover:text-zinc-900"
          >
            View <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {action}
      </div>
    </article>
  );
}
