export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  image: string;
  category: string;
  tags: string[];
  colors: string[];
  rating: number;
  reviewCount: number;
  featured?: boolean;
  isNew?: boolean;
}
