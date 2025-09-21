// File: src/data/libros/datosLibros.ts

export interface Libro {
  id: string;
  title: string;
  author: string;
  cover: string;
  price: string;
  category: string;
  description: string;
}

export interface CategoriaLibros {
  name: string;
  slug: string;
  description: string;
}

export interface DatosLibros {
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
  };
}

export const datosLibros: DatosLibros = {
  categoria: {
    name: "Libros Literarios",
    slug: "libros",
    description: "Nuestra colección de literatura clásica y contemporánea"
  },
  libros: [
    {
      id: "1",
      title: "Llámame por tu nombre",
      author: "André Aciman",
      cover: "/src/assets/img/libros/llamame.webp",
      price: "180 bs",
      category: "romance",
      description: "Una historia de amor veraniego en Italia que explora la pasión y la identidad."
    },
    {
      id: "2",
      title: "Ojalá fuera cierto",
      author: "Marc Levy",
      cover: "/src/assets/img/libros/ojala.webp",
      price: "200 bs",
      category: "romance",
      description: "Un encuentro sobrenatural que desafía las leyes del tiempo y el corazón."
    },
    {
      id: "3",
      title: "Poesía Completa",
      author: "Pablo Neruda",
      cover: "/src/assets/img/libros/poesia.webp",
      price: "150 bs",
      category: "poesia",
      description: "La colección definitiva de los versos más emblemáticos del Nobel chileno."
    },
    {
      id: "4",
      title: "El principito",
      author: "Antoine de Saint-Exupéry",
      cover: "/src/assets/img/libros/infantil.webp",
      price: "120 bs",
      category: "infantiles",
      description: "Un clásico atemporal sobre la amistad y la perspectiva inocente de la vida."
    },
    {
      id: "5",
      title: "Orgullo y prejuicio",
      author: "Jane Austen",
      cover: "/src/assets/img/libros/clasico.webp",
      price: "190 bs",
      category: "clasicos",
      description: "La icónica historia de Elizabeth Bennet y el señor Darcy."
    },
    {
      id: "6",
      title: "Bajo la misma estrella",
      author: "John Green",
      cover: "/src/assets/img/libros/romance2.webp",
      price: "170 bs",
      category: "romance",
      description: "Una conmovedora historia de amor entre dos adolescentes que enfrentan el cáncer."
    },
    {
      id: "7",
      title: "Veinte poemas de amor",
      author: "Pablo Neruda",
      cover: "/src/assets/img/libros/poesia2.webp",
      price: "140 bs",
      category: "poesia",
      description: "Poemas que capturan el amor, el dolor y la pasión humana."
    },
    {
      id: "8",
      title: "Persépolis",
      author: "Marjane Satrapi",
      cover: "/assets/img/landing/Poesia.png",
      price: "185 bs",
      category: "novela-grafica",
      description: "Una autobiografía gráfica sobre la revolución iraní y la búsqueda de identidad."
    }
  ],
  titulo: "Catálogo de Libros",
  subtitulo: "Descubre nuestra colección literaria",
  descripcionPagina: "Explora nuestro catálogo completo de libros. Desde clásicos hasta contemporáneos, encuentra tu próxima gran lectura.",
  filtros: {
    categorias: ["romance", "poesia", "clasicos", "infantiles", "novela-grafica"],
    ordenar: [
      { label: "Título A-Z", value: "titulo-asc" },
      { label: "Título Z-A", value: "titulo-desc" },
      { label: "Precio: Menor a Mayor", value: "precio-asc" },
      { label: "Precio: Mayor a Menor", value: "precio-desc" },
      { label: "Autor A-Z", value: "autor-asc" }
    ]
  },
  textos: {
    noResultados: "No se encontraron libros con los filtros seleccionados",
    mostrandoResultados: "Mostrando {count} libros",
    todosCategorias: "Todas las categorías",
    ordenarPor: "Ordenar por"
  }
};