/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProductSpecs {
  material: string;
  dimensions: string;
  weight: string;
  assemblyRequired: boolean;
  colors: string[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number; // Used to compute discount labels
  category: string; // matches Category ID
  images: string[]; // URLs for image gallery
  description: string;
  rating: number;
  reviewsCount: number;
  specs: ProductSpecs;
  stock: number;
  featured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  selectedColor?: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  items: OrderItem[];
  paymentMethod: 'COD' | 'Card';
  totalAmount: number;
  status: 'Pending' | 'Shipped' | 'Delivered';
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  blocked: boolean;
  joinedAt: string;
  phone?: string;
  address?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
}
