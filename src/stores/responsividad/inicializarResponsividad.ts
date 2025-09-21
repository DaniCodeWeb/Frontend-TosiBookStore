import { setAnchoPantalla, setOrientacion, marcarComoInicializada } from './stores';

// Extender la interfaz Window para propiedades personalizadas
declare global {
  interface Window {
    __lastWidth?: number;
    __timeoutResponsividad?: ReturnType<typeof setTimeout>;
    __rafResponsividad?: number;
  }
}

export const inicializarResponsividad = (): (() => void) | void => {
  // Verificación SSR - solo ejecutar en cliente
  if (typeof window === 'undefined') return;

  const actualizarDimensiones = (): void => {
    // Verificar que estamos en el cliente
    if (typeof window === 'undefined') return;

    // Detección de navegador
    const esChrome = navigator.userAgent.includes('Chrome') && !navigator.userAgent.includes('Edg');
    const esBrave = navigator.userAgent.includes('Chrome') && (navigator as any).brave;
    
    // Crear elemento de prueba para medir viewport real con CSS
    const crearElementoPrueba = (): number => {
      // Verificar que document.body existe
      if (!document.body) {
        console.warn('🔍 document.body no disponible, usando window.innerWidth como fallback');
        return window.innerWidth;
      }

      const testElement = document.createElement('div');
      testElement.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 1px;
        visibility: hidden;
        pointer-events: none;
        z-index: -9999;
      `;
      
      let ancho = window.innerWidth; // Fallback por defecto
      
      try {
        document.body.appendChild(testElement);
        
        // Verificar que el elemento fue añadido correctamente
        if (testElement.parentNode === document.body) {
          ancho = testElement.getBoundingClientRect().width;
          document.body.removeChild(testElement);
        } else {
          console.warn('🔍 Elemento no se añadió correctamente al DOM');
        }
      } catch (error) {
        console.error('🔍 Error al manipular elemento de prueba:', error);
        // Limpiar si el elemento quedó en el DOM
        try {
          if (testElement.parentNode) {
            testElement.parentNode.removeChild(testElement);
          }
        } catch (cleanupError) {
          console.warn('🔍 Error en limpieza:', cleanupError);
        }
      }
      
      return Math.round(ancho);
    };
    
    // Obtener mediciones
    const anchoCSS = crearElementoPrueba();
    const visualViewportWidth = window.visualViewport?.width;
    const innerWidth = window.innerWidth;
    const clientWidth = document.documentElement.clientWidth;
    const availWidth = screen.availWidth;
    
    let anchoReal: number;
    let metodoUsado: string;
    
    if (esChrome && !esBrave) {
      // Chrome: usar availWidth si es menor, sino CSS
      if (availWidth < innerWidth && availWidth > 100) {
        anchoReal = availWidth;
        metodoUsado = 'Chrome (availWidth)';
      } else {
        anchoReal = anchoCSS;
        metodoUsado = 'Chrome (CSS 100vw)';
      }
    } else {
      // Brave/Firefox: usar medición CSS como fuente de verdad
      anchoReal = anchoCSS;
      metodoUsado = 'CSS 100vw measurement';
    }
    
    // Solo hacer log si hay cambios significativos o es la primera vez
    if (!window.__lastWidth || Math.abs(window.__lastWidth - anchoReal) > 10) {
      console.log('🔍 CSS Measurement Debug:', {
        'Navegador': esChrome ? (esBrave ? 'Brave' : 'Chrome') : 'Otro',
        'CSS 100vw': anchoCSS,
        'JavaScript valores': {
          'visualViewport': visualViewportWidth,
          'innerWidth': innerWidth,
          'clientWidth': clientWidth,
          'availWidth': availWidth
        },
        'Método usado': metodoUsado,
        'USADO': anchoReal,
        'Tipo detectado': anchoReal < 768 ? 'móvil' : anchoReal < 1280 ? 'tablet' : 'desktop'
      });
      window.__lastWidth = anchoReal;
    }
    
    setAnchoPantalla(anchoReal);
    setOrientacion(window.innerHeight > anchoReal ? 'vertical' : 'horizontal');
  };

  const manejarCambioTamano = (): void => {
    // Debounce para evitar llamadas excesivas
    if (window.__timeoutResponsividad) {
      clearTimeout(window.__timeoutResponsividad);
    }
    
    window.__timeoutResponsividad = setTimeout(() => {
      actualizarDimensiones();
    }, 16) as ReturnType<typeof setTimeout>; // ~60fps
  };

  // Verificar que el DOM está listo
  const inicializar = () => {
    // Si el documento ya está cargado o en estado interactivo
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        // Pequeño delay para asegurar que todo esté listo
        setTimeout(() => {
          actualizarDimensiones();
          marcarComoInicializada();
        }, 10);
      });
    } else {
      // DOM ya está listo, ejecutar inmediatamente
      // Usar requestAnimationFrame para asegurar que el render esté completo
      requestAnimationFrame(() => {
        actualizarDimensiones();
        marcarComoInicializada();
      });
    }
  };

  // Event listeners con passive para mejor performance
  window.addEventListener('resize', manejarCambioTamano, { passive: true });
  window.addEventListener('orientationchange', () => {
    // Delay adicional para orientationchange ya que puede tardar
    setTimeout(manejarCambioTamano, 100);
  }, { passive: true });

  // Listener para cuando la página se hace visible (cambio de tab)
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      manejarCambioTamano();
    }
  }, { passive: true });

  // CRÍTICO: Inicialización segura
  inicializar();

  // Cleanup function
  return () => {
    window.removeEventListener('resize', manejarCambioTamano);
    window.removeEventListener('orientationchange', manejarCambioTamano);
    document.removeEventListener('visibilitychange', manejarCambioTamano);
    
    // Limpiar timers
    if (window.__rafResponsividad) {
      window.cancelAnimationFrame(window.__rafResponsividad);
    }
    if (window.__timeoutResponsividad) {
      clearTimeout(window.__timeoutResponsividad as any);
    }
    
    // Limpiar variables globales
    delete window.__lastWidth;
    delete window.__timeoutResponsividad;
    delete window.__rafResponsividad;
  };
};