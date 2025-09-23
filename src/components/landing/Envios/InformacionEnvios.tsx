// File: src/components/Envios/InformacionEnvios.tsx

import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo, anchoPantalla } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';

import stylesMovil from '../../styles/Landing/Envios/movil.module.css';
import stylesTablet from '../../styles/Landing/Envios/tablet.module.css';
import stylesEscritorio from '../../styles/Landing/Envios/desktop.module.css';

import type { InfoEnvios } from '../../../data/envios/datosEnvios';

interface PropsInformacionEnvios {
  infoEnvios: InfoEnvios;
}

export default function InformacionEnvios({ infoEnvios }: PropsInformacionEnvios) {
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
      console.group('🚚 Debug Información de Envíos');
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

  // Manejar scroll suave a sección
  const scrollASeccion = (seccionId: string) => {
    if (esCliente) {
      const elemento = document.getElementById(seccionId);
      if (elemento) {
        elemento.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Mostrar placeholder mientras se hidrata
  if (!esCliente) {
    return (
      <section className={stylesEscritorio.seccion}>
        <div className={stylesEscritorio.contenedor}>
          <h1 className={stylesEscritorio.titulo}>Cargando...</h1>
          <div className={stylesEscritorio.cardPrincipal}>
            <div className={stylesEscritorio.contenidoCard}>
              <p className={stylesEscritorio.descripcion}>
                Cargando información de envíos...
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={estilos.seccion}>
      <div className={estilos.contenedor}>
        <h1 className={estilos.titulo}>{infoEnvios.titulo}</h1>

        {/* Card principal de envíos */}
        <div className={estilos.cardPrincipal}>
          <div className={estilos.contenidoCard}>
            <div className={estilos.contenidoCardFlex}>
              {/* Imagen de envío */}
              <div className={estilos.contenedorImagen}>
                <img
                  src={infoEnvios.imagenEnvio.src}
                  alt={infoEnvios.imagenEnvio.alt}
                  width={infoEnvios.imagenEnvio.width}
                  height={infoEnvios.imagenEnvio.height}
                  className={estilos.imagenEnvio}
                />
              </div>

              {/* Contenido de envíos */}
              <div className={estilos.contenidoTexto}>
                <h2 className={estilos.subtitulo}>{infoEnvios.subtitulo}</h2>
                <p className={estilos.descripcion}>{infoEnvios.descripcion}</p>

                {/* Tiempos de entrega */}
                <div className={estilos.seccionTiempos}>
                  <h3 className={estilos.tituloTiempos}>Tiempos de Entrega</h3>
                  <div className={estilos.listaTiempos}>
                    {infoEnvios.tiemposEntrega.map((item, index) => (
                      <div key={index} className={estilos.itemTiempo}>
                        <span className={estilos.region}>{item.region}</span>
                        <span className={estilos.tiempo}>{item.tiempo}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Envío gratis */}
                <div className={estilos.seccionEnvioGratis}>
                  <div className={estilos.contenidoEnvioGratis}>
                    <div className={estilos.iconoEnvioGratis}>
                      <svg xmlns="http://www.w3.org/2000/svg" className={estilos.svgIcono} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className={estilos.textoEnvioGratis}>
                      <h4 className={estilos.tituloEnvioGratis}>Envío Gratis</h4>
                      <p className={estilos.descripcionEnvioGratis}>
                        En compras superiores a Bs{infoEnvios.montoEnvioGratis}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Información de seguimiento */}
                <div className={estilos.seccionSeguimiento}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={estilos.iconoSeguimiento} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className={estilos.textoSeguimiento}>{infoEnvios.infoSeguimiento}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sección de rastreo */}
        <div id="rastreo" className={estilos.seccionRastreo}>
          <h2 className={estilos.tituloRastreo}>{infoEnvios.tituloRastreo}</h2>
          <div className={estilos.contenedorRastreo}>
            <div className={estilos.cardRastreo}>
              <ol className={estilos.listaRastreo}>
                {infoEnvios.pasosRastreo.map((paso, index) => (
                  <li key={index} className={estilos.pasoRastreo}>
                    <div className={estilos.numeroPaso}>
                      {paso.numero}
                    </div>
                    <p className={estilos.descripcionPaso}>{paso.descripcion}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Sección de contacto */}
        <div className={estilos.seccionContacto}>
          <h2 className={estilos.tituloContacto}>{infoEnvios.tituloContacto}</h2>
          <p className={estilos.descripcionContacto}>{infoEnvios.descripcionContacto}</p>
          <a href="/contacto" className={estilos.botonContacto}>
            {infoEnvios.textoBotonContacto}
            <svg className={estilos.iconoContacto} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}