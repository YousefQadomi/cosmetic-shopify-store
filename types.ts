export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: string;
  image: string;
  images: string[]; // Array of additional images for the gallery
  description: string;
  tags: string[];
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export type PageView = 'HOME' | 'CATALOG' | 'PRODUCT_DETAIL';

export interface FilterState {
  category: string | null;
  brand: string | null;
  minPrice: number;
  maxPrice: number;
}

export interface AiMessage {
  role: 'user' | 'model';
  text: string;
}