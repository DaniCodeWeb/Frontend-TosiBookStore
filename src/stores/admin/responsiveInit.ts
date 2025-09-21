// src/scripts/admin/responsiveInit.ts
// Este script debe ejecutarse lo antes posible para inicializar los stores de responsividad

import { 
  setAnchoPantalla, 
  setOrientacion, 
  marcarComoInicializada 
} from '../../stores/responsividad/stores';

// Función para detectar la orientación
function detectarOrientacion(): 'horizontal' | 'vertical' {
  return window.innerWidth > window.innerHeight ? 'horizontal' : 'vertical';
}

// Función para inicializar los valores de responsividad
function inicializarResponsividad() {
  if (typeof window !== 'undefined') {
    // Establecer valores iniciales
    setAnchoPantalla(window.innerWidth);
    setOrientacion(detectarOrientacion());
    
    // Marcar como inicializado
    marcarComoInicializada();
    
    console.log('Responsividad inicializada:', {
      ancho: window.innerWidth,
      orientacion: detectarOrientacion()
    });
  }
}

// Función para manejar cambios de tamaño de ventana
function manejarRedimensionamiento() {
  if (typeof window !== 'undefined') {
    setAnchoPantalla(window.innerWidth);
    setOrientacion(detectarOrientacion());
  }
}

// Inicializar inmediatamente si estamos en el cliente
if (typeof window !== 'undefined') {
  // Inicializar valores
  inicializarResponsividad();
  
  // Agregar listener para cambios de tamaño
  let timeoutId: number;
  window.addEventListener('resize', () => {
    // Debounce para mejor rendimiento
    clearTimeout(timeoutId);
    timeoutId = window.setTimeout(manejarRedimensionamiento, 100);
  });
  
  // También escuchar cambios de orientación
  window.addEventListener('orientationchange', () => {
    // Esperar un poco para que los valores se actualicen
    setTimeout(manejarRedimensionamiento, 100);
  });
}

// Exportar funciones por si se necesitan en otros lugares
export { inicializarResponsividad, manejarRedimensionamiento };