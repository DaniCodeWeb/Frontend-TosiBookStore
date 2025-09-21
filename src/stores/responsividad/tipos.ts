/**src/stores/Responsividad/tipos.ts*/
export type Orientacion = 'vertical' | 'horizontal';
export type TipoDispositivo = 'movil' | 'tablet' | 'escritorio';

export const TIPOS_DISPOSITIVO: Record<Uppercase<TipoDispositivo>, TipoDispositivo> = {
  MOVIL: 'movil',
  TABLET: 'tablet',
  ESCRITORIO: 'escritorio'
} as const;