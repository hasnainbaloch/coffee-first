import { useQuery } from '@tanstack/react-query';
import { listProducts } from '@/api/products';
import { queryKeys } from '@/api/query-keys';
import { useCartStore } from '@/store/cart';
import type { Product } from '@/types';

export interface HydratedCartItem {
  product: Product;
  quantity: number;
}

export function useCartItems() {
  const items = useCartStore((s) => s.items);
  const productsQuery = useQuery({
    queryKey: queryKeys.products.list(),
    queryFn: listProducts,
  });

  const hydrated: HydratedCartItem[] = (productsQuery.data ?? [])
    .flatMap((product) => {
      const entry = items.find((i) => i.productId === product.id);
      return entry ? [{ product, quantity: entry.quantity }] : [];
    });

  const subtotal = hydrated.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const count = hydrated.reduce((sum, i) => sum + i.quantity, 0);

  return {
    items: hydrated,
    subtotal,
    count,
    isLoading: productsQuery.isLoading,
  };
}
