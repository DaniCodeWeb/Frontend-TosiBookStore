// File: src/data/perfil/datosPerfil.ts

export interface InfoUsuario {
  name: string;
  email: string;
  phone: string;
  address: string;
  memberSince: string;
  totalPurchases: number;
  favoriteGenre: string;
  readingGoal: number;
  booksReadThisYear: number;
}

export interface LibroComprado {
  id: string;
  title: string;
  author: string;
  cover: string;
  price: string;
  category: string;
  description: string;
  purchaseDate: string;
  status: 'Completado' | 'Leyendo';
  rating?: number;
  progress?: number;
}

export interface LibroRecomendado {
  id: string;
  title: string;
  author: string;
  cover: string;
  price: string;
  category: string;
  description: string;
}

export interface InfoPerfil {
  userInfo: InfoUsuario;
  purchasedBooks: LibroComprado[];
  recommendedBooks: LibroRecomendado[];
  textos: {
    tituloMiBiblioteca: string;
    tituloRecomendaciones: string;
    tituloInformacionPersonal: string;
    tituloEstadisticasLectura: string;
    textoMetaLectura: string;
    textoLibrosComprados: string;
    textoLeidosEsteAno: string;
    textoGeneroFavorito: string;
    botones: {
      editarPerfil: string;
      configuracion: string;
      verTodos: string;
      explorarMas: string;
    };
  };
}

export const datosPerfil: InfoPerfil = {
  userInfo: {
    name: "María González",
    email: "maria.gonzalez@email.com",
    phone: "+591 70123456",
    address: "Calle Libertad 123, La Paz",
    memberSince: "Marzo 2023",
    totalPurchases: 15,
    favoriteGenre: "Romance",
    readingGoal: 24,
    booksReadThisYear: 8
  },
  
  purchasedBooks: [
    {
      id: "1",
      title: "El ladrón de besos",
      author: "L. J. SHEN",
      cover: "/src/assets/img/landing/ladronbesos.jpg",
      price: "150 bs",
      category: "romance",
      description: "Una historia de amor apasionante",
      purchaseDate: "15 Nov 2024",
      status: "Completado",
      rating: 5
    },
    {
      id: "2",
      title: "La madriguera del zorro",
      author: "Autor Ejemplo",
      cover: "/src/assets/img/landing/madriguera.jpg",
      price: "180 bs",
      category: "misterio",
      description: "Un thriller que te mantendrá en suspenso",
      purchaseDate: "03 Nov 2024",
      status: "Leyendo",
      progress: 65
    },
    {
      id: "3",
      title: "Perfecto caos",
      author: "Zuri",
      cover: "/src/assets/img/landing/infa2t.png",
      price: "160 bs",
      category: "romance",
      description: "Una historia de amor juvenil",
      purchaseDate: "28 Oct 2024",
      status: "Completado",
      rating: 4
    }
  ],
  
  recommendedBooks: [
    {
      id: "4",
      title: "Historias para chicos",
      author: "Autor Infantil",
      cover: "/src/assets/img/landing/infat.png",
      price: "120 bs",
      category: "infantil",
      description: "Una colección de relatos cautivadores para los más pequeños"
    },
    {
      id: "5",
      title: "Nuevo Romance",
      author: "Autor Popular",
      cover: "/src/assets/img/landing/Poesia.png",
      price: "170 bs",
      category: "romance",
      description: "La nueva sensación del género romance que está conquistando corazones"
    },
    {
      id: "6",
      title: "Misterio Nocturno",
      author: "Detective Escritor",
      cover: "/src/assets/img/landing/Poesia.png",
      price: "190 bs",
      category: "misterio",
      description: "Un thriller que te mantendrá despierto toda la noche"
    },
    {
      id: "7",
      title: "Aventuras Épicas",
      author: "Escritor Famoso",
      cover: "/src/assets/img/landing/Poesia.png",
      price: "200 bs",
      category: "aventura",
      description: "Una saga de fantasía inolvidable llena de acción y magia"
    }
  ],
  
  textos: {
    tituloMiBiblioteca: "Mi Biblioteca",
    tituloRecomendaciones: "Recomendaciones para ti",
    tituloInformacionPersonal: "Información Personal",
    tituloEstadisticasLectura: "Estadísticas de Lectura",
    textoMetaLectura: "Meta de lectura 2024",
    textoLibrosComprados: "Libros Comprados",
    textoLeidosEsteAno: "Leídos este año",
    textoGeneroFavorito: "Género Favorito",
    botones: {
      editarPerfil: "Editar Perfil",
      configuracion: "Configuración",
      verTodos: "Ver todos →",
      explorarMas: "Explorar más →"
    }
  }
};