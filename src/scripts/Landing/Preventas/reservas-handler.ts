// scripts/reservas-handler.ts

// Declaración global para gtag (Google Analytics)
declare global {
  function gtag(command: string, targetId: string, config?: Record<string, any>): void;
}

// OPCIÓN 1: Si quieres mantener el patrón de clase (ReservasHandler)
interface LibroData {
  titulo: string;
  autor: string;
  precio: string;
  imagen: string;
}

/**
 * Maneja el sistema de reservas para los libros
 */
export class ReservasHandler {
  private static instance: ReservasHandler;

  private constructor() {
    this.configurarEventos();
  }

  public static getInstance(): ReservasHandler {
    if (!ReservasHandler.instance) {
      ReservasHandler.instance = new ReservasHandler();
    }
    return ReservasHandler.instance;
  }

  /**
   * Configura los eventos de reserva
   */
  private configurarEventos(): void {
    document.addEventListener('abrir-reserva-modal', ((event: CustomEvent<LibroData>) => {
      this.manejarReserva(event.detail);
    }) as EventListener);
    
    console.log('📚 Sistema de reservas configurado');
  }

  /**
   * Maneja la reserva de un libro
   * @param libroData - Datos del libro a reservar
   */
  private manejarReserva(libroData: LibroData): void {
    try {
      console.log('🔖 Reservando libro:', libroData);
      
      // Aquí se puede agregar lógica adicional como:
      // - Validaciones
      // - Llamadas a API
      // - Actualización de estado global
      // - Analytics
      
      // Ejemplo de tracking
      this.trackReserva(libroData);
      
    } catch (error) {
      console.error('❌ Error procesando reserva:', error);
      this.mostrarErrorReserva();
    }
  }

  /**
   * Rastrea eventos de reserva para analytics
   * @param libroData - Datos del libro reservado
   */
  private trackReserva(libroData: LibroData): void {
    // Integración con Google Analytics, Facebook Pixel, etc.
    if (typeof gtag !== 'undefined') {
      gtag('event', 'reserva_libro', {
        'event_category': 'preventas',
        'event_label': libroData.titulo,
        'value': parseFloat(libroData.precio.replace(/[^0-9.]/g, ''))
      });
    }
    
    console.log('📊 Reserva registrada para analytics');
  }

  /**
   * Muestra mensaje de error en caso de fallo
   */
  private mostrarErrorReserva(): void {
    // Aquí se puede mostrar un toast, modal o notificación
    console.log('⚠️ Error al procesar reserva. Intente nuevamente.');
  }
}

// OPCIÓN 2: Si prefieres mantener funciones (cambia la importación)
/**
 * Configura el sistema de reservas para los libros
 */
export function configurarReservas(): void {
  // Escuchar eventos de reserva desde el componente React
  document.addEventListener('abrir-reserva-modal', ((event: CustomEvent<LibroData>) => {
    manejarReserva(event.detail);
  }) as EventListener);
  
  console.log('📚 Sistema de reservas configurado');
}

/**
 * Maneja la reserva de un libro
 * @param libroData - Datos del libro a reservar
 */
function manejarReserva(libroData: LibroData): void {
  try {
    console.log('🔖 Reservando libro:', libroData);
    
    // Aquí se puede agregar lógica adicional como:
    // - Validaciones
    // - Llamadas a API
    // - Actualización de estado global
    // - Analytics
    
    // Ejemplo de tracking
    trackReserva(libroData);
    
  } catch (error) {
    console.error('❌ Error procesando reserva:', error);
    mostrarErrorReserva();
  }
}

/**
 * Rastrea eventos de reserva para analytics
 * @param libroData - Datos del libro reservado
 */
function trackReserva(libroData: LibroData): void {
  // Integración con Google Analytics, Facebook Pixel, etc.
  if (typeof gtag !== 'undefined') {
    gtag('event', 'reserva_libro', {
      'event_category': 'preventas',
      'event_label': libroData.titulo,
      'value': parseFloat(libroData.precio.replace(/[^0-9.]/g, ''))
    });
  }
  
  console.log('📊 Reserva registrada para analytics');
}

/**
 * Muestra mensaje de error en caso de fallo
 */
function mostrarErrorReserva(): void {
  // Aquí se puede mostrar un toast, modal o notificación
  console.log('⚠️ Error al procesar reserva. Intente nuevamente.');
}