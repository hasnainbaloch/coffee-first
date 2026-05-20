export const queryKeys = {
  products: {
    all: ['products'] as const,
    list: () => [...queryKeys.products.all, 'list'] as const,
    featured: () => [...queryKeys.products.all, 'featured'] as const,
    search: (q: string) => [...queryKeys.products.all, 'search', q] as const,
    detail: (id: string) => [...queryKeys.products.all, 'detail', id] as const,
  },
} as const;
