"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "./ui/button";

export function Header() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/80 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/80">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="text-[0.95rem] font-semibold uppercase tracking-[0.3em] text-zinc-900 dark:text-zinc-100">
          Northstar
        </Link>

        <nav className="flex flex-wrap items-center justify-end gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
          <ThemeToggle />
          <Button asChild size="sm" className="bg-zinc-900 text-white shadow-sm hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200">
            <Link href="/search#search-section">Search</Link>
          </Button>
          <Button asChild variant="secondary" size="sm" className="gap-2 border border-zinc-300 bg-zinc-100 text-zinc-800 hover:bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800">
            <Link href="/cart">
              <ShoppingBag className="h-4 w-4" />
              Cart ({itemCount})
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
