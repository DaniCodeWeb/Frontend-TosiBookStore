// scripts/preventas-init.ts
import { ReservasHandler } from './reservas-handler';
import { AnimationsHandler } from './animations-handler';
import type { Book, FeaturedBook } from '../../../types/preventas.types';

/**
 * Inicializa y configura el sistema de preventas
 */
export class PreventasInitializer {
  private static instance: PreventasInitializer;
  private reservasHandler: ReservasHandler;
  private animationsHandler: AnimationsHandler;
  private isInitialized: boolean = false;

  private constructor() {
    this.reservasHandler = ReservasHandler.getInstance();
    this.animationsHandler = AnimationsHandler.getInstance();
  }

  public static getInstance(): PreventasInitializer {
    if (!PreventasInitializer.instance) {
      PreventasInitializer.instance = new PreventasInitializer();
    }
    return PreventasInitializer.instance;
  }

  /**
   * Inicializa el sistema completo de preventas
   */
  public async inicializar(): Promise<void> {
    if (this.isInitialized) {
      return;
    }

    try {
      console.log('🚀 Inicializando sistema de preventas...');

      // Esperar a que el DOM esté listo
      await this.esperarDOM();

      // Configurar estilos CSS dinámicos
      this.configurarEstilosCSS();

      // Inicializar componentes
      await this.inicializarComponentes();

      // Configurar event listeners globales
      this.configurarEventListeners();

      // Configurar responsive handlers
      this.configurarResponsividad();

      // Marcar como inicializado
      this.isInitialized = true;

      console.log('✅ Sistema de preventas inicializado correctamente');

      // Disparar evento de inicialización completa
      this.dispararEventoInicializacion();

    } catch (error) {
      console.error('❌ Error al inicializar sistema de preventas:', error);
      throw error;
    }
  }

