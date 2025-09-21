/**src/utils/Responsividad/clasesResponsivas.ts*/
import { tipoDispositivo } from '../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../stores/responsividad/tipos';

export const obtenerClasesResponsivas = (
  clasesMovil: string,
  clasesTablet: string,
  clasesEscritorio: string
): string => {
  const tipo = tipoDispositivo.get();
  switch (tipo) {
    case TIPOS_DISPOSITIVO.MOVIL:
      return clasesMovil;
    case TIPOS_DISPOSITIVO.TABLET:
      return clasesTablet;
    default:
      return clasesEscritorio;
  }
};
