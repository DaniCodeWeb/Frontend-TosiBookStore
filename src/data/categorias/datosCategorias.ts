// File: src/data/categorias/datosCategorias.ts

export interface Categoria {
  id: string;
  nombre: string;
  descripcion: string;
  slug: string;
  imagen: string;
  imagenFondo: string;
  color: string;
  totalLibros: number;
  activa: boolean;
  fechaCreacion: string;
  orden: number;
}

export interface DatosCategorias {
  titulo: string;
  subtitulo: string;
  descripcionPagina: string;
  imagenFondoPrincipal: string;
  categorias: Categoria[];
  filtros: {
    busqueda: {
      placeholder: string;
      ayuda: string;
    };
    ordenar: Array<{
      value: string;
      label: string;
    }>;
    vista: Array<{
      value: string;
      label: string;
      icono: string;
    }>;
  };
  textos: {
    buscar: string;
    ordenarPor: string;
    cambiarVista: string;
    mostrandoResultados: string;
    noResultados: string;
    verTodosLibros: string;
    librosEnCategoria: string;
    sinCategoriasActivas: string;
    limpiarBusqueda: string;
  };
}

export const datosCategorias: DatosCategorias = {
  titulo: "Explora Nuestros Géneros Literarios",
  subtitulo: "Descubre tu próxima gran lectura",
  descripcionPagina: "Navega por nuestras categorías cuidadosamente seleccionadas y encuentra los libros que más te apasionan.",
  imagenFondoPrincipal: "/images/fondos/categorias-principal.jpg",
  
  categorias: [
    {
      id: "romance",
      nombre: "Romance",
      descripcion: "Historias de amor que conmueven el corazón",
      slug: "romance",
      imagen: "/src/assets/img/categorias/poesia/poeisa1.webp",
      imagenFondo: "/src/assets/img/categorias/poesia/poeisa1.webp",
      color: "#ff69b4",
      totalLibros: 156,
      activa: true,
      fechaCreacion: "2024-01-15",
      orden: 1
    },
    {
      id: "fantasia",
      nombre: "Fantasía",
      descripcion: "Mundos mágicos y aventuras épicas",
      slug: "fantasia",
      imagen: "/src/assets/img/categorias/poesia/poeisa1.webp",
      imagenFondo: "/src/assets/img/categorias/poesia/poeisa1.webp",
      color: "#9370db",
      totalLibros: 203,
      activa: true,
      fechaCreacion: "2024-01-15",
      orden: 2
    },
    {
      id: "misterio",
      nombre: "Misterio",
      descripcion: "Enigmas y suspense que te mantendrán en vilo",
      slug: "misterio",
      imagen: "/images/categorias/misterio-cover.jpg",
      imagenFondo: "/images/fondos/misterio-bg.jpg",
      color: "#2c3e50",
      totalLibros: 89,
      activa: true,
      fechaCreacion: "2024-01-15",
      orden: 3
    },
    {
      id: "ciencia-ficcion",
      nombre: "Ciencia Ficción",
      descripcion: "Explora futuros posibles y tecnologías fascinantes",
      slug: "ciencia-ficcion",
      imagen: "/images/categorias/ciencia-ficcion-cover.jpg",
      imagenFondo: "/images/fondos/ciencia-ficcion-bg.jpg",
      color: "#00bcd4",
      totalLibros: 134,
      activa: true,
      fechaCreacion: "2024-01-15",
      orden: 4
    },
    {
      id: "clasicos",
      nombre: "Clásicos",
      descripcion: "Obras inmortales de la literatura universal",
      slug: "clasicos",
      imagen: "/images/categorias/clasicos-cover.jpg",
      imagenFondo: "/images/fondos/clasicos-bg.jpg",
      color: "#8b4513",
      totalLibros: 76,
      activa: true,
      fechaCreacion: "2024-01-15",
      orden: 5
    },
    {
      id: "infantil",
      nombre: "Infantil",
      descripcion: "Cuentos y aventuras para los más pequeños",
      slug: "infantil",
      imagen: "/images/categorias/infantil-cover.jpg",
      imagenFondo: "/images/fondos/infantil-bg.jpg",
      color: "#ffb74d",
      totalLibros: 98,
      activa: true,
      fechaCreacion: "2024-01-15",
      orden: 6
    },
    {
      id: "poesia",
      nombre: "Poesía",
      descripcion: "Versos que tocan el alma",
      slug: "poesia",
      imagen: "/images/categorias/poesia-cover.jpg",
      imagenFondo: "/images/fondos/poesia-bg.jpg",
      color: "#e91e63",
      totalLibros: 45,
      activa: true,
      fechaCreacion: "2024-01-15",
      orden: 7
    },
    {
      id: "biografia",
      nombre: "Biografías",
      descripcion: "Vidas extraordinarias contadas con detalle",
      slug: "biografia",
      imagen: "/images/categorias/biografia-cover.jpg",
      imagenFondo: "/images/fondos/biografia-bg.jpg",
      color: "#795548",
      totalLibros: 67,
      activa: true,
      fechaCreacion: "2024-01-15",
      orden: 8
    }
  ],
  
  filtros: {
    busqueda: {
      placeholder: "Buscar categorías...",
      ayuda: "Escribe el nombre de la categoría que buscas"
    },
    ordenar: [
      { value: "nombre-asc", label: "Nombre A-Z" },
      { value: "nombre-desc", label: "Nombre Z-A" },
      { value: "libros-desc", label: "Más libros" },
      { value: "libros-asc", label: "Menos libros" },
      { value: "orden-asc", label: "Orden personalizado" },
      { value: "reciente", label: "Más recientes" }
    ],
    vista: [
      { value: "grid", label: "Cuadrícula", icono: "grid" },
      { value: "lista", label: "Lista", icono: "list" },
      { value: "cartas", label: "Cartas grandes", icono: "cards" }
    ]
  },
  
  textos: {
    buscar: "Buscar",
    ordenarPor: "Ordenar por",
    cambiarVista: "Cambiar vista",
    mostrandoResultados: "Mostrando {count} categorías",
    noResultados: "No se encontraron categorías",
    verTodosLibros: "Ver todos los libros",
    librosEnCategoria: "{count} libros",
    sinCategoriasActivas: "No hay categorías activas en este momento",
    limpiarBusqueda: "Limpiar búsqueda"
  }
};