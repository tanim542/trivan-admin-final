import type { Customer, Notification, Order, Product } from './types';

export const BRAND = {
  name: 'Trivan',
  tagline: 'Premium Punjabi',
  admin: 'Tanvir',
  role: 'Administrator',
};

export const orders: Order[] = [
  { id: '#TRV-1028', customer: 'Rahim Ahmed', phone: '+880 1712-456890', product: 'Premium White Embroidered Punjabi', date: '27 Nov 2026', amount: 2850, payment: 'Paid', status: 'Delivered' },
  { id: '#TRV-1027', customer: 'Nafisa Islam', phone: '+880 1898-334712', product: 'Classic Black Cotton Punjabi', date: '27 Nov 2026', amount: 1950, payment: 'COD', status: 'Pending' },
  { id: '#TRV-1026', customer: 'Mahmud Hasan', phone: '+880 1611-782340', product: 'Royal Blue Festive Punjabi', date: '26 Nov 2026', amount: 3450, payment: 'Paid', status: 'Delivered' },
  { id: '#TRV-1025', customer: 'Sakib Hossain', phone: '+880 1755-903428', product: 'Beige Casual Punjabi', date: '26 Nov 2026', amount: 2250, payment: 'COD', status: 'Cancelled' },
  { id: '#TRV-1024', customer: 'Arif Chowdhury', phone: '+880 1913-447651', product: 'Premium Olive Punjabi', date: '25 Nov 2026', amount: 2750, payment: 'Paid', status: 'Pending' },
  { id: '#TRV-1023', customer: 'Tanjina Rahman', phone: '+880 1820-663914', product: 'Premium White Embroidered Punjabi', date: '25 Nov 2026', amount: 5700, payment: 'Paid', status: 'Delivered' },
  { id: '#TRV-1022', customer: 'Imran Kabir', phone: '+880 1676-231847', product: 'Deep Maroon Silk Punjabi', date: '24 Nov 2026', amount: 4150, payment: 'COD', status: 'Delivered' },
  { id: '#TRV-1021', customer: 'Farhan Uddin', phone: '+880 1748-908265', product: 'Classic Black Cotton Punjabi', date: '24 Nov 2026', amount: 3900, payment: 'Paid', status: 'Pending' },
  { id: '#TRV-1020', customer: 'Shahriar Alam', phone: '+880 1590-374926', product: 'Emerald Chikan Punjabi', date: '23 Nov 2026', amount: 3150, payment: 'COD', status: 'Cancelled' },
  { id: '#TRV-1019', customer: 'Raisa Mahmud', phone: '+880 1863-521074', product: 'Royal Blue Festive Punjabi', date: '23 Nov 2026', amount: 3450, payment: 'Paid', status: 'Delivered' },
  { id: '#TRV-1018', customer: 'Nabid Karim', phone: '+880 1717-648093', product: 'Ivory Schiffli Punjabi', date: '22 Nov 2026', amount: 2650, payment: 'COD', status: 'Delivered' },
  { id: '#TRV-1017', customer: 'Humaira Siddique', phone: '+880 1934-817052', product: 'Beige Casual Punjabi', date: '22 Nov 2026', amount: 4500, payment: 'Paid', status: 'Delivered' },
];

export const products: Product[] = [
  { id: 'PRD-001', name: 'Premium White Embroidered Punjabi', price: 2850, sold: 86, stock: 24, category: 'Embroidered' },
  { id: 'PRD-002', name: 'Classic Black Cotton Punjabi', price: 1950, sold: 72, stock: 38, category: 'Casual' },
  { id: 'PRD-003', name: 'Royal Blue Festive Punjabi', price: 3450, sold: 64, stock: 12, category: 'Festive' },
  { id: 'PRD-004', name: 'Beige Casual Punjabi', price: 2250, sold: 51, stock: 8, category: 'Casual' },
  { id: 'PRD-005', name: 'Deep Maroon Silk Punjabi', price: 4150, sold: 43, stock: 17, category: 'Festive' },
  { id: 'PRD-006', name: 'Emerald Chikan Punjabi', price: 3150, sold: 37, stock: 5, category: 'Embroidered' },
  { id: 'PRD-007', name: 'Premium Olive Punjabi', price: 2750, sold: 34, stock: 21, category: 'Premium' },
  { id: 'PRD-008', name: 'Ivory Schiffli Punjabi', price: 2650, sold: 29, stock: 14, category: 'Festive' },
  { id: 'PRD-009', name: 'Charcoal Slim Fit Punjabi', price: 2450, sold: 22, stock: 26, category: 'Casual' },
  { id: 'PRD-010', name: 'Sage Cotton Blend Punjabi', price: 2350, sold: 18, stock: 3, category: 'Casual' },
];

