export interface Book {
  id: number;
  title: string;
  author?: string;
  description: string;
  cover?: string;
  genre?: string;
  keywords?: string[];
  url: string;
  highlighted?: boolean;
  
  // ✅ Campos opcionales para el modal (añadir si no los tienes)
  price?: number;
  originalPrice?: number;
  discount?: number;
  isbn?: string;
  pages?: number;
  publishDate?: string;
  publisher?: string;
  language?: string;
  format?: 'physical' | 'digital' | 'both';
  stock?: number;
  rating?: number;
  reviews?: number;
}

// O si prefieres crear una extensión del tipo existente:
export interface BookWithPricing extends Book {
  price?: number;
  originalPrice?: number;
  discount?: number;
  stock?: number;
}
export const featuredBooks: Book[] = [
  {
    id: 1,
    title: "Historias para chicos",
    author: "L. J. SHEN",
    description: "Breve descripción del libro...",
    cover: "/src/assets/img/libros/llamame.webp",
    url: "/landing/libros/libros/",
    price:22,
    genre: "Infantil",
    keywords: ["historias", "chicos", "infantil"]
  },
  {
    id: 2,
    title: "El ladrón de besos",
    author: "L. J. SHEN",
    description: "Breve descripción del libro...",
    cover: "/src/assets/img/libros/caos.webp",
    url: "/landing/libros/libros/",
    price:22,
    genre: "Romance",
    keywords: ["romance", "besos", "shen"]
  },
  {
    id: 3,
    title: "La madriguera del zorro",
    author: "L. J. SHEN",
    description: "Breve descripción del libro...",
    cover: "/src/assets/img/libros/caos.webp",
    url: "/landing/libros/libros/",
    price:22,
    highlighted: true,
    genre: "Aventura",
    keywords: ["zorro", "madriguera", "aventura"]
  },
  {
    id: 4,
    title: "Perfecto caos",
    author: "Zuri",
    description: "Breve descripción del libro...",
    cover: "/src/assets/img/libros/caos.webp",
    url: "/landing/libros/libros/",
    price:22,
    genre: "Drama",
    keywords: ["caos", "perfecto", "zuri"]
  },
    {
    id: 5,
    title: "Perfecto caos",
    author: "Zuri",
    description: "Breve descripción del libro...",
    cover: "/src/assets/img/libros/caos.webp",
    url: "/landing/libros/libros/",
    price:22,
    genre: "Drama",
    keywords: ["caos", "perfecto", "zuri"]
  },
    {
    id: 6,
    title: "Perfecto caos",
    author: "Zuri",
    description: "Breve descripción del libro...",
    cover: "/src/assets/img/libros/caos.webp",
    url: "/landing/libros/libros/",
    genre: "Drama",
    keywords: ["caos", "perfecto", "zuri"]
  }
];