import { mockFetch } from './client';
import { foodItems } from '@/mocks/food';
import type { FoodItem } from '@/types';

export async function listFoodItems(): Promise<FoodItem[]> {
  return mockFetch(foodItems);
}

export async function getFoodItem(id: string): Promise<FoodItem | null> {
  return mockFetch(foodItems.find((f) => f.id === id) ?? null);
}
