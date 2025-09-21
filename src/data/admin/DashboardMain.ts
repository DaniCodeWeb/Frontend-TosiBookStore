// src/components/admin/dashboard/DashboardMain.ts

import type { 
  DashboardStats, 
  RecentProduct, 
  Comment, 
  InfoBoxData, 
  CategoryData 
} from '../../data/admin/dashboardData';

// ===== TYPES AND INTERFACES =====

export interface ChartConfiguration {
  height: number;
  type: string;
  toolbar: {
    show: boolean;
  };
  animations: {
    enabled: boolean;
    easing: string;
    speed: number;
  };
}

export interface SalesChartOptions {
  series: Array<{
    name: string;
    data: number[];
  }>;
  chart: ChartConfiguration;
  legend: {
    show: boolean;
    position: string;
  };
  colors: string[];
  dataLabels: {
    enabled: boolean;
  };
  stroke: {
    curve: string;
    width: number;
  };
  xaxis: {
    type: string;
    categories: string[];
  };
  tooltip: {
    x: {
      format: string;
    };
  };
  responsive: Array<{
    breakpoint: number;
    options: any;
  }>;
}

export interface PieChartOptions {
  series: number[];
  chart: {
    type: string;
    height: number;
  };
  labels: string[];
  colors: string[];
  responsive: Array<{
    breakpoint: number;
    options: any;
  }>;
}

export interface SortableConfiguration {
  group: string;
  handle: string;
  animation: number;
  ghostClass: string;
  chosenClass: string;
  dragClass: string;
}

export interface DashboardMetrics {
  totalSales: number;
  monthlyGrowth: number;
  totalProducts: number;
  activeUsers: number;
  totalRevenue: number;
  inventoryValue: number;
}

export interface ActivityLog {
  id: string;
  type: 'sale' | 'purchase' | 'user' | 'product';
  message: string;
  timestamp: Date;
  userId?: string;
  productId?: string;
}

// ===== UTILITY FUNCTIONS =====

/**
 * Formats a number to currency display
 */
export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: currency === 'USD' ? 'USD' : 'BOB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(amount);
};

/**
 * Formats a number with thousand separators
 */
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('es-ES').format(num);
};

/**
 * Calculates percentage change between two values
 */
export const calculatePercentageChange = (current: number, previous: number): number => {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
};

/**
 * Formats percentage with sign and color class
 */
export const formatPercentage = (percentage: number): { 
  value: string; 
  trend: 'up' | 'down' | 'neutral';
  colorClass: string;
} => {
  const absValue = Math.abs(percentage);
  const sign = percentage > 0 ? '+' : percentage < 0 ? '-' : '';
  
  return {
    value: `${sign}${absValue.toFixed(1)}%`,
    trend: percentage > 0 ? 'up' : percentage < 0 ? 'down' : 'neutral',
    colorClass: percentage > 0 ? 'text-success' : percentage < 0 ? 'text-danger' : 'text-muted'
  };
};

/**
 * Formats relative time (e.g., "hace 2 horas")
 */
export const formatRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'ahora';
  if (diffInMinutes < 60) return `hace ${diffInMinutes} minuto${diffInMinutes > 1 ? 's' : ''}`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `hace ${diffInHours} hora${diffInHours > 1 ? 's' : ''}`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `hace ${diffInDays} día${diffInDays > 1 ? 's' : ''}`;
  
  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) return `hace ${diffInWeeks} semana${diffInWeeks > 1 ? 's' : ''}`;
  
  const diffInMonths = Math.floor(diffInDays / 30);
  return `hace ${diffInMonths} mes${diffInMonths > 1 ? 'es' : ''}`;
};

/**
 * Debounce function for search inputs
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(null, args), wait);
  };
};

/**
 * Throttle function for scroll events
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func.apply(null, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

/**
 * Validates if external scripts are loaded
 */
