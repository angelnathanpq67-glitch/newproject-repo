// Fix: Create full content for types.ts to define application-wide types.
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Deal {
  id: string;
  title: string;
  description: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  status: 'pending' | 'preparing' | 'ready' | 'completed';
  createdAt: number; // timestamp
  total: number;
  orderType: 'dine-in' | 'take-out';
  tableNumber?: string;
  roomNumber?: string;
}

export interface User {
    name: string;
    email: string;
    role: 'staff' | 'admin';
}