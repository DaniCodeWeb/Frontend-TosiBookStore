/**src/stores/Responsividad/stores.ts*/
import { atom, computed } from 'nanostores';
import { PUNTOS_QUIEBRE } from './puntoDeQuiebre';
import { TIPOS_DISPOSITIVO } from './tipos';
import type { Orientacion, TipoDispositivo } from './tipos';

// CRÍTICO: Inicializar con valor consistente para evitar hydration mismatch
// Usar un valor por defecto que corresponda a escritorio
export const anchoPantalla = atom<number>(1280);

// Estado para controlar si ya se inicializó (solo en cliente)
export const responsividadInicializada = atom<boolean>(false);

export const tipoDispositivo = computed([anchoPantalla, responsividadInicializada], (ancho, inicializada): TipoDispositivo => {
  // Si no está inicializado, siempre retornar escritorio para evitar hydration mismatch
  if (!inicializada) return TIPOS_DISPOSITIVO.ESCRITORIO;
  
  // Lógica corregida según tus especificaciones:
  // < 768: móvil
  // 768-1023: tablet  
  // >= 1024: escritorio
  if (ancho < PUNTOS_QUIEBRE.MOVIL) return TIPOS_DISPOSITIVO.MOVIL;  // < 768
  if (ancho >= PUNTOS_QUIEBRE.MOVIL && ancho < PUNTOS_QUIEBRE.ESCRITORIO) return TIPOS_DISPOSITIVO.TABLET;  // 768-1279
  return TIPOS_DISPOSITIVO.ESCRITORIO;  // ≥ 1280
});

export const esMovil = computed(tipoDispositivo, (t) => t === TIPOS_DISPOSITIVO.MOVIL);
export const esTablet = computed(tipoDispositivo, (t) => t === TIPOS_DISPOSITIVO.TABLET);
export const esEscritorio = computed(tipoDispositivo, (t) => t === TIPOS_DISPOSITIVO.ESCRITORIO);

export const orientacion = atom<Orientacion>('horizontal');

// Funciones para actualizar los valores (solo usar en cliente)
export const setAnchoPantalla = (ancho: number) => {
  anchoPantalla.set(ancho);
};

export const setOrientacion = (nuevaOrientacion: Orientacion) => {
  orientacion.set(nuevaOrientacion);
};

export const marcarComoInicializada = () => {
  responsividadInicializada.set(true);
};