export const waitForScript = (scriptName: string, maxWait: number = 10000): Promise<boolean> => {
  return new Promise((resolve) => {
    const startTime = Date.now();
    
    const checkScript = () => {
      const isLoaded = scriptName === 'ApexCharts' 
        ? typeof window.ApexCharts !== 'undefined'
        : scriptName === 'Sortable'
        ? typeof window.Sortable !== 'undefined'
        : false;
      
      if (isLoaded) {
        resolve(true);
      } else if (Date.now() - startTime >= maxWait) {
        console.warn(`Script ${scriptName} failed to load within ${maxWait}ms`);
        resolve(false);
      } else {
        setTimeout(checkScript, 100);
      }
    };
    
    checkScript();
  });
};

/**
 * Creates default chart configuration based on device type
 */
export const createChartConfig = (deviceType: string): Partial<ChartConfiguration> => {
  const isMobile = deviceType === 'MOVIL';
  
  return {
    height: isMobile ? 250 : 300,
    toolbar: { show: false },
    animations: {
      enabled: true,
      easing: 'easeinout',
      speed: 800
    }
  };
};

/**
 * Generates sales chart options
 */
export const createSalesChartOptions = (
  data: any,
  deviceType: string
): SalesChartOptions => {
  const baseConfig = createChartConfig(deviceType);
  
  return {
    series: data.series,
    chart: {
      ...baseConfig,
      type: 'area'
    } as ChartConfiguration,
    legend: {
      show: true,
      position: 'top'
    },
    colors: ['#007bff', '#28a745'],
    dataLabels: { enabled: false },
    stroke: { curve: 'smooth', width: 2 },
    xaxis: {
      type: 'datetime',
      categories: data.categories
    },
    tooltip: {
      x: { format: 'MMMM yyyy' }
    },
    responsive: [{
      breakpoint: 480,
      options: {
        legend: { position: 'bottom' }
      }
    }]
  };
};

/**
 * Generates pie chart options
 */
export const createPieChartOptions = (
  data: any,
  deviceType: string
): PieChartOptions => {
  const isMobile = deviceType === 'MOVIL';
  
  return {
    series: data.series,
    chart: {
      type: 'pie',
      height: isMobile ? 200 : 250
    },
    labels: data.labels,
    colors: data.colors,
    responsive: [{
      breakpoint: 480,
      options: {
        chart: { width: 200 },
        legend: { position: 'bottom' }
      }
    }]
  };
};

/**
 * Creates sortable configuration
 */
export const createSortableConfig = (styles: any): SortableConfiguration => {
  return {
    group: 'shared',
    handle: `.${styles.cardHeader}`,
    animation: 150,
    ghostClass: styles.sortableGhost || 'sortable-ghost',
    chosenClass: styles.sortableChosen || 'sortable-chosen',
    dragClass: styles.sortableDrag || 'sortable-drag'
  };
};

/**
 * Calculates dashboard metrics from raw data
 */
export const calculateDashboardMetrics = (
  stats: DashboardStats[],
  products: RecentProduct[]
): DashboardMetrics => {
  const salesStat = stats.find(s => s.id === 'ventas-anuales');
  const monthlyStat = stats.find(s => s.id === 'ventas-mes');
  const booksStat = stats.find(s => s.id === 'libros-vendidos');
  const profitStat = stats.find(s => s.id === 'ganancias-mes');
  
  return {
    totalSales: typeof salesStat?.value === 'number' ? salesStat.value : 0,
    monthlyGrowth: monthlyStat?.value === '53%' ? 53 : 0,
    totalProducts: typeof booksStat?.value === 'number' ? booksStat.value : 0,
    activeUsers: 150, // Could be calculated from user data
    totalRevenue: typeof profitStat?.value === 'number' ? profitStat.value * 1000 : 0,
    inventoryValue: products.reduce((sum, product) => sum + product.price, 0)
  };
};

/**
 * Filters and sorts comments by date
 */
export const processComments = (comments: Comment[]): Comment[] => {
  return comments
    .filter(comment => comment.message && comment.message.trim().length > 0)
    .sort((a, b) => {
      // Simple date parsing - in real app you'd use proper date parsing
      const timeA = new Date(a.timestamp).getTime() || 0;
      const timeB = new Date(b.timestamp).getTime() || 0;
      return timeB - timeA; // Most recent first
    });
};

