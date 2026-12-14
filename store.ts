export type ActiveSection = 'inicio' | 'menu' | 'nosotros' | 'degustacion';

export type PackSize = 4 | 6 | 12;

export interface CookieProduct {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  tastingNotes: string;
  bakingTime: string;
  weightGrams: number;
  highlightIngredient: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface ConfirmedOrder {
  orderId: string;
  createdAt: string;
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  shipping: number;
  grandTotal: number;
  packSize: PackSize;
  giftNote?: string;
  deliveryAddress?: string;
}

export interface CustomerProfile {
  name: string;
  phone: string;
  address: string;
  favoriteFlavor: string;
}
