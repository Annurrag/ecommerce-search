import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-zinc-600 dark:text-zinc-300 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>@Crafted for modern shopping experiences.</p>
        <div className="flex gap-4">
          <Link href="/" className="transition text-zinc-700 hover:text-zinc-950 hover:underline dark:text-zinc-300 dark:hover:text-white">
            Home
          </Link>
          <Link href="/search" className="transition text-zinc-700 hover:text-zinc-950 hover:underline dark:text-zinc-300 dark:hover:text-white">
            Search
          </Link>
        </div>
      </div>
    </footer>
  );
}
