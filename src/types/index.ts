export type Roast = 'light' | 'medium' | 'medium-dark' | 'dark';

export type BrewMethod = 'espresso' | 'filter' | 'french-press' | 'cold-brew' | 'aeropress';

export interface Product {
  id: string;
  name: string;
  origin: string;
  roast: Roast;
  weightG: number;
  price: number;
  currency: 'USD';
  image: string;
  notes: string[];
  brewMethods: BrewMethod[];
  description: string;
  featured?: boolean;
  inStock: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
}
