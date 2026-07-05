import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

export function HeroSection() {
  return (
    <section className="overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-zinc-950 text-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
      <div className="grid gap-8 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-[1.15fr_0.85fr] lg:px-12 lg:py-16">
        <div className="flex flex-col justify-center gap-6">
          <Badge className="w-fit border-zinc-800 bg-zinc-900 text-zinc-300">
            <Sparkles className="mr-2 h-3.5 w-3.5" /> Spring edit
          </Badge>
          <h1 className="max-w-2xl text-4xl font-semibold leading-[0.95] tracking-[-0.03em] sm:text-5xl">
            Discover curated essentials for modern living.
          </h1>
          <p className="max-w-xl text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
            Build a warmer wardrobe and a calmer home with pieces shaped for comfort, style, and utility.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-white text-zinc-900 hover:bg-zinc-100">
              <Link href="/search">
                Shop now <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-zinc-700 bg-white text-zinc-900 hover:border-zinc-400 hover:bg-zinc-900">
              <Link href="/product/acme-cup">Explore featured item</Link>
            </Button>
          </div>
        </div>
        <div className="rounded-[1.5rem] border border-zinc-800 bg-gradient-to-br from-zinc-800 via-zinc-700 to-zinc-900 p-6">
          <div className="rounded-[1.25rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
            <p className="text-sm text-zinc-300">Featured drop</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em]">Minimal objects, elevated form.</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-300">
              Discover premium staples designed to feel timeless the moment you bring them home.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
