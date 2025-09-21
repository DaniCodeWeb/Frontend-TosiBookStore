// src/scripts/admin/app.ts

/**
 * Main application integration script
 * Manages communication between Astro islands and global app state
 */

import { SidebarManager } from '../../scripts/admin/dashboard/sidebar';
import { NotificationManager } from '../../scripts/admin/dashboard/topbar';

// Global app state
interface AppState {
  sidebarVisible: boolean;
  currentUser: any;
  notifications: any[];
  theme: 'light' | 'dark';
}

// Type for event callbacks
type EventCallback = (data?: any) => void;

class DashboardApp {
  private static instance: DashboardApp;
  private state: AppState;
  private sidebarManager: SidebarManager;
  private notificationManager: NotificationManager;
  private eventBus: Map<string, EventCallback[]> = new Map();

  private constructor() {
    this.state = {
      sidebarVisible: false,
      currentUser: null,
      notifications: [],
      theme: 'light'
    };

    this.sidebarManager = SidebarManager.getInstance();
    this.notificationManager = NotificationManager.getInstance();

    this.init();
  }

  static getInstance(): DashboardApp {
    if (!DashboardApp.instance) {
      DashboardApp.instance = new DashboardApp();
    }
    return DashboardApp.instance;
  }

  private init(): void {
    if (typeof window === 'undefined') return;

    // Initialize theme
    this.initializeTheme();

    // Setup global event listeners
    this.setupGlobalListeners();

    // Setup custom events for React components
    this.setupCustomEvents();

    // Initialize sidebar state based on device
    this.initializeSidebarState();

    console.log('🚀 Dashboard App initialized');
  }

  private initializeTheme(): void {
    const savedTheme = localStorage.getItem('dashboard-theme') as 'light' | 'dark';
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    
    this.state.theme = savedTheme || systemTheme;
    document.documentElement.setAttribute('data-theme', this.state.theme);
  }

  private setupGlobalListeners(): void {
    // Handle resize events
    window.addEventListener('resize', this.handleResize.bind(this));

    // Handle visibility change
    document.addEventListener('visibilitychange', this.handleVisibilityChange.bind(this));

    // Handle before unload
    window.addEventListener('beforeunload', this.handleBeforeUnload.bind(this));

    // Handle sidebar toggle from any component
    window.addEventListener('sidebar:toggle', this.handleSidebarToggle.bind(this));

    // Handle notifications
    window.addEventListener('notification:show', this.handleShowNotification.bind(this));
  }

  private setupCustomEvents(): void {
    // Custom event to communicate with React components
    const sidebarToggleEvent = new CustomEvent('app:sidebar-toggle', {
      detail: { visible: this.state.sidebarVisible }
    });

    // Make functions available globally for React components
    (window as any).dashboardApp = {
      toggleSidebar: () => this.toggleSidebar(),
      showNotification: (notification: any) => this.showNotification(notification),
      getCurrentTheme: () => this.state.theme,
      setTheme: (theme: 'light' | 'dark') => this.setTheme(theme)
    };
  }

  private initializeSidebarState(): void {
    const isMobile = window.innerWidth <= 768;
    this.state.sidebarVisible = !isMobile;
  }

  // Event handlers
  private handleResize(): void {
    const isMobile = window.innerWidth <= 768;
    
    // Auto-hide sidebar on mobile
    if (isMobile && this.state.sidebarVisible) {
      this.toggleSidebar();
    }
    
    // Auto-show sidebar on desktop
    if (!isMobile && !this.state.sidebarVisible) {
      this.toggleSidebar();
    }

    this.emit('app:resize', { width: window.innerWidth, isMobile });
  }

  private handleVisibilityChange(): void {
    if (document.hidden) {
      console.log('👁️ App hidden');
    } else {
      console.log('👁️ App visible');
      // Refresh data when app becomes visible
      this.emit('app:focus');
    }
  }

  private handleBeforeUnload(): void {
    // Save any pending state
    localStorage.setItem('dashboard-theme', this.state.theme);
  }

  private handleSidebarToggle(event: any): void {
    this.toggleSidebar();
  }

  private handleShowNotification(event: any): void {
    this.showNotification(event.detail);
  }

  // Public methods
  public toggleSidebar(): void {
    this.state.sidebarVisible = !this.state.sidebarVisible;
    
    // Emit event for React components
    this.emit('sidebar:toggle', { visible: this.state.sidebarVisible });
    
    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('app:sidebar-toggle', {
      detail: { visible: this.state.sidebarVisible }
    }));

    console.log(`📱 Sidebar ${this.state.sidebarVisible ? 'opened' : 'closed'}`);
  }

  public showNotification(notification: any): void {
    this.notificationManager.showToast(notification);
    this.state.notifications.unshift(notification);
    
    // Keep only last 10 notifications
    if (this.state.notifications.length > 10) {
      this.state.notifications = this.state.notifications.slice(0, 10);
    }

    this.emit('notification:new', notification);
  }

  public setTheme(theme: 'light' | 'dark'): void {
    this.state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dashboard-theme', theme);
    
    this.emit('theme:change', { theme });
    console.log(`🎨 Theme changed to ${theme}`);
  }

  public getState(): Readonly<AppState> {
    return { ...this.state };
  }

  // Event bus methods
  public on(event: string, callback: EventCallback): void {
    if (!this.eventBus.has(event)) {
      this.eventBus.set(event, []);
    }
    this.eventBus.get(event)!.push(callback);
  }

  public off(event: string, callback: EventCallback): void {
    const callbacks = this.eventBus.get(event);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  private emit(event: string, data?: any): void {
    const callbacks = this.eventBus.get(event);
    if (callbacks) {
      callbacks.forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error in event callback for ${event}:`, error);
        }
      });
    }
  }
}

// Initialize the app
const app = DashboardApp.getInstance();

// Make it available globally for debugging
(window as any).app = app;

// Setup keyboard shortcuts
document.addEventListener('keydown', (e) => {
  // Ctrl/Cmd + K for search (future feature)
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    console.log('🔍 Search shortcut triggered');
  }

  // Ctrl/Cmd + B for sidebar toggle
  if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
    e.preventDefault();
    app.toggleSidebar();
  }

  // Escape to close modals/dropdowns
  if (e.key === 'Escape') {
    window.dispatchEvent(new CustomEvent('app:escape'));
  }
});

// Development helpers
if (process.env.NODE_ENV === 'development') {
  // Hot reload support
  if (import.meta.hot) {
    import.meta.hot.accept();
  }

  // Debug logging - Fixed: explicitly typed parameter
  app.on('*', (data: any) => {
    console.log('🐛 App Event:', data);
  });
}

export default app;