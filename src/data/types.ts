export type OrderStatus = 'Pending' | 'Delivered' | 'Cancelled';
export type PaymentMethod = 'Paid' | 'COD';

export interface Order {
  id: string;
  customer: string;
  phone: string;
  product: string;
  date: string;
  amount: number;
  payment: PaymentMethod;
  status: OrderStatus;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  sold: number;
  stock: number;
  category: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  location: string;
  orders: number;
  spent: number;
  joined: string;
  tier: 'Regular' | 'Gold' | 'Silver';
}

export interface Notification {
  id: string;
  type: 'order' | 'stock' | 'customer';
  title: string;
  message: string;
  time: string;
  unread: boolean;
}

export type Page = 'dashboard' | 'orders' | 'products' | 'customers' | 'settings';
