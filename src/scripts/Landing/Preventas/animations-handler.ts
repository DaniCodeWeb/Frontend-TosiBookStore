// scripts/animations-handler.ts
import type { AnimationConfig } from '../../../types/preventas.types';

/**
 * Maneja todas las animaciones del componente de preventas
 */
export class AnimationsHandler {
  private static instance: AnimationsHandler;
  private observer!: IntersectionObserver; // ← Agregar ! después del nombre
  private config: AnimationConfig;

  private constructor() {
    this.config = {
      fadeIn: {
        duration: 600,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      },
      slideUp: {
        duration: 700,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        distance: '30px'
      },
      scaleIn: {
        duration: 500,
        easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
      }
    };

    this.inicializarObserver();
    this.inicializarAnimaciones();
  }

  public static getInstance(): AnimationsHandler {
    if (!AnimationsHandler.instance) {
      AnimationsHandler.instance = new AnimationsHandler();
    }
    return AnimationsHandler.instance;
  }

  /**
   * Inicializa el Intersection Observer para animaciones en viewport
   */
  private inicializarObserver(): void {
    const options = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    };

    this.observer = new IntersectionObserver(
      this.handleIntersection.bind(this),
      options
    );
  }

  /**
   * Maneja las intersecciones de elementos con el viewport
   */
  private handleIntersection(entries: IntersectionObserverEntry[]): void {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target as HTMLElement;
        const animationType = element.dataset.animation;
        const delay = parseInt(element.dataset.delay || '0');

        setTimeout(() => {
          this.ejecutarAnimacion(element, animationType);
        }, delay);

        // Dejar de observar el elemento una vez animado
        this.observer.unobserve(element);
      }
    });
  }

  /**
   * Ejecuta una animación específica en un elemento
   */
  private ejecutarAnimacion(element: HTMLElement, animationType?: string): void {
    switch (animationType) {
      case 'fadeIn':
        this.animarFadeIn(element);
        break;
      case 'slideUp':
        this.animarSlideUp(element);
        break;
      case 'scaleIn':
        this.animarScaleIn(element);
        break;
      default:
        this.animarFadeIn(element);
    }
  }

  /**
   * Animación de fade in
   */
  private animarFadeIn(element: HTMLElement): void {
    element.style.opacity = '0';
    element.style.transition = `opacity ${this.config.fadeIn.duration}ms ${this.config.fadeIn.easing}`;
    
    requestAnimationFrame(() => {
      element.style.opacity = '1';
    });
  }

  /**
   * Animación de slide up
   */
  private animarSlideUp(element: HTMLElement): void {
    element.style.opacity = '0';
    element.style.transform = `translateY(${this.config.slideUp.distance})`;
    element.style.transition = `opacity ${this.config.slideUp.duration}ms ${this.config.slideUp.easing}, transform ${this.config.slideUp.duration}ms ${this.config.slideUp.easing}`;
    
    requestAnimationFrame(() => {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    });
  }

  /**
   * Animación de scale in
   */
  private animarScaleIn(element: HTMLElement): void {
    element.style.opacity = '0';
    element.style.transform = 'scale(0.9)';
    element.style.transition = `opacity ${this.config.scaleIn.duration}ms ${this.config.scaleIn.easing}, transform ${this.config.scaleIn.duration}ms ${this.config.scaleIn.easing}`;
    
    requestAnimationFrame(() => {
      element.style.opacity = '1';
      element.style.transform = 'scale(1)';
    });
  }

  /**
   * Inicializa todas las animaciones de la página
   */
  private inicializarAnimaciones(): void {
    // Esperar a que el DOM esté listo
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.configurarElementosAnimables();
      });
    } else {
      this.configurarElementosAnimables();
    }
  }

  /**
   * Configura todos los elementos que deben ser animados
   */
  private configurarElementosAnimables(): void {
    // Selectores para diferentes tipos de elementos animables
    const selectores = [
      '[data-animation]',
      '.book-card',
      '.featured-book',
      '.promo-card',
      '.info-card'
    ];

    selectores.forEach(selector => {
      const elementos = document.querySelectorAll(selector);
      elementos.forEach((elemento, index) => {
        const htmlElement = elemento as HTMLElement;
        
        // Asignar animación por defecto si no tiene una
        if (!htmlElement.dataset.animation) {
          if (htmlElement.classList.contains('book-card')) {
            htmlElement.dataset.animation = 'slideUp';
            htmlElement.dataset.delay = (index * 100).toString();
          } else if (htmlElement.classList.contains('featured-book')) {
            htmlElement.dataset.animation = 'scaleIn';
            htmlElement.dataset.delay = '200';
          } else {
            htmlElement.dataset.animation = 'fadeIn';
          }
        }

        // Observar el elemento
        this.observer.observe(htmlElement);
      });
    });
  }

  /**
   * Anima hover en las tarjetas de libros
   */
  public configurarHoverAnimations(): void {
    const bookCards = document.querySelectorAll('.book-card');
    
    bookCards.forEach(card => {
      const htmlCard = card as HTMLElement;
      
      // Configurar hover
      htmlCard.addEventListener('mouseenter', () => {
        this.animarHoverIn(htmlCard);
      });
      
      htmlCard.addEventListener('mouseleave', () => {
        this.animarHoverOut(htmlCard);
      });
    });
  }

  /**
   * Animación de hover in
   */
  private animarHoverIn(element: HTMLElement): void {
    element.style.transition = 'transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1)';
    element.style.transform = 'translateY(-8px) scale(1.02)';
    
    // Animar overlay
    const overlay = element.querySelector('.hover-overlay') as HTMLElement;
    if (overlay) {
      overlay.style.opacity = '1';
    }
  }

  /**
   * Animación de hover out
   */
  private animarHoverOut(element: HTMLElement): void {
    element.style.transform = 'translateY(0) scale(1)';
    
    // Ocultar overlay
    const overlay = element.querySelector('.hover-overlay') as HTMLElement;
    if (overlay) {
      overlay.style.opacity = '0';
    }
  }

  /**
   * Anima la aparición del modal
   */
  public animarModalApertura(modal: HTMLElement): void {
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.9)';
    modal.style.transition = 'opacity 300ms ease-out, transform 300ms ease-out';
    
    requestAnimationFrame(() => {
      modal.style.opacity = '1';
      modal.style.transform = 'scale(1)';
    });
  }

  /**
   * Anima el cierre del modal
   */
  public animarModalCierre(modal: HTMLElement, callback?: () => void): void {
    modal.style.transition = 'opacity 200ms ease-in, transform 200ms ease-in';
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
      if (callback) callback();
    }, 200);
  }

  /**
   * Anima notificaciones
   */
  public animarNotificacion(notification: HTMLElement): void {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    notification.style.transition = 'opacity 400ms ease-out, transform 400ms ease-out';
    
    requestAnimationFrame(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateX(0)';
    });

    // Auto-hide después de 5 segundos
    setTimeout(() => {
      this.animarNotificacionSalida(notification);
    }, 5000);
  }

  /**
   * Anima la salida de notificaciones
   */
  public animarNotificacionSalida(notification: HTMLElement): void {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    
    setTimeout(() => {
      notification.remove();
    }, 400);
  }

  /**
   * Anima loading states
   */
  public animarLoading(element: HTMLElement, isLoading: boolean): void {
    if (isLoading) {
      element.classList.add('loading');
      element.style.opacity = '0.7';
      element.style.pointerEvents = 'none';
    } else {
      element.classList.remove('loading');
      element.style.opacity = '1';
      element.style.pointerEvents = 'auto';
    }
  }

  /**
   * Anima botones al hacer click
   */
  public animarClickBoton(button: HTMLElement): void {
    button.style.transform = 'scale(0.95)';
    button.style.transition = 'transform 150ms ease-out';
    
    setTimeout(() => {
      button.style.transform = 'scale(1)';
    }, 150);
  }

  /**
   * Configura animaciones para todos los botones
   */
  public configurarAnimacionesBotones(): void {
    const botones = document.querySelectorAll('button, .button, .btn');
    
    botones.forEach(boton => {
      const htmlBoton = boton as HTMLElement;
      
      htmlBoton.addEventListener('click', () => {
        this.animarClickBoton(htmlBoton);
      });
    });
  }

  /**
   * Anima elementos de forma secuencial
   */
  public animarSecuencial(elementos: HTMLElement[], delay: number = 100): void {
    elementos.forEach((elemento, index) => {
      setTimeout(() => {
        this.ejecutarAnimacion(elemento, elemento.dataset.animation);
      }, index * delay);
    });
  }

  /**
   * Configura animaciones específicas para preventas
   */
  public configurarAnimacionesPreventas(): void {
    // Animar hero section
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    
    if (heroTitle && heroSubtitle) {
      setTimeout(() => {
        this.animarFadeIn(heroTitle as HTMLElement);
      }, 300);
      
      setTimeout(() => {
        this.animarSlideUp(heroSubtitle as HTMLElement);
      }, 600);
    }

    // Configurar hover en cards
    this.configurarHoverAnimations();
    
    // Configurar botones
    this.configurarAnimacionesBotones();
  }

  /**
   * Destruye el observer y limpia recursos
   */
  public destruir(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}

// Auto-inicializar cuando se carga el script
let animationsHandler: AnimationsHandler;

if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    animationsHandler = AnimationsHandler.getInstance();
    animationsHandler.configurarAnimacionesPreventas();
  });
}