"use client";

import Link from "next/link";
import { useCart } from "../../components/CartProvider";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

export default function CartPage() {
  const { items, total, updateQuantity, removeFromCart, clearCart } = useCart();

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:gap-8 lg:px-8 lg:py-10">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">Cart</p>
          <h1 className="mt-2 text-3xl font-semibold text-zinc-900">Your selected pieces</h1>
        </div>
        <Button asChild variant="ghost" size="sm">
          <Link href="/search">Continue shopping</Link>
        </Button>
      </div>

      {items.length === 0 ? (
        <Card className="border-dashed border-zinc-300 bg-white">
          <CardContent className="p-10 text-center text-zinc-600">
            Your cart is empty. Pick a favorite and come back here.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {items.map((item) => (
              <Card key={item.id} className="bg-white">
                <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-zinc-900">{item.name}</h2>
                    <p className="text-sm text-zinc-500">{item.category}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <select
                      value={item.quantity}
                      onChange={(event) => updateQuantity(item.id, Number(event.target.value))}
                      className="rounded-full border border-zinc-300 px-3 py-2 text-sm"
                    >
                      {[1, 2, 3, 4, 5].map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                    <p className="min-w-20 text-right font-semibold text-zinc-900">
                      {item.currency} {(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button onClick={() => removeFromCart(item.id)} className="text-sm text-zinc-500 hover:text-zinc-900">
                      Remove
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-zinc-200 bg-zinc-50">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold text-zinc-900">Summary</h2>
              <div className="mt-6 space-y-3 text-sm text-zinc-600">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span>{total.toFixed(2)} USD</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-zinc-200 pt-4 text-base font-semibold text-zinc-900">
                <span>Total</span>
                <span>{total.toFixed(2)} USD</span>
              </div>
              <Button className="mt-6 w-full">Checkout</Button>
              <Button onClick={clearCart} variant="outline" className="mt-3 w-full">
                Clear cart
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </main>
  );
}
