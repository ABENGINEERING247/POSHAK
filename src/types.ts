export interface Brand {
  id: string;
  name: string;
  logo: string;
  description: string;
  website?: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  brandId: string;
  categoryId: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  stock: number;
  featured: boolean;
  createdAt: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: {
    productId: string;
    quantity: number;
    price: number;
    name: string;
  }[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  shippingAddress: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  createdAt: string;
}
