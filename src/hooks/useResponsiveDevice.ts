// hooks/useResponsiveDevice.ts
import { useState, useEffect, useCallback } from 'react';

export type DeviceType = 'mobile' | 'tablet' | 'desktop';

interface ResponsiveState {
  currentDevice: DeviceType;
  isClient: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isMobileOrTablet: boolean;
  screenWidth: number;
  screenHeight: number;
}

interface ResponsiveHookReturn extends ResponsiveState {
  getStyles: (mobileStyles: any, tabletStyles: any, desktopStyles: any) => any;
  debugInfo: {
    userAgent: string;
    viewport: { width: number; height: number };
    devicePixelRatio: number;
  };
}

// Breakpoints consistentes
const BREAKPOINTS = {
  mobile: { min: 0, max: 768 },
  tablet: { min: 769, max: 1024 },
  desktop: { min: 1025, max: Infinity }
} as const;

// Función para detectar dispositivo basado en ancho
function getDeviceType(width: number): DeviceType {
  if (width <= BREAKPOINTS.mobile.max) return 'mobile';
  if (width <= BREAKPOINTS.tablet.max) return 'tablet';
  return 'desktop';
}

// Función para detectar dispositivo inicial (SSR-safe)
function getInitialDevice(): DeviceType {
  // Durante SSR, asumir desktop como safe default
  if (typeof window === 'undefined') {
    return 'desktop';
  }

  // En cliente, usar el ancho actual
  const width = window.innerWidth;
  return getDeviceType(width);
}

export function useResponsiveDevice(): ResponsiveHookReturn {
  // Estados iniciales seguros para SSR
  const [state, setState] = useState<ResponsiveState>(() => {
    const initialDevice = getInitialDevice();
    const initialWidth = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const initialHeight = typeof window !== 'undefined' ? window.innerHeight : 800;

    return {
      currentDevice: initialDevice,
      isClient: false, // Importante: empezar como false
      isMobile: initialDevice === 'mobile',
      isTablet: initialDevice === 'tablet',
      isDesktop: initialDevice === 'desktop',
      isMobileOrTablet: initialDevice === 'mobile' || initialDevice === 'tablet',
      screenWidth: initialWidth,
      screenHeight: initialHeight,
    };
  });

  // Función para actualizar el estado basado en dimensiones
  const updateDevice = useCallback((width: number, height: number) => {
    const newDevice = getDeviceType(width);
    
    setState(prevState => {
      // Solo actualizar si hay cambios reales
      if (
        prevState.currentDevice === newDevice && 
        prevState.screenWidth === width &&
        prevState.screenHeight === height &&
        prevState.isClient === true
      ) {
        return prevState;
      }

      return {
        currentDevice: newDevice,
        isClient: true, // Marcamos como cliente hidratado
        isMobile: newDevice === 'mobile',
        isTablet: newDevice === 'tablet',
        isDesktop: newDevice === 'desktop',
        isMobileOrTablet: newDevice === 'mobile' || newDevice === 'tablet',
        screenWidth: width,
        screenHeight: height,
      };
    });
  }, []);

  // Effect para hidratación y resize handling
  useEffect(() => {
    // Función de resize con debounce
    let timeoutId: NodeJS.Timeout;
    
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        updateDevice(window.innerWidth, window.innerHeight);
      }, 100); // Debounce de 100ms
    };

    // Inicialización inmediata en cliente
    updateDevice(window.innerWidth, window.innerHeight);

    // Event listener para resize
    window.addEventListener('resize', handleResize, { passive: true });
    
    // Opcional: listener para orientación en móviles
    window.addEventListener('orientationchange', () => {
      setTimeout(() => {
        updateDevice(window.innerWidth, window.innerHeight);
      }, 200); // Delay para que la orientación se complete
    }, { passive: true });

    // Cleanup
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [updateDevice]);

  // Helper para seleccionar estilos
  const getStyles = useCallback((
    mobileStyles: any, 
    tabletStyles: any, 
    desktopStyles: any
  ) => {
    // Durante SSR o antes de hidratación, usar desktop como default
    if (!state.isClient) {
      return desktopStyles || mobileStyles;
    }

    // Después de hidratación, usar el dispositivo correcto
    switch (state.currentDevice) {
      case 'mobile':
        return mobileStyles;
      case 'tablet':
        return tabletStyles;
      case 'desktop':
        return desktopStyles;
      default:
        return desktopStyles || mobileStyles;
    }
  }, [state.currentDevice, state.isClient]);

  // Debug info para desarrollo
  const debugInfo = {
    userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : 'SSR',
    viewport: {
      width: state.screenWidth,
      height: state.screenHeight
    },
    devicePixelRatio: typeof window !== 'undefined' ? window.devicePixelRatio : 1
  };

  return {
    ...state,
    getStyles,
    debugInfo
  };
}

// Hook alternativo para casos específicos donde necesites solo el tipo de dispositivo
export function useDeviceType(): DeviceType {
  const { currentDevice } = useResponsiveDevice();
  return currentDevice;
}

// Hook para detectar si es touch device
export function useTouchDevice() {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const checkTouch = () => {
      const hasTouch = (
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        // @ts-ignore
        navigator.msMaxTouchPoints > 0
      );
      setIsTouch(hasTouch);
    };

    checkTouch();
  }, []);

  return isTouch;
}

// Utility para media queries en JS
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const media = window.matchMedia(query);
    
    // Set initial value
    setMatches(media.matches);

    // Listener para cambios
    const listener = (e: MediaQueryListEvent) => {
      setMatches(e.matches);
    };

    // Usar el método correcto según el soporte del navegador
    if (media.addEventListener) {
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    } else {
      // Fallback para navegadores antiguos
      media.addListener(listener);
      return () => media.removeListener(listener);
    }
  }, [query]);

  return matches;
}

// Hook para breakpoints específicos
export function useBreakpoints() {
  const { screenWidth, isClient } = useResponsiveDevice();

  return {
    isXs: isClient && screenWidth < 480,
    isSm: isClient && screenWidth >= 480 && screenWidth < 768,
    isMd: isClient && screenWidth >= 768 && screenWidth < 1024,
    isLg: isClient && screenWidth >= 1024 && screenWidth < 1280,
    isXl: isClient && screenWidth >= 1280,
    isSmAndUp: isClient && screenWidth >= 480,
    isMdAndUp: isClient && screenWidth >= 768,
    isLgAndUp: isClient && screenWidth >= 1024,
  };
}

export default useResponsiveDevice;