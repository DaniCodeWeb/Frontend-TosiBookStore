
// src/data/admin/types.ts - Tipos compartidos
export interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  icon: string;
  type: 'success' | 'info' | 'primary' | 'warning' | 'danger';
}

export interface NotificationData {
  sales: Notification[];
  purchases: Notification[];
  users: Notification[];
}

export interface UserData {
  name: string;
  role: string;
  memberSince: string;
  avatar: string;
  salesCount: number;
  followers: number;
  friends: number;
}

// Props para los componentes
export interface TopbarProps {
  userData: UserData;
  notifications: NotificationData;
  onSidebarToggle?: () => void;
  onProfileClick?: () => void;
  onLogoutClick?: () => void;
  onNotificationClick?: (notification: Notification) => void;
}

export interface SidebarProps {
  currentPath: string;
  mainPage: string;
  page: string;
  sections: any[];
  brandInfo: any;
}

export interface DashboardMainProps {
  title: string;
  currentPage: string;
  dashboardData?: any;
}