export const customers: Customer[] = [
  { id: 'CUS-101', name: 'Rahim Ahmed', phone: '+880 1712-456890', location: 'Dhanmondi, Dhaka', orders: 6, spent: 16400, joined: 'Mar 2026', tier: 'Gold' },
  { id: 'CUS-102', name: 'Nafisa Islam', phone: '+880 1898-334712', location: 'Bashundhara, Dhaka', orders: 2, spent: 3900, joined: 'Sep 2026', tier: 'Regular' },
  { id: 'CUS-103', name: 'Mahmud Hasan', phone: '+880 1611-782340', location: 'Khulna', orders: 4, spent: 12150, joined: 'Jan 2026', tier: 'Gold' },
  { id: 'CUS-104', name: 'Sakib Hossain', phone: '+880 1755-903428', location: 'Chattogram', orders: 1, spent: 2250, joined: 'Nov 2026', tier: 'Regular' },
  { id: 'CUS-105', name: 'Arif Chowdhury', phone: '+880 1913-447651', location: 'Uttara, Dhaka', orders: 3, spent: 8250, joined: 'Jun 2026', tier: 'Silver' },
  { id: 'CUS-106', name: 'Tanjina Rahman', phone: '+880 1820-663914', location: 'Sylhet', orders: 5, spent: 15850, joined: 'Feb 2026', tier: 'Gold' },
  { id: 'CUS-107', name: 'Imran Kabir', phone: '+880 1676-231847', location: 'Mirpur, Dhaka', orders: 2, spent: 6050, joined: 'Aug 2026', tier: 'Silver' },
  { id: 'CUS-108', name: 'Farhan Uddin', phone: '+880 1748-908265', location: 'Rajshahi', orders: 3, spent: 9350, joined: 'May 2026', tier: 'Silver' },
  { id: 'CUS-109', name: 'Shahriar Alam', phone: '+880 1590-374926', location: 'Barishal', orders: 1, spent: 3150, joined: 'Oct 2026', tier: 'Regular' },
  { id: 'CUS-110', name: 'Raisa Mahmud', phone: '+880 1863-521074', location: 'Gulshan, Dhaka', orders: 7, spent: 22750, joined: 'Dec 2025', tier: 'Gold' },
  { id: 'CUS-111', name: 'Nabid Karim', phone: '+880 1717-648093', location: 'Narayanganj', orders: 2, spent: 5300, joined: 'Jul 2026', tier: 'Regular' },
  { id: 'CUS-112', name: 'Humaira Siddique', phone: '+880 1934-817052', location: 'Comilla', orders: 4, spent: 11400, joined: 'Apr 2026', tier: 'Silver' },
];

export const notifications: Notification[] = [
  { id: 'n1', type: 'order', title: 'New order received', message: '#TRV-1028 — Rahim Ahmed ordered Premium White Embroidered Punjabi.', time: '12 min ago', unread: true },
  { id: 'n2', type: 'stock', title: 'Low stock alert', message: 'Sage Cotton Blend Punjabi has only 3 pieces left.', time: '38 min ago', unread: true },
  { id: 'n3', type: 'stock', title: 'Low stock alert', message: 'Emerald Chikan Punjabi has only 5 pieces left.', time: '1 hr ago', unread: true },
  { id: 'n4', type: 'order', title: 'Order delivered', message: '#TRV-1026 for Mahmud Hasan was marked as delivered.', time: '3 hrs ago', unread: false },
  { id: 'n5', type: 'customer', title: 'New customer registered', message: 'Sakib Hossain created an account.', time: '5 hrs ago', unread: false },
  { id: 'n6', type: 'order', title: 'Order cancelled', message: '#TRV-1025 for Sakib Hossain was cancelled.', time: 'Yesterday', unread: false },
];

export interface SalesPoint {
  day: string;
  sales: number;
}

export const salesData: Record<'weekly' | 'monthly' | 'yearly', SalesPoint[]> = {
  weekly: [
    { day: 'Sat', sales: 8500 },
    { day: 'Sun', sales: 12400 },
    { day: 'Mon', sales: 9800 },
    { day: 'Tue', sales: 15200 },
    { day: 'Wed', sales: 11600 },
    { day: 'Thu', sales: 18450 },
    { day: 'Fri', sales: 14200 },
  ],
  monthly: [
    { day: 'Week 1', sales: 62400 },
    { day: 'Week 2', sales: 78150 },
    { day: 'Week 3', sales: 71320 },
    { day: 'Week 4', sales: 92750 },
  ],
  yearly: [
    { day: 'Jan', sales: 184000 },
    { day: 'Feb', sales: 172500 },
    { day: 'Mar', sales: 246800 },
    { day: 'Apr', sales: 289400 },
    { day: 'May', sales: 231200 },
    { day: 'Jun', sales: 198700 },
    { day: 'Jul', sales: 215600 },
    { day: 'Aug', sales: 264300 },
    { day: 'Sep', sales: 242900 },
    { day: 'Oct', sales: 318500 },
    { day: 'Nov', sales: 354200 },
    { day: 'Dec', sales: 298600 },
  ],
};
