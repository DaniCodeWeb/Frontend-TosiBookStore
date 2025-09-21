// ===================================
// src/scripts/admin/topbar.ts

/**
 * Topbar utilities and notification management
 */

export interface ToastNotification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'danger' | 'primary';
  title: string;
  message: string;
  duration?: number;
}

// Notification management
export class NotificationManager {
  private static instance: NotificationManager;
  private toasts: ToastNotification[] = [];
  private container: HTMLElement | null = null;

  private constructor() {
    this.createContainer();
  }

  static getInstance(): NotificationManager {
    if (!NotificationManager.instance) {
      NotificationManager.instance = new NotificationManager();
    }
    return NotificationManager.instance;
  }

  private createContainer(): void {
    if (typeof window === 'undefined') return;

    this.container = document.createElement('div');
    this.container.id = 'toast-container';
    this.container.style.cssText = `
      position: fixed;
      bottom: 16px;
      right: 16px;
      left: 16px;
      z-index: 1100;
      pointer-events: none;
    `;
    document.body.appendChild(this.container);
  }

  showToast(notification: ToastNotification): void {
    if (!this.container) return;

    const toastElement = this.createToastElement(notification);
    this.container.appendChild(toastElement);

    // Animate in
    requestAnimationFrame(() => {
      toastElement.classList.add('show');
    });

    // Auto remove
    const duration = notification.duration || 5000;
    setTimeout(() => {
      this.removeToast(notification.id);
    }, duration);
  }

  private createToastElement(notification: ToastNotification): HTMLElement {
    const toast = document.createElement('div');
    toast.id = notification.id;
    toast.className = 'toast';
    toast.style.cssText = `
      background: white;
      border-radius: 8px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.15);
      margin-bottom: 8px;
      overflow: hidden;
      transform: translateX(100%);
      transition: transform 0.3s ease;
      pointer-events: all;
    `;

    const header = document.createElement('div');
    header.className = `toast-header toast-${notification.type}`;
    header.style.cssText = `
      padding: 8px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 13px;
      font-weight: 600;
      color: white;
      background: ${this.getTypeColor(notification.type)};
    `;

    const title = document.createElement('strong');
    title.textContent = notification.title;

    const time = document.createElement('small');
    time.textContent = 'Ahora';

    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    closeBtn.style.cssText = `
      background: none;
      border: none;
      color: rgba(255,255,255,0.8);
      font-size: 16px;
      cursor: pointer;
      padding: 0;
      width: 20px;
      height: 20px;
    `;
    closeBtn.onclick = () => this.removeToast(notification.id);

    header.appendChild(title);
    header.appendChild(time);
    header.appendChild(closeBtn);

    const body = document.createElement('div');
    body.className = 'toast-body';
    body.textContent = notification.message;
    body.style.cssText = `
      padding: 12px;
      font-size: 14px;
      color: #495057;
    `;

    toast.appendChild(header);
    toast.appendChild(body);

    return toast;
  }

  private getTypeColor(type: string): string {
    const colors = {
      success: '#28a745',
      info: '#17a2b8',
      warning: '#ffc107',
      danger: '#dc3545',
      primary: '#007bff'
    };
    return colors[type as keyof typeof colors] || colors.primary;
  }

  removeToast(id: string): void {
    const toast = document.getElementById(id);
    if (toast) {
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }
  }
}

// Fullscreen utilities
export const toggleFullscreen = async (): Promise<void> => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    }
  } catch (error) {
    console.error('Error toggling fullscreen:', error);
  }
};

// Theme utilities
export const getSystemTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};