import type { FoodItem } from '@/types';

export const foodItems: FoodItem[] = [
  {
    id: 'food-sweet-chicken-wrap',
    name: 'Sweet Chicken Wrap',
    price: 5,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80',
    weightG: 300,
    kcal: 457,
    description: 'Grilled chicken, sweet chili, fresh greens, tomato — wrapped in a soft flour tortilla.',
    inStock: true,
  },
  {
    id: 'food-cheese-wrap',
    name: 'Cheese & Herb Wrap',
    price: 4,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=80',
    weightG: 280,
    kcal: 410,
    description: 'Three-cheese blend with fresh herbs and a tangy yogurt drizzle.',
    inStock: true,
  },
  {
    id: 'food-veg-toast',
    name: 'Vegetarian Toast with Avocado',
    price: 4,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80',
    weightG: 200,
    kcal: 236,
    description: 'Smashed avocado on toasted sourdough with cherry tomato, microgreens, and chili flakes.',
    inStock: true,
  },
  {
    id: 'food-smoked-salmon-bagel',
    name: 'Smoked Salmon Bagel',
    price: 7,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1592415486689-125cbbfcbee2?auto=format&fit=crop&w=900&q=80',
    weightG: 220,
    kcal: 380,
    description: 'Cold-smoked salmon, dill cream cheese, capers, and red onion on a fresh-baked bagel.',
    inStock: true,
  },
  {
    id: 'food-almond-croissant',
    name: 'Almond Croissant',
    price: 3,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80',
    weightG: 90,
    kcal: 320,
    description: 'Twice-baked croissant filled with almond cream and finished with flaked almonds.',
    inStock: true,
  },
];
