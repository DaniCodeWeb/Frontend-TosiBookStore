// src/data/admin/dashboardData.ts

export interface DashboardStats {
  id: string;
  title: string;
  value: string | number;
  subtitle: string;
  icon: string;
  color: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  link: string;
}

export interface RecentProduct {
  id: number;
  name: string;
  author: string;
  price: number;
  image: string;
}

export interface Comment {
  id: number;
  user: string;
  message: string;
  timestamp: string;
  avatar: string;
  isOwn?: boolean;
}

export interface InfoBoxData {
  id: string;
  title: string;
  value: number;
  icon: string;
  color: 'primary' | 'success' | 'warning' | 'danger' | 'info';
}

export interface CategoryData {
  name: string;
  value: number;
  percentage: number;
  trend: 'up' | 'down' | 'neutral';
}

// Dashboard Stats Data
export const dashboardStats: DashboardStats[] = [
  {
    id: 'ventas-anuales',
    title: 'Ventas anuales',
    value: 150,
    subtitle: 'Mas informacion',
    icon: 'M2.25 2.25a.75.75 0 000 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 00-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 000-1.5H5.378A2.25 2.25 0 017.5 15h11.218a.75.75 0 00.674-.421 60.358 60.358 0 002.96-7.228.75.75 0 00-.525-.965A60.864 60.864 0 005.68 4.509l-.232-.867A1.875 1.875 0 003.636 2.25H2.25zM3.75 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zM16.5 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z',
    color: 'primary',
    link: '#'
  },
  {
    id: 'ventas-mes',
    title: 'Ventas por mes',
    value: '53%',
    subtitle: 'Mas informacion',
    icon: 'M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75zM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 01-1.875-1.875V8.625zM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 013 19.875v-6.75z',
    color: 'success',
    link: '#'
  },
  {
    id: 'libros-vendidos',
    title: 'Libros mas vendidos',
    value: 44,
    subtitle: 'Mas informacion',
    icon: 'M6.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM3.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM19.75 7.5a.75.75 0 00-1.5 0v2.25H16a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H22a.75.75 0 000-1.5h-2.25V7.5z',
    color: 'warning',
    link: '#'
  },
  {
    id: 'ganancias-mes',
    title: 'Ganancias por mes',
    value: 65,
    subtitle: 'Mas informacion',
    icon: 'M2.25 13.5a8.25 8.25 0 018.25-8.25.75.75 0 01.75.75v6.75H18a.75.75 0 01.75.75 8.25 8.25 0 01-16.5 0z M12.75 3a.75.75 0 01.75-.75 8.25 8.25 0 018.25 8.25.75.75 0 01-.75.75h-7.5a.75.75 0 01-.75-.75V3z',
    color: 'danger',
    link: '#'
  }
];

// Recent Products Data
export const recentProducts: RecentProduct[] = [
  {
    id: 1,
    name: 'Poesia...',
    author: 'Pizarnik',
    price: 1800,
    image: '/assets/img/default-150x150.png'
  },
  {
    id: 2,
    name: 'Capitan America',
    author: 'Marvel',
    price: 700,
    image: '/assets/img/default-150x150.png'
  }
];

// Comments Data
export const comments: Comment[] = [
  {
    id: 1,
    user: 'Diego',
    message: 'Muy buena pagina para encontrar tus libros la recomiendo',
    timestamp: '23 Jan 2:00 pm',
    avatar: '/assets/img/user1-128x128.jpg'
  },
  {
    id: 2,
    user: 'Estefany',
    message: 'Si puedes conseguir desde poesia hasta comics',
    timestamp: '23 Jan 2:05 pm',
    avatar: '/assets/img/user3-128x128.jpg',
    isOwn: true
  },
  {
    id: 3,
    user: 'Diego',
    message: 'Me encanta la pagina es muy dinamica',
    timestamp: '23 Jan 5:37 pm',
    avatar: '/assets/img/user1-128x128.jpg'
  }
];

// Info Boxes Data
export const infoBoxes: InfoBoxData[] = [
  {
    id: 'inventario-total',
    title: 'Inventario Total',
    value: 300,
    icon: 'bi-tag-fill',
    color: 'warning'
  },
  {
    id: 'publicaciones',
    title: 'Publicaciones',
    value: 92,
    icon: 'bi-heart-fill',
    color: 'success'
  },
  {
    id: 'ventas-mes',
    title: 'Ventas al mes',
    value: 1181,
    icon: 'bi-cloud-row-up',
    color: 'danger'
  },
  {
    id: 'mensajes-clientes',
    title: 'Mensajes con clientes',
    value: 121,
    icon: 'bi-chat-fill',
    color: 'info'
  }
];

// Categories Data
export const categoriesData: CategoryData[] = [
  {
    name: 'Comics',
    value: 44,
    percentage: -12,
    trend: 'down'
  },
  {
    name: 'Poesia',
    value: 55,
    percentage: 4,
    trend: 'up'
  },
  {
    name: 'Infantil',
    value: 13,
    percentage: 0,
    trend: 'neutral'
  }
];

// Chart Data
export const salesChartData = {
  series: [
    {
      name: "Ventas al mes",
      data: [28, 48, 40, 19, 86, 27, 90],
    },
    {
      name: "Compras al mes", 
      data: [65, 59, 80, 81, 56, 55, 40],
    },
  ],
  categories: [
    "2025-01-01",
    "2025-02-01", 
    "2025-03-01",
    "2025-04-01",
    "2025-05-01",
    "2025-06-01",
    "2025-07-01",
  ]
};

export const pieChartData = {
  series: [44, 55, 13],
  labels: ['Comics', 'Poesia', 'Infantil'],
  colors: ['#dc3545', '#198754', '#0dcaf0']
};