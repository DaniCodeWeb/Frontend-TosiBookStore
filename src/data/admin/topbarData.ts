// src/data/admin/topbarData.ts

export interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  icon: string;
  type: 'success' | 'info' | 'primary' | 'warning' | 'danger';
}

export interface NotificationGroup {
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

// Notifications Data
export const notifications: NotificationGroup = {
  sales: [
    { 
      id: 1, 
      title: "Nueva venta", 
      message: "Venta #1234 procesada correctamente", 
      time: "hace 3 minutos", 
      icon: "bi-cart-check-fill", 
      type: "success" 
    },
    { 
      id: 2, 
      title: "Nueva venta", 
      message: "Venta #1235 procesada correctamente", 
      time: "hace 1 hora", 
      icon: "bi-cart-check-fill", 
      type: "success" 
    }
  ],
  purchases: [
    { 
      id: 1, 
      title: "Nueva compra", 
      message: "Compra #567 registrada", 
      time: "hace 30 minutos", 
      icon: "bi-bag-check-fill", 
      type: "info" 
    }
  ],
  users: [
    { 
      id: 1, 
      title: "Nuevo usuario", 
      message: "Ana López se ha registrado", 
      time: "hace 2 horas", 
      icon: "bi-person-plus-fill", 
      type: "primary" 
    }
  ]
};

// User Data
export const userData: UserData = {
  name: "Diego",
  role: "Administrador Tosibookstore",
  memberSince: "Nov. 2023",
  avatar: "/src/assets/img/TosiBook2_2.png",
  salesCount: 245,
  followers: 12,
  friends: 8
};

// Helper function to count total notifications
export const getTotalNotifications = (notifications: NotificationGroup): number => {
  return notifications.sales.length + notifications.purchases.length + notifications.users.length;
};

