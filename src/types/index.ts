// types/index.ts
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'Disponible' | 'Agotado' | 'Descontinuado';
  image: string;
  created: string;
  description?: string;
  featured: boolean;
}

export interface FilterOptions {
  search: string;
  category: string;
  status: string;
  priceRange: string;
}

export interface Notification {
  id: number;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  timestamp: number;
}