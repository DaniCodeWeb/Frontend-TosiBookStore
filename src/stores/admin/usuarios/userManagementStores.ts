// src/stores/admin/userManagementStores.ts

import { atom, computed, map } from 'nanostores';
import type { User, UserFilters, PaginationInfo, UserFormData } from '../../../data/admin/usuarios/userManagementData';
import { mockUsers, filterUsers, paginateUsers } from '../../../data/admin/usuarios/userManagementData';

// Estados principales
export const usersStore = atom<User[]>(mockUsers);
export const filtersStore = atom<UserFilters>({
  searchText: '',
  role: 'todos',
  status: 'todos'
});
export const currentPageStore = atom<number>(1);
export const itemsPerPageStore = atom<number>(10);
export const isLoadingStore = atom<boolean>(false);

// Store para el modal actual
export const modalStore = atom<{
  type: 'none' | 'create' | 'view' | 'edit' | 'delete';
  user: User | null;
}>({
  type: 'none',
  user: null
});

// Store para el formulario
export const formDataStore = map<UserFormData>({
  name: '',
  email: '',
  password: '',
  role: 'Cliente',
  status: 'Activo'
});

// Store para errores del formulario
export const formErrorsStore = map<Record<string, string>>({});

// Store para notificaciones
export const notificationStore = atom<{
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  show: boolean;
}>({
  message: '',
  type: 'info',
  show: false
});

// Computed stores
export const filteredUsersStore = computed(
  [usersStore, filtersStore],
  (users, filters) => filterUsers(users, filters)
);

export const paginatedUsersStore = computed(
  [filteredUsersStore, currentPageStore, itemsPerPageStore],
  (users, currentPage, itemsPerPage) => paginateUsers(users, currentPage, itemsPerPage)
);

// Actions - Funciones regulares que manipulan los stores
export const updateFilters = (newFilters: Partial<UserFilters>): void => {
  const currentFilters = filtersStore.get();
  filtersStore.set({ ...currentFilters, ...newFilters });
  // Reset página cuando se cambian los filtros
  currentPageStore.set(1);
};

export const setSearchText = (searchText: string): void => {
  const currentFilters = filtersStore.get();
  filtersStore.set({ ...currentFilters, searchText });
  currentPageStore.set(1);
};

export const setRoleFilter = (role: string): void => {
  const currentFilters = filtersStore.get();
  filtersStore.set({ ...currentFilters, role });
  currentPageStore.set(1);
};

export const setStatusFilter = (status: string): void => {
  const currentFilters = filtersStore.get();
  filtersStore.set({ ...currentFilters, status });
  currentPageStore.set(1);
};

export const setCurrentPage = (page: number): void => {
  currentPageStore.set(page);
};

export const openModal = (type: 'create' | 'view' | 'edit' | 'delete', user?: User): void => {
  modalStore.set({ type, user: user || null });
};

export const closeModal = (): void => {
  modalStore.set({ type: 'none', user: null });
  // Limpiar formulario y errores
  formDataStore.setKey('name', '');
  formDataStore.setKey('email', '');
  formDataStore.setKey('password', '');
  formDataStore.setKey('role', 'Cliente');
  formDataStore.setKey('status', 'Activo');
  clearFormErrors();
};

export const updateFormData = (field: keyof UserFormData, value: string): void => {
  formDataStore.setKey(field, value);
};

export const setFormData = (data: Partial<UserFormData>): void => {
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined) {
      formDataStore.setKey(key as keyof UserFormData, value as string);
    }
  });
};

export const setFormError = (field: string, error: string): void => {
  formErrorsStore.setKey(field, error);
};

export const clearFormErrors = (): void => {
  formErrorsStore.set({});
};

export const showNotification = (
  message: string, 
  type: 'success' | 'error' | 'warning' | 'info' = 'info'
): void => {
  notificationStore.set({ message, type, show: true });
  // Auto-hide después de 3 segundos
  setTimeout(() => {
    notificationStore.set({ message: '', type: 'info', show: false });
  }, 3000);
};

export const hideNotification = (): void => {
  notificationStore.set({ message: '', type: 'info', show: false });
};