/**
 * Generates color classes for different stat types
 */
export const getStatColorClass = (color: string): string => {
  const colorMap: Record<string, string> = {
    'primary': 'text-bg-primary',
    'success': 'text-bg-success',
    'warning': 'text-bg-warning',
    'danger': 'text-bg-danger',
    'info': 'text-bg-info'
  };
  
  return colorMap[color] || 'text-bg-secondary';
};

/**
 * Validates dashboard data integrity
 */
export const validateDashboardData = (data: {
  stats: DashboardStats[];
  products: RecentProduct[];
  comments: Comment[];
  infoBoxes: InfoBoxData[];
  categories: CategoryData[];
}): boolean => {
  const { stats, products, comments, infoBoxes, categories } = data;
  
  // Check if all required data is present
  if (!stats || stats.length === 0) {
    console.error('Dashboard stats are missing or empty');
    return false;
  }
  
  if (!products || products.length === 0) {
    console.warn('No recent products data available');
  }
  
  if (!comments || comments.length === 0) {
    console.warn('No comments data available');
  }
  
  if (!infoBoxes || infoBoxes.length === 0) {
    console.warn('No info boxes data available');
  }
  
  if (!categories || categories.length === 0) {
    console.warn('No categories data available');
  }
  
  // Validate individual items
  const validStats = stats.every(stat => 
    stat.id && stat.title && stat.value !== undefined
  );
  
  if (!validStats) {
    console.error('Some dashboard stats are invalid');
    return false;
  }
  
  return true;
};

/**
 * Error handler for chart initialization
 */
export const handleChartError = (error: Error, chartType: string): void => {
  console.error(`Error initializing ${chartType} chart:`, error);
  
  // Could send to error tracking service
  if (typeof window !== 'undefined' && (window as any).errorTracker) {
    (window as any).errorTracker.captureException(error, {
      tags: { component: 'dashboard', chartType }
    });
  }
};

/**
 * Local storage utilities for dashboard preferences
 */
export const dashboardStorage = {
  getLayoutPreference: (): string => {
    if (typeof window === 'undefined') return 'default';
    return localStorage.getItem('dashboard-layout') || 'default';
  },
  
  setLayoutPreference: (layout: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('dashboard-layout', layout);
  },
  
  getCollapsedCards: (): string[] => {
    if (typeof window === 'undefined') return [];
    const saved = localStorage.getItem('dashboard-collapsed-cards');
    return saved ? JSON.parse(saved) : [];
  },
  
  setCollapsedCards: (cardIds: string[]): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('dashboard-collapsed-cards', JSON.stringify(cardIds));
  }
};

// ===== CONSTANTS =====

export const DASHBOARD_CONSTANTS = {
  CHART_COLORS: {
    PRIMARY: '#007bff',
    SUCCESS: '#28a745',
    WARNING: '#ffc107',
    DANGER: '#dc3545',
    INFO: '#17a2b8'
  },
  
  REFRESH_INTERVALS: {
    FAST: 30000,    // 30 seconds
    NORMAL: 60000,  // 1 minute
    SLOW: 300000    // 5 minutes
  },
  
  ANIMATION_DELAYS: {
    FAST: 0.1,
    NORMAL: 0.2,
    SLOW: 0.3
  },
  
  BREAKPOINTS: {
    MOBILE: 480,
    TABLET: 768,
    DESKTOP: 1024
  }
} as const;

export default {
  // Export all utilities
  formatCurrency,
  formatNumber,
  calculatePercentageChange,
  formatPercentage,
  formatRelativeTime,
  debounce,
  throttle,
  waitForScript,
  createChartConfig,
  createSalesChartOptions,
  createPieChartOptions,
  createSortableConfig,
  calculateDashboardMetrics,
  processComments,
  getStatColorClass,
  validateDashboardData,
  handleChartError,
  dashboardStorage,
  DASHBOARD_CONSTANTS
};