import type { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'ethiopia-yirgacheffe',
    name: 'Yirgacheffe Reserve',
    origin: 'Yirgacheffe, Ethiopia',
    roast: 'light',
    weightG: 340,
    price: 24,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&w=900&q=80',
    notes: ['jasmine', 'bergamot', 'lemon'],
    brewMethods: ['filter', 'aeropress', 'cold-brew'],
    description:
      'A delicate washed Ethiopian with a perfumed cup — floral aromatics, citrus acidity, and a clean, tea-like finish. Grown above 1,900m in the Yirgacheffe highlands and processed by smallholder farmers who have refined their method over generations.',
    featured: true,
    inStock: true,
    rating: 4.8,
    reviews: 2148,
  },
  {
    id: 'colombia-huila',
    name: 'Huila Single Origin',
    origin: 'Huila, Colombia',
    roast: 'medium',
    weightG: 340,
    price: 19,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=900&q=80',
    notes: ['milk chocolate', 'caramel', 'red apple'],
    brewMethods: ['filter', 'espresso', 'french-press'],
    description:
      'A versatile, crowd-pleasing Colombian. Sweet, balanced, and forgiving across brew methods. Sourced from cooperative farms in the Huila region — the engine of modern Colombian specialty coffee.',
    featured: true,
    inStock: true,
    rating: 4.6,
    reviews: 3987,
  },
  {
    id: 'house-espresso',
    name: 'House Espresso',
    origin: 'Blend — Brazil & Guatemala',
    roast: 'medium-dark',
    weightG: 340,
    price: 18,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=900&q=80',
    notes: ['dark chocolate', 'hazelnut', 'brown sugar'],
    brewMethods: ['espresso'],
    description:
      'Built for milk drinks and pulled shots. Heavy body, syrupy sweetness, low acidity. The Brazil base gives chocolate and nuts; the Guatemalan adds structure and a long finish.',
    featured: true,
    inStock: true,
    rating: 4.7,
    reviews: 5021,
  },
  {
    id: 'kenya-aa',
    name: 'Kenya AA Nyeri',
    origin: 'Nyeri, Kenya',
    roast: 'light',
    weightG: 250,
    price: 28,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1442550528053-c431ecb55509?auto=format&fit=crop&w=900&q=80',
    notes: ['blackcurrant', 'grapefruit', 'tomato'],
    brewMethods: ['filter', 'aeropress'],
    description:
      'A juicy, structured Kenyan. Punchy fruit acidity and a winey body — best as a pour-over. AA grade with rigorous sorting; expect intensity and clarity in equal measure.',
    inStock: true,
    rating: 4.9,
    reviews: 1284,
  },
  {
    id: 'guatemala-antigua',
    name: 'Antigua Bourbon',
    origin: 'Antigua, Guatemala',
    roast: 'medium',
    weightG: 340,
    price: 21,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=900&q=80',
    notes: ['cocoa', 'orange peel', 'almond'],
    brewMethods: ['filter', 'espresso'],
    description:
      'Classic volcanic-soil bourbon. Soft chocolate, gentle citrus, long finish. The kind of coffee that disappears quickly.',
    inStock: true,
    rating: 4.5,
    reviews: 892,
  },
  {
    id: 'sumatra-mandheling',
    name: 'Sumatra Mandheling',
    origin: 'Aceh, Indonesia',
    roast: 'dark',
    weightG: 340,
    price: 20,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=900&q=80',
    notes: ['cedar', 'tobacco', 'molasses'],
    brewMethods: ['french-press', 'filter'],
    description:
      'Earthy and full-bodied. Low acidity, deep savory notes — a French-press staple. Wet-hulled in the Sumatran tradition, which gives it its unmistakable rustic character.',
    inStock: true,
    rating: 4.4,
    reviews: 1567,
  },
  {
    id: 'costa-rica-tarrazu',
    name: 'Tarrazú Honey',
    origin: 'Tarrazú, Costa Rica',
    roast: 'medium',
    weightG: 340,
    price: 22,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80',
    notes: ['honey', 'stone fruit', 'vanilla'],
    brewMethods: ['filter', 'espresso', 'aeropress'],
    description:
      'Honey-processed for sweetness. Round, lush body and a clean stone-fruit finish. Costa Rica at its most polished.',
    inStock: false,
    rating: 4.7,
    reviews: 743,
  },
  {
    id: 'decaf-swiss-water',
    name: 'Swiss Water Decaf',
    origin: 'Blend — Peru & Mexico',
    roast: 'medium',
    weightG: 340,
    price: 22,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    notes: ['baking chocolate', 'walnut', 'raisin'],
    brewMethods: ['filter', 'espresso', 'french-press'],
    description:
      'Chemical-free Swiss Water process. The flavor of a great medium roast, none of the buzz.',
    inStock: true,
    rating: 4.3,
    reviews: 528,
  },
];

export const categories = [
  { id: 'light', name: 'Light Roast' },
  { id: 'medium', name: 'Medium Roast' },
  { id: 'dark', name: 'Dark Roast' },
  { id: 'espresso', name: 'Espresso' },
  { id: 'decaf', name: 'Decaf' },
] as const;
