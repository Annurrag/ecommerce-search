import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: "acme-cup",
    slug: "acme-cup",
    name: "ACME Cup",
    description:
      "A polished ceramic cup built for your daily ritual. Minimal, stackable, and ready for coffee or tea.",
    price: 25,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=800&q=80",
    category: "Home",
    tags: ["ceramic", "minimal", "kitchen"],
    colors: ["White", "Black"],
    rating: 4.8,
    reviewCount: 36,
    featured: true,
  },
  {
    id: "bomber-jacket",
    slug: "bomber-jacket",
    name: "Bomber Jacket",
    description:
      "A lightweight bomber with a premium finish, designed for weekends, travel, and city layers.",
    price: 635.99,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
    category: "Apparel",
    tags: ["outerwear", "winter", "streetwear"],
    colors: ["Navy", "Olive"],
    rating: 4.7,
    reviewCount: 19,
    featured: true,
  },
  {
    id: "new-short-sleeve-t-shirt",
    slug: "new-short-sleeve-t-shirt",
    name: "New Short Sleeve T-Shirt",
    description:
      "Soft cotton tee with a relaxed silhouette for everyday comfort and effortless styling.",
    price: 25,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    category: "Apparel",
    tags: ["tshirt", "casual", "new"],
    colors: ["Cream", "Black"],
    rating: 4.6,
    reviewCount: 42,
    isNew: true,
  },
  {
    id: "quarter-zip",
    slug: "quarter-zip",
    name: "Quarter Zip",
    description:
      "A refined quarter zip crafted from breathable knit fabric for polished everyday wear.",
    price: 90,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
    category: "Apparel",
    tags: ["layering", "knit", "smart"] ,
    colors: ["Charcoal", "Cream"],
    rating: 4.8,
    reviewCount: 24,
    featured: true,
  },
  {
    id: "short-sleeve-t-shirt",
    slug: "short-sleeve-t-shirt",
    name: "Short Sleeve T-Shirt",
    description:
      "A classic tee with clean lines and a fitted shape that works in any wardrobe.",
    price: 35,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    category: "Apparel",
    tags: ["tshirt", "casual", "classic"],
    colors: ["White", "Grey"],
    rating: 4.5,
    reviewCount: 15,
  },
  {
    id: "conf-shirt",
    slug: "conf-shirt",
    name: "Special Edition T-Shirt",
    description:
      "A limited-run tee with bold branding and premium cotton for special occasions.",
    price: 200,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
    category: "Limited",
    tags: ["limited", "statement", "graphic"],
    colors: ["Black", "White"],
    rating: 4.9,
    reviewCount: 8,
    featured: true,
  },
  {
    id: "sticker",
    slug: "sticker",
    name: "Sticker",
    description:
      "A playful accessory for your laptop, journal, or packaging projects.",
    price: 0,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    category: "Accessories",
    tags: ["gift", "small", "fun"],
    colors: ["Rainbow"],
    rating: 4.4,
    reviewCount: 33,
  },
];
