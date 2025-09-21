// types/admin/users.ts

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  lastLogin: string;
  registrationDate: string;
  avatar?: string;
}

export type UserRole = 'Admin' | 'Editor' | 'Cliente';
export type UserStatus = 'Activo' | 'Inactivo';

export interface FilterOptions {
  roles: UserRole[];
  statuses: UserStatus[];
}

export interface UserFilters {
  search: string;
  role: string;
  status: string;
}

export interface NewUserData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  status: UserStatus;
}

export interface EditUserData {
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  resetPassword: boolean;
  newPassword: string;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalUsers: number;
  usersPerPage: number;
}

export interface SortConfig {
  key: keyof User | null;
  direction: 'asc' | 'desc';
}

export interface UserTableProps {
  initialUsers: User[];
  filterOptions: FilterOptions;
  path: string;
  onUserCreated?: (user: User) => void;
  onUserUpdated?: (user: User) => void;
  onUserDeleted?: (userId: number) => void;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface CreateUserModalProps extends ModalProps {
  onSave: () => void;
  userData: NewUserData;
  onUserDataChange: (data: NewUserData) => void;
  filterOptions: FilterOptions;
}

export interface ViewUserModalProps extends ModalProps {
  user: User;
  path: string;
}

export interface EditUserModalProps extends ModalProps {
  onSave: () => void;
  userData: EditUserData;
  onUserDataChange: (data: EditUserData) => void;
  filterOptions: FilterOptions;
}

export interface DeleteUserModalProps extends ModalProps {
  onConfirm: () => void;
  userName: string;
}

export interface NotificationConfig {
  message: string;
  type: 'success' | 'danger' | 'warning' | 'info';
  duration?: number;
}

export interface UserActionEvent {
  type: 'create' | 'update' | 'delete' | 'view';
  user: User;
  timestamp: Date;
}

// Utilidades de validación
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export interface UserValidationRules {
  name: {
    required: boolean;
    minLength: number;
    maxLength: number;
  };
  email: {
    required: boolean;
    pattern: RegExp;
  };
  password: {
    required: boolean;
    minLength: number;
    requireSpecialChar: boolean;
    requireNumber: boolean;
  };
}

// Estados de carga
export interface LoadingState {
  isLoading: boolean;
  operation: 'create' | 'update' | 'delete' | 'fetch' | null;
  message?: string;
}

export interface ErrorState {
  hasError: boolean;
  message: string;
  code?: string;
}

// Configuración de la tabla
export interface TableConfig {
  showId: boolean;
  showAvatar: boolean;
  showLastLogin: boolean;
  showRegistrationDate: boolean;
  enableSorting: boolean;
  enableFiltering: boolean;
  enablePagination: boolean;
  itemsPerPage: number;
}

// Permisos de usuario
export interface UserPermissions {
  canCreate: boolean;
  canView: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canManageRoles: boolean;
}

// Configuración de exportación
export interface ExportConfig {
  format: 'csv' | 'excel' | 'pdf';
  includeFilters: boolean;
  columns: (keyof User)[];
  filename?: string;
}

// Configuración de importación
export interface ImportConfig {
  format: 'csv' | 'excel';
  hasHeaders: boolean;
  mapping: Record<string, keyof User>;
  validateData: boolean;
}