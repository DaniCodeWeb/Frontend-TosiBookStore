// File: src/data/libros/datosNovedades.ts

export interface Libro {
  id: string;
  title: string;
  author: string;
  cover: string;
  price: string;
  category: string;
  description: string;
  fechaLanzamiento: string; // Formato: YYYY-MM-DD
  esNovedad: boolean;
  esBestseller?: boolean;
  stock?: number;
}

export interface CategoriaLibros {
  name: string;
  slug: string;
  description: string;
  color?: string;
}

export interface DatosNovedades {
  categoria: CategoriaLibros;
  libros: Libro[];
  titulo: string;
  subtitulo: string;
  descripcionPagina: string;
  filtros: {
    categorias: string[];
    ordenar: {
      label: string;
      value: string;
    }[];
  };
  textos: {
    noResultados: string;
    mostrandoResultados: string;
    todosCategorias: string;
    ordenarPor: string;
    nuevoLanzamiento: string;
    bestseller: string;
    proximamente: string;
  };
}

// Función auxiliar para obtener fecha hace X días
const obtenerFechaHaceXDias = (dias: number): string => {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() - dias);
  return fecha.toISOString().split('T')[0];
};

// Función auxiliar para obtener fecha en X días
const obtenerFechaEnXDias = (dias: number): string => {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + dias);
  return fecha.toISOString().split('T')[0];
};

export const datosNovedades: DatosNovedades = {
  categoria: {
    name: "Novedades Literarias",
    slug: "novedades",
    description: "Los últimos lanzamientos y próximos estrenos literarios",
    color: "#10B981"
  },
  libros: [
    // NOVEDADES MÁS RECIENTES (últimos 30 días)
    {
      id: "n1",
      title: "Llámame por tu nombre",
      author: "André Aciman",
      cover: "/src/assets/img/libros/llamame.webp",
      price: "180 bs",
      category: "romance",
      description: "Una historia de amor veraniego en Italia que explora la pasión y la identidad.",
      fechaLanzamiento: obtenerFechaHaceXDias(5), // Hace 5 días
      esNovedad: true,
      esBestseller: true,
      stock: 15
    },
    {
      id: "n2",
      title: "Ojalá fuera cierto",
      author: "Marc Levy",
      cover: "/src/assets/img/libros/ojala.webp",
      price: "200 bs",
      category: "romance",
      description: "Un encuentro sobrenatural que desafía las leyes del tiempo y el corazón.",
      fechaLanzamiento: obtenerFechaHaceXDias(12), // Hace 12 días
      esNovedad: true,
      stock: 22
    },
    {
      id: "n3",
      title: "Poesía Completa",
      author: "Pablo Neruda",
      cover: "/src/assets/img/libros/poesia.webp",
      price: "150 bs",
      category: "poesia",
      description: "La colección definitiva de los versos más emblemáticos del Nobel chileno.",
      fechaLanzamiento: obtenerFechaHaceXDias(8), // Hace 8 días
      esNovedad: true,
      esBestseller: true,
      stock: 18
    },
    {
      id: "n4",
      title: "Bajo la misma estrella",
      author: "John Green",
      cover: "/src/assets/img/libros/romance2.webp",
      price: "170 bs",
      category: "romance",
      description: "Una conmovedora historia de amor entre dos adolescentes que enfrentan el cáncer.",
      fechaLanzamiento: obtenerFechaHaceXDias(20), // Hace 20 días
      esNovedad: true,
      esBestseller: true,
      stock: 8
    },
    {
      id: "n5",
      title: "Veinte poemas de amor",
      author: "Pablo Neruda",
      cover: "/src/assets/img/libros/poesia2.webp",
      price: "140 bs",
      category: "poesia",
      description: "Poemas que capturan el amor, el dolor y la pasión humana.",
      fechaLanzamiento: obtenerFechaHaceXDias(15), // Hace 15 días
      esNovedad: true,
      stock: 25
    },
    {
      id: "n6",
      title: "Persépolis",
      author: "Marjane Satrapi",
      cover: "/assets/img/landing/Poesia.png",
      price: "185 bs",
      category: "novela-grafica",
      description: "Una autobiografía gráfica sobre la revolución iraní y la búsqueda de identidad.",
      fechaLanzamiento: obtenerFechaHaceXDias(3), // Hace 3 días
      esNovedad: true,
      stock: 12
    },
    // PRÓXIMOS LANZAMIENTOS (preventas)
    {
      id: "p1",
      title: "El principito - Edición Especial",
      author: "Antoine de Saint-Exupéry",
      cover: "/src/assets/img/libros/infantil.webp",
      price: "160 bs",
      category: "infantiles",
      description: "Edición conmemorativa con ilustraciones inéditas y contenido adicional.",
      fechaLanzamiento: obtenerFechaEnXDias(15), // En 15 días
      esNovedad: true,
      stock: 0 // Preventa
    },
    {
      id: "p2",
      title: "Orgullo y prejuicio - Versión Ilustrada",
      author: "Jane Austen",
      cover: "/src/assets/img/libros/clasico.webp",
      price: "220 bs",
      category: "clasicos",
      description: "La icónica historia de Elizabeth Bennet con nuevas ilustraciones de acuarela.",
      fechaLanzamiento: obtenerFechaEnXDias(30), // En 30 días
      esNovedad: true,
      stock: 0 // Preventa
    },
    // NOVEDADES RECIENTES (últimos 2 meses)
    {
      id: "n7",
      title: "Crónicas de una Pasión",
      author: "Isabella Martínez",
      cover: "/assets/img/libros/novedad1.webp",
      price: "195 bs",
      category: "romance",
      description: "Una historia contemporánea sobre segundas oportunidades y amor verdadero.",
      fechaLanzamiento: obtenerFechaHaceXDias(45), // Hace 45 días
      esNovedad: true,
      stock: 30
    },
    {
      id: "n8",
      title: "El Jardín de los Susurros",
      author: "Carmen Delgado",
      cover: "/assets/img/libros/novedad2.webp",
      price: "175 bs",
      category: "poesia",
      description: "Versos que danzan entre la melancolía y la esperanza.",
      fechaLanzamiento: obtenerFechaHaceXDias(35), // Hace 35 días
      esNovedad: true,
      stock: 20
    },
    {
      id: "n9",
      title: "Aventuras en el Bosque Mágico",
      author: "Luis Torres",
      cover: "/assets/img/libros/novedad3.webp",
      price: "130 bs",
      category: "infantiles",
      description: "Una aventura fantástica para los pequeños lectores.",
      fechaLanzamiento: obtenerFechaHaceXDias(50), // Hace 50 días
      esNovedad: true,
      stock: 40
    },
    {
      id: "n10",
      title: "Memorias Gráficas",
      author: "Ana Rivera",
      cover: "/assets/img/libros/novedad4.webp",
      price: "210 bs",
      category: "novela-grafica",
      description: "Una novela gráfica que explora la memoria familiar y la identidad.",
      fechaLanzamiento: obtenerFechaHaceXDias(28), // Hace 28 días
      esNovedad: true,
      stock: 16
    }
  ].sort((a, b) => new Date(b.fechaLanzamiento).getTime() - new Date(a.fechaLanzamiento).getTime()), // Ordenar por fecha más reciente

  titulo: "Novedades Literarias",
  subtitulo: "Los últimos lanzamientos que no puedes perderte",
  descripcionPagina: "Descubre los libros más recientes de nuestra colección. Desde los últimos bestsellers hasta próximos lanzamientos en preventa.",
  
  filtros: {
    categorias: ["romance", "poesia", "clasicos", "infantiles", "novela-grafica"],
    ordenar: [
      { label: "Más Recientes", value: "fecha-desc" },
      { label: "Más Antiguos", value: "fecha-asc" },
      { label: "Título A-Z", value: "titulo-asc" },
      { label: "Título Z-A", value: "titulo-desc" },
      { label: "Precio: Menor a Mayor", value: "precio-asc" },
      { label: "Precio: Mayor a Menor", value: "precio-desc" },
      { label: "Autor A-Z", value: "autor-asc" }
    ]
  },
  
  textos: {
    noResultados: "No hay novedades disponibles con los filtros seleccionados",
    mostrandoResultados: "Mostrando {count} novedades",
    todosCategorias: "Todas las categorías",
    ordenarPor: "Ordenar por",
    nuevoLanzamiento: "¡Nuevo!",
    bestseller: "Bestseller",
    proximamente: "Próximamente"
  }
};

