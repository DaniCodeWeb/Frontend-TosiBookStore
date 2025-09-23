import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo, anchoPantalla } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';

import stylesMovil from '../../styles/Landing/Devoluciones/movil.module.css';
import stylesTablet from '../../styles/Landing/Devoluciones/tablet.module.css';
import stylesEscritorio from '../../styles/Landing/Devoluciones/escritorio.module.css';

interface InfoDevoluciones {
  titulo: string;
  descripcion: string;
  imagenSrc: string;
  imagenAlt: string;
}

interface PropsPoliticaDevoluciones {
  infoDevoluciones: InfoDevoluciones;
}

export default function PoliticaDevoluciones({ infoDevoluciones }: PropsPoliticaDevoluciones) {
  const [esCliente, setEsCliente] = useState(false);
  
  const dispositivo = useStore(tipoDispositivo);
  const ancho = useStore(anchoPantalla);

  // Inicializar el estado del cliente
  useEffect(() => {
    setEsCliente(true);
  }, []);

  // Debug cuando estemos en el cliente
  useEffect(() => {
    if (esCliente) {
      console.group('📱 Debug Política Devoluciones');
      console.log('Dispositivo detectado:', dispositivo);
      console.log('Ancho desde store:', ancho);
      console.log('Ancho real ventana:', typeof window !== 'undefined' ? window.innerWidth : 'N/A');
      console.groupEnd();
    }
  }, [dispositivo, ancho, esCliente]);

  // Seleccionar estilos según dispositivo
  const estilos = 
    dispositivo === TIPOS_DISPOSITIVO.MOVIL ? stylesMovil :
    dispositivo === TIPOS_DISPOSITIVO.TABLET ? stylesTablet :
    stylesEscritorio;

  // Solo inicializar responsividad en el cliente
  useEffect(() => {
    if (esCliente) {
      const limpiar = inicializarResponsividad();
      return () => limpiar?.();
    }
  }, [esCliente]);

  // Mostrar placeholder mientras se hidrata
  if (!esCliente) {
    return (
      <section className={stylesEscritorio.seccion}>
        <div className={stylesEscritorio.contenedor}>
          <h1 className={stylesEscritorio.titulo}>Cargando...</h1>
          <div className={stylesEscritorio.tarjeta}>
            <div className={stylesEscritorio.contenidoTarjeta}>
              <div className={stylesEscritorio.contenedorImagen}>
                {/* Placeholder imagen */}
              </div>
              <div className={stylesEscritorio.contenedorTexto}>
                <div className={stylesEscritorio.etiqueta}>
                  Política Vigente
                </div>
                <h2 className={stylesEscritorio.subtitulo}>
                  Cargando...
                </h2>
                <p className={stylesEscritorio.descripcion}>
                  Cargando información...
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const manejarVolver = () => {
    if (esCliente && window.history.length > 1) {
      window.history.back();
    } else {
      // Fallback a página principal si no hay historial
      window.location.href = '/';
    }
  };

  return (
    <section className={estilos.seccion}>
      <div className={estilos.contenedor}>
        
        {/* Botón de volver */}
        {/* <div className={estilos.contenedorBoton}>
          <button 
            onClick={manejarVolver}
            className={estilos.botonVolver}
            aria-label="Volver a la página anterior"
          >
            <svg 
              className={estilos.iconoVolver} 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
              aria-hidden="true"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M10 19l-7-7m0 0l7-7m-7 7h18" 
              />
            </svg>
            <span className={estilos.textoVolver}>Volver</span>
          </button>
        </div> */}

        <h1 className={estilos.titulo}>{infoDevoluciones.titulo}</h1>

        {/* Tarjeta principal de no devoluciones */}
        <div className={estilos.tarjeta}>
          <div className={estilos.contenidoTarjeta}>
            
            {/* Imagen */}
            <div className={estilos.contenedorImagen}>
              <img
                src={infoDevoluciones.imagenSrc}
                alt={infoDevoluciones.imagenAlt}
                className={estilos.imagen}
                width="400"
                height="300"
              />
            </div>

            {/* Contenido de texto */}
            <div className={estilos.contenedorTexto}>
              <div className={estilos.etiqueta}>
                Política Vigente
              </div>
              <h2 className={estilos.subtitulo}>
                No se Aceptan Devoluciones
              </h2>
              <p className={estilos.descripcion}>
                {infoDevoluciones.descripcion}
              </p>
              
              {/* Contenido adicional de la política */}
              <div className={estilos.contenidoAdicional}>
                <div className={estilos.puntoImportante}>
                  <svg 
                    className={estilos.iconoAdvertencia}
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth="2" 
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" 
                    />
                  </svg>
                  <p className={estilos.textoImportante}>
                    Por favor, revisa cuidadosamente tu pedido antes de completar la compra.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}