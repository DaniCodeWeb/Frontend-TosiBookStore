// src/data/admin/productsData.ts

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: string;
  image: string;
  created: string;
  description?: string;
  featured: boolean;
}

export interface ProductFormData {
  name: string;
  category: string;
  price: number;
  stock: number;
  status: string;
  description?: string;
  featured: boolean;
  image?: string;
}

// Sample products data
export const productsData: Product[] = [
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
  },
  {
    id: 4,
    name: "Veinte poemas de amor y una canción desesperada",
    category: "Poesía",
    price: 15.99,
    stock: 0,
    status: "Agotado",
    image: "neruda.jpg",
    created: "2025-03-20",
    description: "Obra maestra de Pablo Neruda, poesía amorosa universal.",
    featured: false
  },
  {
    id: 5,
    name: "Donde viven los monstruos",
    category: "Infantil",
    price: 12.99,
    stock: 75,
    status: "Disponible",
    image: "monstruos.jpg",
    created: "2025-05-08",
    description: "Clásico infantil de Maurice Sendak sobre la imaginación y la aventura.",
    featured: false
  },
  {
    id: 6,
    name: "Maus: Relato de un superviviente",
    category: "Cómic",
    price: 29.99,
    stock: 60,
    status: "Disponible",
    image: "maus.jpg",
    created: "2025-06-01",
    description: "Premio Pulitzer, historia del Holocausto contada a través de cómic.",
    featured: true
  },
  {
    id: 7,
    name: "Rimas y Leyendas",
    category: "Poesía",
    price: 14.95,
    stock: 90,
    status: "Disponible",
    image: "becquer.jpg",
    created: "2025-04-10",
    description: "Obra fundamental de Gustavo Adolfo Bécquer, poesía romántica.",
    featured: false
  }
];

// Categories options
export const categoriesOptions = [
  "Poesía",
  "Infantil", 
  "Cómic",
  "Novela",
  "Ensayo",
  "Teatro",
  "Biografía",
  "Historia",
  "Ciencia",
  "Arte"
];

// Status options
export const statusesOptions = [
  "Disponible",
  "Agotado", 
  "Descontinuado",
  "En reposición"
];

// Price ranges for filtering
export const priceRanges = [
  { value: "0-100", label: "$0 - $100" },
  { value: "100-500", label: "$100 - $500" },
  { value: "500-1000", label: "$500 - $1000" },
  { value: "1000+", label: "$1000+" }
];

// Status badge colors mapping
export const statusColors: Record<string, string> = {
  "Disponible": "success",
  "Agotado": "danger",
  "Descontinuado": "secondary",
  "En reposición": "warning"
};