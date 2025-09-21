// types/preventas.types.ts
/**
 * Interfaz base para un libro
 */
export interface Book {
  id: number;
  title: string;
  author: string;
  cover: string;
  releaseDate: string;
  price: string;
  discount: string;
}

/**
 * Interfaz para libro destacado con información adicional
 */
export interface FeaturedBook extends Book {
  description: string;
  discountPercentage: string;
}

/**
 * Datos del libro para el sistema de reservas
 */
export interface LibroData {
  titulo: string;
  autor: string;
  precio: string;
  imagen: string;
}

/**
 * Props del componente principal de Preventas
 */
export interface PreventasProps {
  preorderBooks: Book[];
  featuredBook: FeaturedBook;
  className?: string;
}

/**
 * Estados de una reserva
 */
export enum EstadoReserva {
  PENDIENTE = 'pendiente',
  CONFIRMADA = 'confirmada',
  CANCELADA = 'cancelada',
  ENVIADA = 'enviada'
}

/**
 * Información completa de una reserva
 */
export interface Reserva {
  id: string;
  libroId: number;
  fechaReserva: Date;
  fechaLanzamiento: Date;
  estado: EstadoReserva;
  datosCliente: {
    nombre: string;
    email: string;
    telefono?: string;
    direccion: {
      calle: string;
      ciudad: string;
      codigoPostal: string;
      pais: string;
    };
  };
  datosLibro: LibroData;
  precioFinal: number;
  descuentoAplicado: number;
  notasEspeciales?: string;
}

/**
 * Props para el modal de reserva
 */
export interface ReservaModalProps {
  isOpen: boolean;
  onClose: () => void;
  libroData: LibroData;
}

/**
 * Datos del formulario de reserva
 */
export interface FormularioReservaData {
  nombre: string;
  email: string;
  telefono: string;
  calle: string;
  ciudad: string;
  codigoPostal: string;
  pais: string;
  aceptaTerminos: boolean;
  recibirPromociones: boolean;
}

/**
 * Props para componentes de animación
 */
export interface AnimationProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * Configuración de animaciones
 */
export interface AnimationConfig {
  fadeIn: {
    duration: number;
    easing: string;
  };
  slideUp: {
    duration: number;
    easing: string;
    distance: string;
  };
  scaleIn: {
    duration: number;
    easing: string;
  };
}

/**
 * Props para el handler de reservas
 */
export interface ReservaHandlerProps {
  onSuccess: (reserva: Reserva) => void;
  onError: (error: string) => void;
}

/**
 * Respuesta del API de reservas
 */
export interface ReservaApiResponse {
  success: boolean;
  data?: Reserva;
  error?: string;
  message?: string;
}

/**
 * Filtros para búsqueda de preventas
 */
export interface PreventasFilter {
  genero?: string[];
  autor?: string;
  precioMin?: number;
  precioMax?: number;
  fechaLanzamientoDesde?: Date;
  fechaLanzamientoHasta?: Date;
  tieneDescuento?: boolean;
}

/**
 * Props para el componente de lista de preventas
 */
export interface ListaPreventasProps {
  books: Book[];
  filter?: PreventasFilter;
  onFilterChange?: (filter: PreventasFilter) => void;
  loading?: boolean;
  className?: string;
}

/**
 * Configuración de notificaciones
 */
export interface NotificationConfig {
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  autoClose?: boolean;
}