// stores/notificationStore.ts
import { atom } from 'nanostores';
import type { Notification } from '../../types';

export const $notifications = atom<Notification[]>([]);

export const notificationAPI = {
  show(message: string, type: Notification['type'] = 'info') {
    const notification: Notification = {
      id: Date.now(),
      message,
      type,
      timestamp: Date.now()
    };
    $notifications.set([...$notifications.get(), notification]);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      $notifications.set($notifications.get().filter(n => n.id !== notification.id));
    }, 5000);
  },
  
  remove(id: number) {
    $notifications.set($notifications.get().filter(n => n.id !== id));
  },
  
  clear() {
    $notifications.set([]);
  }
};