// Acciones CRUD
export const createUser = async (userData: UserFormData): Promise<boolean> => {
  isLoadingStore.set(true);
  
  try {
    // Simular validación
    const errors: Record<string, string> = {};
    
    if (!userData.name.trim()) {
      errors.name = 'El nombre es requerido';
    }
    
    if (!userData.email.trim()) {
      errors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(userData.email)) {
      errors.email = 'El email no es válido';
    }
    
    if (!userData.password || userData.password.length < 6) {
      errors.password = 'La contraseña debe tener al menos 6 caracteres';
    }
    
    // Verificar email único
    const currentUsers = usersStore.get();
    const emailExists = currentUsers.some((user: User) => user.email.toLowerCase() === userData.email.toLowerCase());
    if (emailExists) {
      errors.email = 'Este email ya está registrado';
    }
    
    if (Object.keys(errors).length > 0) {
      Object.entries(errors).forEach(([field, error]) => {
        setFormError(field, error);
      });
      isLoadingStore.set(false);
      return false;
    }
    
    // Simular llamada API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser: User = {
      id: Math.max(...currentUsers.map((u: User) => u.id)) + 1,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      status: userData.status,
      lastLogin: 'Nunca',
      registrationDate: new Date().toISOString().split('T')[0]
    };
    
    usersStore.set([...currentUsers, newUser]);
    showNotification('Usuario creado correctamente', 'success');
    closeModal();
    isLoadingStore.set(false);
    return true;
    
  } catch (error) {
    showNotification('Error al crear usuario', 'error');
    isLoadingStore.set(false);
    return false;
  }
};

export const updateUser = async (userId: number, userData: Partial<UserFormData>): Promise<boolean> => {
  isLoadingStore.set(true);
  
  try {
    // Validación básica
    const errors: Record<string, string> = {};
    
    if (userData.name && !userData.name.trim()) {
      errors.name = 'El nombre es requerido';
    }
    
    if (userData.email && !userData.email.trim()) {
      errors.email = 'El email es requerido';
    } else if (userData.email && !/\S+@\S+\.\S+/.test(userData.email)) {
      errors.email = 'El email no es válido';
    }
    
    // Verificar email único (excluyendo el usuario actual)
    const currentUsers = usersStore.get();
    if (userData.email) {
      const emailExists = currentUsers.some((user: User) => 
        user.id !== userId && user.email.toLowerCase() === userData.email!.toLowerCase()
      );
      if (emailExists) {
        errors.email = 'Este email ya está registrado';
      }
    }
    
    if (Object.keys(errors).length > 0) {
      Object.entries(errors).forEach(([field, error]) => {
        setFormError(field, error);
      });
      isLoadingStore.set(false);
      return false;
    }
    
    // Simular llamada API
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const updatedUsers = currentUsers.map((user: User) => 
      user.id === userId 
        ? { ...user, ...userData }
        : user
    );
    
    usersStore.set(updatedUsers);
    showNotification('Usuario actualizado correctamente', 'success');
    closeModal();
    isLoadingStore.set(false);
    return true;
    
  } catch (error) {
    showNotification('Error al actualizar usuario', 'error');
    isLoadingStore.set(false);
    return false;
  }
};

export const deleteUser = async (userId: number): Promise<boolean> => {
  isLoadingStore.set(true);
  
  try {
    // Simular llamada API
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const currentUsers = usersStore.get();
    const updatedUsers = currentUsers.filter((user: User) => user.id !== userId);
    
    usersStore.set(updatedUsers);
    showNotification('Usuario eliminado correctamente', 'success');
    closeModal();
    isLoadingStore.set(false);
    return true;
    
  } catch (error) {
    showNotification('Error al eliminar usuario', 'error');
    isLoadingStore.set(false);
    return false;
  }
};

// Resetear stores (útil para testing o navegación)
export const resetStores = (): void => {
  usersStore.set(mockUsers);
  filtersStore.set({ searchText: '', role: 'todos', status: 'todos' });
  currentPageStore.set(1);
  closeModal();
  clearFormErrors();
  hideNotification();
};