export type NotificationType = 'success' | 'info' | 'primary' | 'warning' | 'danger';

export interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  icon: string;
  type: NotificationType;
}

export interface NotificationData {
  sales: Notification[];
  purchases: Notification[];
  users: Notification[];
}