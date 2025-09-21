// src/stores/admin/sidebarStore.ts

import { atom } from 'nanostores';

// Estado del sidebar - inicialmente oculto
export const sidebarVisible = atom<boolean>(false);

// Función para mostrar el sidebar
export const showSidebar = () => {
  sidebarVisible.set(true);
  console.log('Sidebar shown - state:', sidebarVisible.get());
};

// Función para ocultar el sidebar
export const hideSidebar = () => {
  sidebarVisible.set(false);
  console.log('Sidebar hidden - state:', sidebarVisible.get());
};

// Función para alternar el sidebar
export const toggleSidebar = () => {
  const currentState = sidebarVisible.get();
  const newState = !currentState;
  sidebarVisible.set(newState);
  console.log('Sidebar toggled - from:', currentState, 'to:', newState);
};

// Función para obtener el estado actual
export const getSidebarState = () => {
  return sidebarVisible.get();
};

// Suscribirse a cambios (útil para debugging)
if (typeof window !== 'undefined') {
  sidebarVisible.subscribe((state) => {
    console.log('Sidebar state changed:', state);
    
    // Opcional: Agregar clases al body para debugging
    if (state) {
      document.body.classList.add('sidebar-open');
    } else {
      document.body.classList.remove('sidebar-open');
    }
  });
}