// src/components/layout/MainResponsiveWrapper.tsx
import { useEffect } from 'react';
import { useStore } from '@nanostores/react';
import {tipoDispositivo,} from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';
import estilosMovil from '../../../styles/Landing/MainLayout/movil.module.css';
import estilosTablet from '../../../styles/Landing/MainLayout/tablet.module.css';
import estilosEscritorio from '../../../styles/Landing/MainLayout/escritorio.module.css';


export default function MainResponsiveWrapper({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const cleanup = inicializarResponsividad();
    return () => cleanup?.();
  }, []);

  const tipo = useStore(tipoDispositivo);

  const estilos =
    tipo === TIPOS_DISPOSITIVO.MOVIL
      ? estilosMovil
      : tipo === TIPOS_DISPOSITIVO.TABLET
      ? estilosTablet
      : estilosEscritorio;

    console.log(estilos);
  return (
    <main className={estilos.main}>
      {children}
    </main>
  );
}
