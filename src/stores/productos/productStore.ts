// stores/productStore.ts - Nanostores
import { atom, computed } from 'nanostores';
import type { Product, FilterOptions } from '../../types';

// Datos simulados - En producción estos vendrían de tu API
const initialProducts: Product[] = [
  {
    id: 1,
    name: "Antología Poética Contemporánea",
    category: "Poesía",
    price: 24.99,
    stock: 120,
    status: "Disponible",
    image: "poesia-contemporanea.jpg",
    created: "2025-05-01",
    description: "Una selección de los mejores poemas de autores contemporáneos.",
    featured: true
  },
  {
    id: 2,
    name: "El Principito (Edición Ilustrada)",
    category: "Infantil",
    price: 18.50,
    stock: 45,
    status: "Disponible",
    image: "principito.jpg",
    created: "2025-04-15",
    description: "El clásico de Antoine de Saint-Exupéry con hermosas ilustraciones.",
    featured: false
  },
  {
    id: 3,
    name: "Watchmen (Edición Definitiva)",
    category: "Cómic",
    price: 39.99,
    stock: 200,
    status: "Disponible",
    image: "watchmen.jpg",
    created: "2025-05-10",
    description: "La aclamada novela gráfica de Alan Moore y Dave Gibbons.",
    featured: true
  }
];

export const $products = atom<Product[]>(initialProducts);
export const $filters = atom<FilterOptions>({
  search: '',
  category: '',
  status: '',
  priceRange: ''
});

export const $filteredProducts = computed([$products, $filters], (products, filters) => {
  return products.filter(product => {
    if (filters.search && !product.name.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }
    if (filters.category && product.category !== filters.category) {
      return false;
    }
    if (filters.status && product.status !== filters.status) {
      return false;
    }
    if (filters.priceRange) {
      const [min, max] = getPriceRange(filters.priceRange);
      if (min !== null && product.price < min) return false;
      if (max !== null && product.price > max) return false;
    }
    return true;
  });
});

export const $categories = computed($products, (products) => {
  const categories = new Set(products.map(p => p.category));
  return Array.from(categories);
});

function getPriceRange(range: string): [number | null, number | null] {
  switch(range) {
    case '0-20': return [0, 20];
    case '20-40': return [20, 40];
    case '40-60': return [40, 60];
    case '60+': return [60, null];
    default: return [null, null];
  }
}

// API functions - Aquí irían las llamadas reales a tu API
export const productAPI = {
  // TODO: Reemplazar con llamadas reales a tu API
  async getProducts(): Promise<Product[]> {
    // return fetch('/api/products').then(res => res.json());
    return Promise.resolve(initialProducts);
  },
  
  async createProduct(product: Omit<Product, 'id'>): Promise<Product> {
    // return fetch('/api/products', { method: 'POST', body: JSON.stringify(product) }).then(res => res.json());
    const newProduct = { ...product, id: Date.now() };
    $products.set([...$products.get(), newProduct]);
    return Promise.resolve(newProduct);
  },
  
  async updateProduct(product: Product): Promise<Product> {
    // return fetch(`/api/products/${product.id}`, { method: 'PUT', body: JSON.stringify(product) }).then(res => res.json());
    const products = $products.get();
    const updated = products.map(p => p.id === product.id ? product : p);
    $products.set(updated);
    return Promise.resolve(product);
  },
  
  async deleteProduct(id: number): Promise<void> {
    // return fetch(`/api/products/${id}`, { method: 'DELETE' });
    const products = $products.get();
    $products.set(products.filter(p => p.id !== id));
    return Promise.resolve();
  }
};