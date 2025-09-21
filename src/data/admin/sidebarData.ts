// src/data/admin/sidebarData.ts

export interface MenuItem {
  id: string;
  label: string;
  icon: string;
  href?: string;
  children?: MenuItem[];
  isActive?: boolean;
  hasSubmenu?: boolean;
}

export const sidebarMenuItems: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Panel de control',
    icon: 'bi-circle',
    href: '/Admin/',
    isActive: true
  },
  {
    id: 'usuarios',
    label: 'Usuarios',
    icon: 'bi-person',
    hasSubmenu: true,
    children: [
      {
        id: 'usuarios-lista',
        label: 'Lista de usuarios',
        icon: 'bi-circle',
        href: '/Admin/usuarios'
      }
    ]
  },
  {
    id: 'ventas',
    label: 'Ventas',
    icon: 'bi-currency-exchange',
    hasSubmenu: true,
    children: [
      {
        id: 'ventas-lista',
        label: 'Lista de Ventas',
        icon: 'bi-circle',
        href: '/administracion/ventas'
      }
    ]
  },
  {
    id: 'compras',
    label: 'Compras',
    icon: 'bi-shop',
    hasSubmenu: true,
    children: [
      {
        id: 'compras-lista',
        label: 'Lista de Compras',
        icon: 'bi-circle',
        href: '/administracion/compras'
      }
    ]
  },
  {
    id: 'productos',
    label: 'Productos',
    icon: 'bi-book',
    hasSubmenu: true,
    children: [
      {
        id: 'productos-lista',
        label: 'Lista de productos',
        icon: 'bi-circle',
        href: '/Admin/productos/'
      }
    ]
  },
  {
    id: 'categorias',
    label: 'Categorias',
    icon: 'bi-inboxes-fill',
    hasSubmenu: true,
    children: [
      {
        id: 'categorias-lista',
        label: 'Lista de Categorias',
        icon: 'bi-circle',
        href: '/administracion/categorias'
      }
    ]
  },
  {
    id: 'inventario',
    label: 'Inventario',
    icon: 'bi-box-seam',
    hasSubmenu: true,
    children: [
      {
        id: 'inventario-lista',
        label: 'Lista de Inventario',
        icon: 'bi-circle',
        href: '/administracion/inventario'
      }
    ]
  }
];

export const sidebarLabels: MenuItem[] = [
  {
    id: 'importante',
    label: 'Importante',
    icon: 'bi-circle text-danger',
    href: '#'
  },
  {
    id: 'advertencia',
    label: 'Advertencia',
    icon: 'bi-circle text-warning',
    href: '#'
  },
  {
    id: 'informacion',
    label: 'Información',
    icon: 'bi-circle text-info',
    href: '#'
  }
];