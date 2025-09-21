// src/data/admin/userManagementData.ts

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Cliente';
  status: 'Activo' | 'Inactivo';
  lastLogin: string;
  registrationDate: string;
  avatar?: string;
}

export interface UserFilters {
  searchText: string;
  role: string;
  status: string;
}

export interface UserFormData {
  name: string;
  email: string;
  password?: string;
  role: 'Admin' | 'Editor' | 'Cliente';
  status: 'Activo' | 'Inactivo';
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

// Datos simulados de usuarios
export const mockUsers: User[] = [
  {
    id: 1,
    name: "Carlos Martinez",
    email: "carlos@example.com",
    role: "Admin",
    status: "Activo",
    lastLogin: "2025-05-18 10:30:15",
    registrationDate: "2025-01-15",
    avatar: "/assets/img/user1-128x128.jpg"
  },
  {
    id: 2,
    name: "María Rodriguez",
    email: "maria@example.com",
    role: "Editor",
    status: "Activo",
    lastLogin: "2025-05-19 09:15:22",
    registrationDate: "2025-02-03"
  },
  {
    id: 3,
    name: "Juan Perez",
    email: "juan@example.com",
    role: "Cliente",
    status: "Inactivo",
    lastLogin: "2025-05-10 14:45:30",
    registrationDate: "2025-01-20"
  },
  {
    id: 4,
    name: "Ana Lopez",
    email: "ana@example.com",
    role: "Editor",
    status: "Activo",
    lastLogin: "2025-05-17 16:20:45",
    registrationDate: "2025-03-12"
  },
  {
    id: 5,
    name: "Diego Sanchez",
    email: "diego@example.com",
    role: "Cliente",
    status: "Activo",
    lastLogin: "2025-05-18 11:05:33",
    registrationDate: "2025-02-28"
  }
];

// Opciones para filtros
export const roleOptions: Array<{ value: string; label: string }> = [
  { value: 'todos', label: 'Todos los roles' },
  { value: 'Admin', label: 'Admin' },
  { value: 'Editor', label: 'Editor' },
  { value: 'Cliente', label: 'Cliente' }
];

export const statusOptions: Array<{ value: string; label: string }> = [
  { value: 'todos', label: 'Todos los estados' },
  { value: 'Activo', label: 'Activo' },
  { value: 'Inactivo', label: 'Inactivo' }
];

// Funciones de utilidad
export const getRoleBadgeColor = (role: string): string => {
  switch (role) {
    case 'Admin':
      return 'danger';
    case 'Editor':
      return 'warning';
    case 'Cliente':
      return 'info';
    default:
      return 'secondary';
  }
};

export const getStatusBadgeColor = (status: string): string => {
  return status === 'Activo' ? 'success' : 'secondary';
};

// Función para filtrar usuarios
export const filterUsers = (users: User[], filters: UserFilters): User[] => {
  return users.filter(user => {
    const matchesSearch = !filters.searchText || 
      user.name.toLowerCase().includes(filters.searchText.toLowerCase()) ||
      user.email.toLowerCase().includes(filters.searchText.toLowerCase());
    
    const matchesRole = filters.role === 'todos' || user.role === filters.role;
    const matchesStatus = filters.status === 'todos' || user.status === filters.status;
    
    return matchesSearch && matchesRole && matchesStatus;
  });
};

// Función para paginar usuarios
export const paginateUsers = (
  users: User[], 
  page: number, 
  itemsPerPage: number = 10
): { users: User[]; pagination: PaginationInfo } => {
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedUsers = users.slice(startIndex, endIndex);
  
  return {
    users: paginatedUsers,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(users.length / itemsPerPage),
      totalItems: users.length,
      itemsPerPage
    }
  };
};