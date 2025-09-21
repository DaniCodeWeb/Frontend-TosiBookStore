// data/sidebarData.ts
import type { SidebarSection } from '../types/sidebar';

export const sidebarData: SidebarSection[] = [
  {
    id: 'main',
    items: [
      {
        id: 'dashboard',
        label: 'Panel de control',
        href: '/Admin/',
        icon: 'bi-circle',
        isActive: false
      }
    ]
  },
  {
    id: 'crud-sections',
    items: [
      {
        id: 'usuarios',
        label: 'Usuarios',
        href: '#',
        icon: 'bi-person',
        children: [
          {
            id: 'usuarios-lista',
            label: 'Lista de usuarios',
            href: '/usuarios/',
            icon: 'bi-circle'
          }
        ]
      },
      {
        id: 'ventas',
        label: 'Ventas',
        href: '#',
        icon: 'bi-currency-exchange',
        children: [
          {
            id: 'ventas-lista',
            label: 'Lista de Ventas',
            href: '/administracion/ventas',
            icon: 'bi-circle'
          }
        ]
      },
      {
        id: 'compras',
        label: 'Compras',
        href: '#',
        icon: 'bi-shop',
        children: [
          {
            id: 'compras-lista',
            label: 'Lista de Compras',
            href: '/administracion/compras',
            icon: 'bi-circle'
          }
        ]
      },
      {
        id: 'productos',
        label: 'Productos',
        href: '#',
        icon: 'bi-book',
        children: [
          {
            id: 'productos-lista',
            label: 'Lista de productos',
            href: '/administracion/productos',
            icon: 'bi-circle'
          }
        ]
      },
      {
        id: 'categorias',
        label: 'Categorias',
        href: '#',
        icon: 'bi-inboxes-fill',
        children: [
          {
            id: 'categorias-lista',
            label: 'Lista de Categorias',
            href: '/administracion/categorias',
            icon: 'bi-circle'
          }
        ]
      },
      {
        id: 'inventario',
        label: 'Inventario',
        href: '#',
        icon: 'bi-box-seam',
        children: [
          {
            id: 'inventario-lista',
            label: 'Lista de Inventario',
            href: '/administracion/inventario',
            icon: 'bi-circle'
          }
        ]
      }
    ]
  },
  {
    id: 'labels',
    title: 'Etiquetas',
    isHeader: true,
    items: [
      {
        id: 'importante',
        label: 'Importante',
        href: '#',
        icon: 'bi-circle',
        isActive: false
      },
      {
        id: 'advertencia',
        label: 'Advertencia',
        href: '#',
        icon: 'bi-circle',
        isActive: false
      },
      {
        id: 'informacion',
        label: 'Información',
        href: '#',
        icon: 'bi-circle',
        isActive: false
      }
    ]
  }
];

export const brandInfo = {
  logo: '/src/assets/img/Tosilogo1.png',
  title: 'TosiBookStore',
  href: '/administracion/'
};