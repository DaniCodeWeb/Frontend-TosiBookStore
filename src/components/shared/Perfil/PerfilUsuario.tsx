// File: src/components/Perfil/PerfilUsuario.tsx

import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo, anchoPantalla } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';

import stylesMovil from '../../styles/Landing/Peril/movil.module.css';
import stylesTablet from '../../styles/Landing/Peril/tablet.module.css';
import stylesEscritorio from '../../styles/Landing/Peril/desktop.module.css';

import type { InfoPerfil, LibroComprado } from '../../../data/perfil/datosPerfil';

interface PropsPerfilUsuario {
  infoPerfil: InfoPerfil;
}

export default function PerfilUsuario({ infoPerfil }: PropsPerfilUsuario) {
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
      console.group('👤 Debug Perfil Usuario');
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

  // Función para renderizar estrellas de rating
  const renderizarEstrellas = (rating: number = 0) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg 
        key={i}
        className={`${estilos.estrella} ${i < rating ? estilos.estrellaLlena : estilos.estrellaVacia}`} 
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
      </svg>
    ));
  };

  // Calcular porcentaje de progreso para meta de lectura
  const porcentajeProgreso = (infoPerfil.userInfo.booksReadThisYear / infoPerfil.userInfo.readingGoal) * 100;

  // Mostrar placeholder mientras se hidrata
  if (!esCliente) {
    return (
      <div className={stylesEscritorio.contenedorPrincipal}>
        <div className={stylesEscritorio.contenedorMaximo}>
          <div className={stylesEscritorio.headerPerfil}>
            <div className={stylesEscritorio.fondoGradiente}></div>
            <div className={stylesEscritorio.contenidoHeader}>
              <p className={stylesEscritorio.textoPlaceholder}>Cargando perfil...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={estilos.contenedorPrincipal}>
      <div className={estilos.contenedorMaximo}>

        {/* Header del Perfil */}
        <div className={estilos.headerPerfil}>
          <div className={estilos.fondoGradiente}></div>
          <div className={estilos.contenidoHeader}>
            <div className={estilos.flexHeader}>
              
              {/* Avatar */}
              <div className={estilos.contenedorAvatar}>
                <div className={estilos.avatar}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={estilos.iconoUsuario} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <button className={estilos.botonCamara}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={estilos.iconoCamara} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              </div>

              {/* Información del usuario */}
              <div className={estilos.infoUsuario}>
                <h1 className={estilos.nombreUsuario}>{infoPerfil.userInfo.name}</h1>
                <p className={estilos.emailUsuario}>{infoPerfil.userInfo.email}</p>
                <div className={estilos.badgesUsuario}>
                  <span className={estilos.badgeMiembro}>
                    Miembro desde {infoPerfil.userInfo.memberSince}
                  </span>
                  <span className={estilos.badgeLibros}>
                    {infoPerfil.userInfo.totalPurchases} libros comprados
                  </span>
                </div>
              </div>

              {/* Botones de acción */}
              <div className={estilos.botonesAccion}>
                <button className={estilos.botonPrimario}>
                  {infoPerfil.textos.botones.editarPerfil}
                </button>
                <button className={estilos.botonSecundario}>
                  {infoPerfil.textos.botones.configuracion}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Grid de contenido */}
        <div className={estilos.gridContenido}>

          {/* Columna izquierda - Información personal y estadísticas */}
          <div className={estilos.columnaIzquierda}>

            {/* Información Personal */}
            <div className={estilos.cardInformacion}>
              <h3 className={estilos.tituloCard}>
                <svg xmlns="http://www.w3.org/2000/svg" className={estilos.iconoTitulo} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {infoPerfil.textos.tituloInformacionPersonal}
              </h3>
              <div className={estilos.listaInformacion}>
                <div className={estilos.itemInformacion}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={estilos.iconoItem} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className={estilos.textoItem}>{infoPerfil.userInfo.email}</span>
                </div>
                <div className={estilos.itemInformacion}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={estilos.iconoItem} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className={estilos.textoItem}>{infoPerfil.userInfo.phone}</span>
                </div>
                <div className={estilos.itemInformacion}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={estilos.iconoItem} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className={estilos.textoItem}>{infoPerfil.userInfo.address}</span>
                </div>
              </div>
            </div>

            {/* Estadísticas de Lectura */}
            <div className={estilos.cardEstadisticas}>
              <h3 className={estilos.tituloCard}>
                <svg xmlns="http://www.w3.org/2000/svg" className={estilos.iconoTitulo} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                {infoPerfil.textos.tituloEstadisticasLectura}
              </h3>
              <div className={estilos.gridEstadisticas}>
                <div className={estilos.estadisticaAzul}>
                  <div className={estilos.numeroEstadistica}>{infoPerfil.userInfo.totalPurchases}</div>
                  <div className={estilos.textoEstadistica}>{infoPerfil.textos.textoLibrosComprados}</div>
                </div>
                <div className={estilos.estadisticaVerde}>
                  <div className={estilos.numeroEstadistica}>{infoPerfil.userInfo.booksReadThisYear}</div>
                  <div className={estilos.textoEstadistica}>{infoPerfil.textos.textoLeidosEsteAno}</div>
                </div>
                <div className={estilos.estadisticaMorada}>
                  <div className={estilos.numeroEstadistica}>{infoPerfil.userInfo.favoriteGenre}</div>
                  <div className={estilos.textoEstadistica}>{infoPerfil.textos.textoGeneroFavorito}</div>
                </div>
              </div>

              {/* Progreso Meta de Lectura */}
              <div className={estilos.progresoMeta}>
                <div className={estilos.encabezadoProgreso}>
                  <span className={estilos.textoProgreso}>{infoPerfil.textos.textoMetaLectura}</span>
                  <span className={estilos.numeroProgreso}>
                    {infoPerfil.userInfo.booksReadThisYear}/{infoPerfil.userInfo.readingGoal}
                  </span>
                </div>
                <div className={estilos.barraProgreso}>
                  <div 
                    className={estilos.progresoLleno} 
                    style={{ width: `${porcentajeProgreso}%` }}
                  ></div>
                </div>
              </div>
            </div>

          </div>

          {/* Columna derecha - Libros y recomendaciones */}
          <div className={estilos.columnaDerecha}>

            {/* Mis Libros Comprados */}
            <div className={estilos.cardBiblioteca}>
              <div className={estilos.encabezadoCard}>
                <h3 className={estilos.tituloCardGrande}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={estilos.iconoTituloGrande} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  {infoPerfil.textos.tituloMiBiblioteca} ({infoPerfil.purchasedBooks.length})
                </h3>
                <a href="/libros/mis-compras" className={estilos.enlaceVerTodos}>
                  {infoPerfil.textos.botones.verTodos}
                </a>
              </div>

              <div className={estilos.gridLibros}>
                {infoPerfil.purchasedBooks.map((libro) => (
                  <div key={libro.id} className={estilos.cardLibro}>
                    <div className={estilos.contenidoLibro}>
                      <img src={libro.cover} alt={libro.title} className={estilos.portadaLibro} />
                      <div className={estilos.infoLibro}>
                        <h4 className={estilos.tituloLibro}>{libro.title}</h4>
                        <p className={estilos.autorLibro}>{libro.author}</p>

                        {libro.status === 'Completado' ? (
                          <div className={estilos.ratingLibro}>
                            <div className={estilos.estrellas}>
                              {renderizarEstrellas(libro.rating)}
                            </div>
                            <span className={estilos.numeroRating}>({libro.rating || 0}/5)</span>
                          </div>
                        ) : (
                          <div className={estilos.progresoLibro}>
                            <div className={estilos.encabezadoProgresoLibro}>
                              <span className={estilos.textoProgresoLibro}>Progreso</span>
                              <span className={estilos.porcentajeProgreso}>{libro.progress}%</span>
                            </div>
                            <div className={estilos.barraProgresoLibro}>
                              <div 
                                className={estilos.progresoLibroLleno} 
                                style={{ width: `${libro.progress}%` }}
                              ></div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recomendaciones */}
            <div className={estilos.cardRecomendaciones}>
              <div className={estilos.encabezadoCard}>
                <h3 className={estilos.tituloCardGrande}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={estilos.iconoTituloGrande} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {infoPerfil.textos.tituloRecomendaciones}
                </h3>
                <a href="/libros/ListaLibros" className={estilos.enlaceExplorar}>
                  {infoPerfil.textos.botones.explorarMas}
                </a>
              </div>

              <div className={estilos.gridRecomendaciones}>
                {infoPerfil.recommendedBooks.map((libro) => (
                  <div key={libro.id} className={estilos.cardRecomendacion}>
                    <a href={`/libros/${libro.category}/${libro.id}`} className={estilos.enlaceRecomendacion}>
                      <div className={estilos.contenedorPortada}>
                        <img src={libro.cover} alt={libro.title} className={estilos.portadaRecomendacion} />
                        <div className={estilos.overlayPortada}></div>
                      </div>
                      <h4 className={estilos.tituloRecomendacion}>{libro.title}</h4>
                      <p className={estilos.autorRecomendacion}>{libro.author}</p>
                      <p className={estilos.precioRecomendacion}>{libro.price}</p>
                    </a>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}