// Funciones auxiliares para trabajar con novedades
export const obtenerNovedadesRecientes = (dias: number = 30): Libro[] => {
  const fechaLimite = new Date();
  fechaLimite.setDate(fechaLimite.getDate() - dias);
  
  return datosNovedades.libros.filter(libro => {
    const fechaLibro = new Date(libro.fechaLanzamiento);
    return fechaLibro >= fechaLimite && fechaLibro <= new Date();
  });
};

export const obtenerProximosLanzamientos = (): Libro[] => {
  const hoy = new Date();
  
  return datosNovedades.libros.filter(libro => {
    const fechaLibro = new Date(libro.fechaLanzamiento);
    return fechaLibro > hoy;
  });
};

export const obtenerBestsellers = (): Libro[] => {
  return datosNovedades.libros.filter(libro => libro.esBestseller);
};

export const esLanzamientoReciente = (fechaLanzamiento: string, dias: number = 30): boolean => {
  const fechaLibro = new Date(fechaLanzamiento);
  const fechaLimite = new Date();
  fechaLimite.setDate(fechaLimite.getDate() - dias);
  
  return fechaLibro >= fechaLimite && fechaLibro <= new Date();
};

export const esProximoLanzamiento = (fechaLanzamiento: string): boolean => {
  const fechaLibro = new Date(fechaLanzamiento);
  const hoy = new Date();
  
  return fechaLibro > hoy;
};

export const formatearFechaLanzamiento = (fecha: string): string => {
  const fechaObj = new Date(fecha);
  const opciones: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  
  return fechaObj.toLocaleDateString('es-ES', opciones);
};

export const obtenerDiasHastaLanzamiento = (fecha: string): number => {
  const fechaLibro = new Date(fecha);
  const hoy = new Date();
  const diferencia = fechaLibro.getTime() - hoy.getTime();
  
  return Math.ceil(diferencia / (1000 * 3600 * 24));
};