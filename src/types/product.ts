export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice: number | null;
  shipping: number | null;
  condition: string;
  image: string;
  rating: {
    value: number;
    count: number;
  } | null;
  badge: string | null;
  sold: number | null;
  watchers?: number;
}