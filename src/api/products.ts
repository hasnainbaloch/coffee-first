import { mockFetch } from './client';
import { products } from '@/mocks/products';
import type { Product } from '@/types';

export async function listProducts(): Promise<Product[]> {
  return mockFetch(products);
}

export async function listFeaturedProducts(): Promise<Product[]> {
  return mockFetch(products.filter((p) => p.featured));
}

export async function getProduct(id: string): Promise<Product | null> {
  return mockFetch(products.find((p) => p.id === id) ?? null);
}

export async function searchProducts(query: string): Promise<Product[]> {
  const q = query.trim().toLowerCase();
  if (!q) return mockFetch(products);
  return mockFetch(
    products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.notes.some((n) => n.toLowerCase().includes(q)),
    ),
  );
}
