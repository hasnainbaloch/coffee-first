import { useQuery } from '@tanstack/react-query';
import { listFoodItems } from '@/api/food';
import { listProducts } from '@/api/products';
import { queryKeys } from '@/api/query-keys';
import { useCartStore } from '@/store/cart';

export interface HydratedCartItem {
  id: string;
  name: string;
  image: string;
  price: number;
  subtitle: string;
  quantity: number;
}

export function useCartItems() {
  const items = useCartStore((s) => s.items);
  const productsQuery = useQuery({
    queryKey: queryKeys.products.list(),
    queryFn: listProducts,
  });
  const foodQuery = useQuery({
    queryKey: queryKeys.food.list(),
    queryFn: listFoodItems,
  });

  const lookup = new Map<string, Omit<HydratedCartItem, 'quantity'>>();
  for (const p of productsQuery.data ?? []) {
    lookup.set(p.id, {
      id: p.id,
      name: p.name,
      image: p.image,
      price: p.price,
      subtitle: `${p.roast} · ${p.weightG}g`.replace(/-/g, ' '),
    });
  }
  for (const f of foodQuery.data ?? []) {
    lookup.set(f.id, {
      id: f.id,
      name: f.name,
      image: f.image,
      price: f.price,
      subtitle: `${f.weightG}g · ${f.kcal}kcal`,
    });
  }

  const hydrated: HydratedCartItem[] = items.flatMap(({ productId, quantity }) => {
    const base = lookup.get(productId);
    return base ? [{ ...base, quantity }] : [];
  });

  const subtotal = hydrated.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const count = hydrated.reduce((sum, i) => sum + i.quantity, 0);

  return {
    items: hydrated,
    subtotal,
    count,
    isLoading: productsQuery.isLoading || foodQuery.isLoading,
  };
}
