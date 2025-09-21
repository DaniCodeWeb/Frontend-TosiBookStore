// ===================================
// src/scripts/admin/sidebar.ts

/**
 * Sidebar utilities and navigation management
 */

// Navigation state management
export class SidebarManager {
  private static instance: SidebarManager;
  private openMenus: Set<string> = new Set();
  private currentPath: string = '';
  private callbacks: Map<string, Function[]> = new Map();

  private constructor() {
    if (typeof window !== 'undefined') {
      this.currentPath = window.location.pathname;
    }
  }

  static getInstance(): SidebarManager {
    if (!SidebarManager.instance) {
      SidebarManager.instance = new SidebarManager();
    }
    return SidebarManager.instance;
  }

  // Menu state management
  toggleMenu(menuId: string): void {
    if (this.openMenus.has(menuId)) {
      this.openMenus.delete(menuId);
    } else {
      this.openMenus.add(menuId);
    }
    this.notifyCallbacks('menuToggle', { menuId, isOpen: this.openMenus.has(menuId) });
  }

  isMenuOpen(menuId: string): boolean {
    return this.openMenus.has(menuId);
  }

  closeAllMenus(): void {
    this.openMenus.clear();
    this.notifyCallbacks('menuToggle', { menuId: 'all', isOpen: false });
  }

  // Navigation utilities
  navigateTo(path: string): void {
    this.currentPath = path;
    if (typeof window !== 'undefined') {
      window.location.href = path;
    }
  }

  isCurrentPath(path: string): boolean {
    return this.currentPath === path;
  }

  // Event management
  on(event: string, callback: Function): void {
    if (!this.callbacks.has(event)) {
      this.callbacks.set(event, []);
    }
    this.callbacks.get(event)!.push(callback);
  }

  off(event: string, callback: Function): void {
    const callbacks = this.callbacks.get(event);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  private notifyCallbacks(event: string, data: any): void {
    const callbacks = this.callbacks.get(event);
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }
  }
}

// Accessibility utilities
export const trapFocus = (element: HTMLElement): (() => void) => {
  const focusableElements = element.querySelectorAll(
    'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select'
  );
  
  const firstFocusableElement = focusableElements[0] as HTMLElement;
  const lastFocusableElement = focusableElements[focusableElements.length - 1] as HTMLElement;

  const handleTabKey = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;

    if (e.shiftKey) {
      if (document.activeElement === firstFocusableElement) {
        lastFocusableElement.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastFocusableElement) {
        firstFocusableElement.focus();
        e.preventDefault();
      }
    }
  };

  element.addEventListener('keydown', handleTabKey);

  return () => {
    element.removeEventListener('keydown', handleTabKey);
  };
};

// Mobile navigation utilities
export const isMobileDevice = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.innerWidth <= 768;
};

export const preventBodyScroll = (prevent: boolean): void => {
  if (typeof document === 'undefined') return;
  
  if (prevent) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
};

// Animation utilities
export const slideInFromLeft = (element: HTMLElement, duration: number = 300): Promise<void> => {
  return new Promise(resolve => {
    element.style.transform = 'translateX(-100%)';
    element.style.transition = `transform ${duration}ms ease-out`;
    
    requestAnimationFrame(() => {
      element.style.transform = 'translateX(0)';
      setTimeout(resolve, duration);
    });
  });
};

export const slideOutToLeft = (element: HTMLElement, duration: number = 300): Promise<void> => {
  return new Promise(resolve => {
    element.style.transition = `transform ${duration}ms ease-in`;
    element.style.transform = 'translateX(-100%)';
    setTimeout(resolve, duration);
  });
};

// URL utilities
export const isExternalUrl = (url: string): boolean => {
  try {
    const urlObj = new URL(url, window.location.origin);
    return urlObj.origin !== window.location.origin;
  } catch {
    return false;
  }
};

export const getRouteDepth = (path: string): number => {
  return path.split('/').filter(segment => segment.length > 0).length;
};