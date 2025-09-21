
// src/scripts/admin/dashboard.ts

/**
 * Dashboard utilities and helper functions
 */

// ApexCharts configuration helpers
export const createSalesChartOptions = (isMobile: boolean = false) => ({
  chart: {
    height: isMobile ? 250 : 300,
    type: 'area',
    toolbar: { show: false },
    animations: { 
      enabled: true, 
      easing: 'easeinout', 
      speed: 800 
    }
  },
  legend: {
    show: true,
    position: 'top' as const
  },
  colors: ['#007bff', '#28a745'],
  dataLabels: { enabled: false },
  stroke: { curve: 'smooth' as const, width: 2 },
  tooltip: {
    x: { format: 'MMMM yyyy' }
  },
  responsive: [{
    breakpoint: 480,
    options: {
      legend: { position: 'bottom' as const }
    }
  }]
});

export const createPieChartOptions = (isMobile: boolean = false) => ({
  chart: {
    type: 'pie' as const,
    height: isMobile ? 200 : 250
  },
  responsive: [{
    breakpoint: 480,
    options: {
      chart: { width: 200 },
      legend: { position: 'bottom' as const }
    }
  }]
});

// SortableJS configuration
export const createSortableOptions = (handleSelector: string) => ({
  group: 'shared',
  handle: handleSelector,
  animation: 150,
  ghostClass: 'sortable-ghost',
  chosenClass: 'sortable-chosen',
  dragClass: 'sortable-drag'
});

// Utility functions
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('es-BO', {
    style: 'currency',
    currency: 'BOB'
  }).format(amount);
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('es-BO').format(num);
};

export const getRelativeTime = (timestamp: string): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'hace un momento';
  if (diffInMinutes < 60) return `hace ${diffInMinutes} minuto${diffInMinutes > 1 ? 's' : ''}`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `hace ${diffInHours} hora${diffInHours > 1 ? 's' : ''}`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `hace ${diffInDays} día${diffInDays > 1 ? 's' : ''}`;
};