  /**
   * Espera a que el DOM esté completamente cargado
   */
  private esperarDOM(): Promise<void> {
    return new Promise((resolve) => {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => resolve());
      } else {
        resolve();
      }
    });
  }

  /**
   * Configura estilos CSS dinámicos necesarios
   */
  private configurarEstilosCSS(): void {
    const estilosCSS = `
      /* Estilos para modal de reserva */
      .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        opacity: 0;
        transition: opacity 300ms ease-out;
      }

      .modal-overlay.show {
        opacity: 1;
      }

      .modal-content {
        background: white;
        border-radius: 12px;
        max-width: 600px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        transform: scale(0.9);
        transition: transform 300ms ease-out;
      }

      .modal-overlay.show .modal-content {
        transform: scale(1);
      }

      .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px;
        border-bottom: 1px solid #e5e5e5;
      }

      .modal-close {
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .modal-body {
        padding: 20px;
      }

      .libro-info {
        display: flex;
        gap: 15px;
        margin-bottom: 20px;
        padding: 15px;
        background: #f8f9fa;
        border-radius: 8px;
      }

      .libro-imagen {
        width: 80px;
        height: 120px;
        object-fit: cover;
        border-radius: 4px;
      }

      .libro-detalles h3 {
        margin: 0 0 5px 0;
        font-size: 16px;
        font-weight: 600;
      }

      .libro-detalles p {
        margin: 0 0 5px 0;
        color: #666;
        font-size: 14px;
      }

      .precio {
        font-weight: 600;
        color: #e74c3c;
        font-size: 16px !important;
      }

      .reserva-form {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }

      .form-group {
        display: flex;
        flex-direction: column;
      }

      .form-group label {
        margin-bottom: 5px;
        font-weight: 500;
        color: #333;
      }

      .form-group input,
      .form-group select {
        padding: 10px 12px;
        border: 1px solid #ddd;
        border-radius: 6px;
        font-size: 14px;
        transition: border-color 200ms ease;
      }

      .form-group input:focus,
      .form-group select:focus {
        outline: none;
        border-color: #3498db;
        box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.1);
      }

      .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 15px;
      }

      .checkbox-group {
        flex-direction: row;
        align-items: flex-start;
        gap: 10px;
      }

      .checkbox-label {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        cursor: pointer;
        font-size: 14px;
        line-height: 1.4;
      }

      .checkbox-label input[type="checkbox"] {
        margin: 0;
        width: 16px;
        height: 16px;
        flex-shrink: 0;
      }

      .form-actions {
        display: flex;
        gap: 10px;
        justify-content: flex-end;
        margin-top: 20px;
        padding-top: 20px;
        border-top: 1px solid #e5e5e5;
      }

      .btn-primary,
      .btn-secondary {
        padding: 10px 20px;
        border-radius: 6px;
        font-weight: 500;
        cursor: pointer;
        transition: all 200ms ease;
        border: none;
      }

      .btn-primary {
        background: #3498db;
        color: white;
      }

      .btn-primary:hover {
        background: #2980b9;
      }

      .btn-secondary {
        background: #95a5a6;
        color: white;
      }

      .btn-secondary:hover {
        background: #7f8c8d;
      }

      /* Estilos para notificaciones */
      .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        max-width: 400px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 400ms ease-out;
      }

      .notification-success {
        background: #27ae60;
      }

      .notification-error {
        background: #e74c3c;
      }

      .notification-content h4 {
        margin: 0 0 5px 0;
        font-size: 16px;
        font-weight: 600;
      }

      .notification-content p {
        margin: 0;
        font-size: 14px;
        opacity: 0.9;
      }

      .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        padding: 0;
        margin-left: 15px;
      }

      /* Estados de loading */
      .loading {
        position: relative;
        pointer-events: none;
      }

      .loading::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 20px;
        height: 20px;
        margin: -10px 0 0 -10px;
        border: 2px solid #f3f3f3;
        border-top: 2px solid #3498db;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }

      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }

      /* Responsive */
      @media (max-width: 768px) {
        .modal-content {
          width: 95%;
          margin: 10px;
        }

        .form-row {
          grid-template-columns: 1fr;
        }

        .libro-info {
          flex-direction: column;
          text-align: center;
        }

        .libro-imagen {
          align-self: center;
        }

        .form-actions {
          flex-direction: column-reverse;
        }

        .notification {
          top: 10px;
          right: 10px;
          left: 10px;
          max-width: none;
        }
      }
    `;

    // Insertar estilos en el head
    const styleElement = document.createElement('style');
    styleElement.textContent = estilosCSS;
    document.head.appendChild(styleElement);
  }

  /**
   * Inicializa todos los componentes
   */
  private async inicializarComponentes(): Promise<void> {
    // Configurar animaciones
    this.animationsHandler.configurarAnimacionesPreventas();

    // Configurar tooltips si existen
    this.configurarTooltips();

    // Configurar lazy loading de imágenes
    this.configurarLazyLoading();

    // Configurar scroll suave
    this.configurarScrollSuave();
  }

  /**
   * Configura event listeners globales
   */
  private configurarEventListeners(): void {
    // Listener para tecla ESC (cerrar modales)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modal = document.getElementById('reserva-modal');
        if (modal) {
          const cerrarEvent = new CustomEvent('cerrar-reserva-modal');
          document.dispatchEvent(cerrarEvent);
        }
      }
    });

    // Listener para errores de imágenes
    document.addEventListener('error', (e) => {
      const target = e.target as HTMLImageElement;
      if (target.tagName === 'IMG' && target.classList.contains('book-image')) {
        target.src = '/placeholder.svg?height=400&width=300';
      }
    }, true);

    // Listener para cambios de orientación
    window.addEventListener('orientationchange', () => {
      setTimeout(() => {
        this.reconfigurarLayout();
      }, 100);
    });
  }

  /**
   * Configura responsive handlers
   */
  private configurarResponsividad(): void {
    // Listener para cambios de tamaño de ventana
    let resizeTimeout: NodeJS.Timeout;
    
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        this.manejarCambioTamaño();
      }, 250);
    });

    // Configuración inicial
    this.manejarCambioTamaño();
  }

  /**
   * Maneja cambios de tamaño de ventana
   */
  private manejarCambioTamaño(): void {
    const width = window.innerWidth;
    
    // Actualizar clases CSS según el tamaño
    document.body.classList.remove('mobile', 'tablet', 'desktop');
    
    if (width < 768) {
      document.body.classList.add('mobile');
    } else if (width < 1024) {
      document.body.classList.add('tablet');
    } else {
      document.body.classList.add('desktop');
    }

    // Reconfigurar animaciones si es necesario
    this.reconfigurarAnimaciones();
  }

  /**
   * Configura tooltips
   */
  private configurarTooltips(): void {
    const elementosConTooltip = document.querySelectorAll('[data-tooltip]');
    
    elementosConTooltip.forEach(elemento => {
      const htmlElement = elemento as HTMLElement;
      
      htmlElement.addEventListener('mouseenter', (e) => {
        this.mostrarTooltip(e.target as HTMLElement);
      });
      
      htmlElement.addEventListener('mouseleave', () => {
        this.ocultarTooltip();
      });
    });
  }

  /**
   * Muestra tooltip
   */
  private mostrarTooltip(elemento: HTMLElement): void {
    const texto = elemento.dataset.tooltip;
    if (!texto) return;

    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = texto;
    tooltip.id = 'tooltip-active';
    
    document.body.appendChild(tooltip);

    // Posicionar tooltip
    const rect = elemento.getBoundingClientRect();
    tooltip.style.cssText = `
      position: fixed;
      top: ${rect.top - tooltip.offsetHeight - 5}px;
      left: ${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px;
      background: #333;
      color: white;
      padding: 8px 12px;
      border-radius: 4px;
      font-size: 12px;
      z-index: 10001;
      pointer-events: none;
    `;
  }

  /**
   * Oculta tooltip
   */
  private ocultarTooltip(): void {
    const tooltip = document.getElementById('tooltip-active');
    if (tooltip) {
      tooltip.remove();
    }
  }

  /**
   * Configura lazy loading de imágenes
   */
  private configurarLazyLoading(): void {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
              imageObserver.unobserve(img);
            }
          }
        });
      });

      const lazyImages = document.querySelectorAll('img[data-src]');
      lazyImages.forEach(img => imageObserver.observe(img));
    }
  }

  /**
   * Configura scroll suave
   */
  private configurarScrollSuave(): void {
    const enlaces = document.querySelectorAll('a[href^="#"]');
    
    enlaces.forEach(enlace => {
      enlace.addEventListener('click', (e) => {
        e.preventDefault();
        const href = (enlace as HTMLAnchorElement).getAttribute('href');
        if (href && href !== '#') {
          const objetivo = document.querySelector(href);
          if (objetivo) {
            objetivo.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }
      });
    });
  }

  /**
   * Reconfigura el layout
   */
  private reconfigurarLayout(): void {
    // Forzar recálculo de alturas
    const elementos = document.querySelectorAll('.preventas-section');
    elementos.forEach(elemento => {
      const htmlElement = elemento as HTMLElement;
      htmlElement.style.minHeight = 'auto';
      
      setTimeout(() => {
        htmlElement.style.minHeight = '';
      }, 0);
    });
  }

  /**
   * Reconfigura animaciones
   */
  private reconfigurarAnimaciones(): void {
    // Reinicializar observer de animaciones si es necesario
    this.animationsHandler.destruir();
    setTimeout(() => {
      this.animationsHandler = AnimationsHandler.getInstance();
      this.animationsHandler.configurarAnimacionesPreventas();
    }, 100);
  }

  /**
   * Dispara evento de inicialización completa
   */
  private dispararEventoInicializacion(): void {
    const evento = new CustomEvent('preventas-initialized', {
      detail: {
        timestamp: Date.now(),
        version: '1.0.0'
      }
    });
    document.dispatchEvent(evento);
  }

  /**
   * Obtiene datos de ejemplo para testing
   */
  public obtenerDatosEjemplo(): { preorderBooks: Book[], featuredBook: FeaturedBook } {
    const preorderBooks: Book[] = [
      {
        id: 1,
        title: "El Misterio de la Casa Azul",
        author: "María González",
        cover: "/libros/casa-azul.jpg",
        releaseDate: "15 Julio 2025",
        price: "$24.99",
        discount: "$21.24"
      },
      {
        id: 2,
        title: "Aventuras en el Tiempo",
        author: "Carlos Ruiz",
        cover: "/libros/aventuras-tiempo.jpg",
        releaseDate: "22 Julio 2025",
        price: "$19.99",
        discount: "$16.99"
      },
      {
        id: 3,
        title: "El Último Guardián",
        author: "Ana Martín",
        cover: "/libros/ultimo-guardian.jpg",
        releaseDate: "30 Julio 2025",
        price: "$29.99",
        discount: "$25.49"
      }
    ];

    const featuredBook: FeaturedBook = {
      id: 4,
      title: "La Ciudad de los Espejos",
      author: "Roberto Silva",
      cover: "/libros/ciudad-espejos.jpg",
      releaseDate: "5 Agosto 2025",
      price: "$34.99",
      discount: "$27.99",
      description: "Una épica aventura que te llevará a través de mundos paralelos donde nada es lo que parece. Descubre los secretos ocultos en la ciudad donde los espejos revelan verdades prohibidas.",
      discountPercentage: "20%"
    };

    return { preorderBooks, featuredBook };
  }

  /**
   * Destruye la instancia y limpia recursos
   */
  public destruir(): void {
    this.animationsHandler.destruir();
    this.isInitialized = false;
  }
}

// Auto-inicializar cuando se carga el script
if (typeof window !== 'undefined') {
  const initializer = PreventasInitializer.getInstance();
  initializer.inicializar().catch(console.error);
  
  // Exponer globalmente para debugging
  (window as any).PreventasInitializer = initializer;
}