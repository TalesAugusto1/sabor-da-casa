export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  featured?: boolean;
  options?: DishOption[];
  addons?: DishAddon[];
}

export interface DishOption {
  id: string;
  name: string;
  choices: Array<{
    id: string;
    label: string;
    priceModifier?: number;
  }>;
  required: boolean;
}

export interface DishAddon {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  dish: Dish;
  quantity: number;
  selectedOptions: { [optionId: string]: string };
  selectedAddons: string[];
  notes?: string;
  totalPrice: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  address?: string;
  deliveryMethod: 'delivery' | 'pickup';
  paymentMethod: 'pix' | 'card' | 'cash';
  changeFor?: number;
  couponCode?: string;
  discount?: number;
  status: OrderStatus;
  createdAt: Date;
  estimatedDeliveryTime?: Date;
}

export type OrderStatus = 'received' | 'preparing' | 'out_for_delivery' | 'delivered';

export interface Category {
  id: string;
  name: string;
  icon: string;
}
