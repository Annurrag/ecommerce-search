import type { ReactNode } from "react";
import type { Product } from "../types/product";
import { ProductCard } from "./ProductCard";

type ProductGridProps = {
  products: Product[];
  action?: (product: Product) => ReactNode;
};

export function ProductGrid({ products, action }: ProductGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          action={action ? action(product) : undefined}
        />
      ))}
    </div>
  );
}
