// File: src/components/Libros/NovedadesLibros.tsx

import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo, anchoPantalla } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';

import stylesMovil from '../../styles/Landing/ListaNovedades/movil.module.css';
import stylesTablet from '../../styles/Landing/ListaNovedades/tablet.module.css';
import stylesEscritorio from '../../styles/Landing/ListaNovedades/desktop.module.css';

import type { 
  DatosNovedades, 
  Libro,
  esLanzamientoReciente,
  esProximoLanzamiento,
  formatearFechaLanzamiento,
  obtenerDiasHastaLanzamiento
} from '../../../data/libros/datosNovedades';

// Declaración de tipos globales para Window
declare global {
  interface Window {
    mostrarNotificacionCarrito?: (mensaje: string) => void;
  }
}

interface PropsNovedadesLibros {
  datosNovedades: DatosNovedades;
}

export default function NovedadesLibros({ datosNovedades }: PropsNovedadesLibros) {
  // Estados principales
  const [esCliente, setEsCliente] = useState(false);
  const [librosFiltrados, setLibrosFiltrados] = useState<Libro[]>(datosNovedades.libros);
  const [cargando, setCargando] = useState(false);
  
  // Estados de filtros
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>('todas');
  const [ordenSeleccionado, setOrdenSeleccionado] = useState<string>('fecha-desc');
  const [filtroTipo, setFiltroTipo] = useState<string>('todas'); // todas, recientes, proximamente, bestsellers
  
  // Estados de stores
  const dispositivo = useStore(tipoDispositivo);
  const ancho = useStore(anchoPantalla);

  // Inicializar el estado del cliente
  useEffect(() => {
    setEsCliente(true);
    
    // Cargar filtros guardados
    try {
      const filtrosGuardados = sessionStorage.getItem('filtrosNovedades');
      if (filtrosGuardados) {
        const filtros = JSON.parse(filtrosGuardados);
        const ahora = Date.now();
        if (ahora - filtros.timestamp < 3600000) { // 1 hora
          setCategoriaSeleccionada(filtros.categoria || 'todas');
          setOrdenSeleccionado(filtros.orden || 'fecha-desc');
          setFiltroTipo(filtros.tipo || 'todas');
        }
      }
    } catch (e) {
      console.warn('Error al cargar filtros guardados:', e);
    }
  }, []);

  // Debug
  useEffect(() => {
    if (esCliente) {
      console.group('🆕 Debug Novedades');
      console.log('Dispositivo:', dispositivo);
      console.log('Total novedades:', datosNovedades.libros.length);
      console.log('Novedades filtradas:', librosFiltrados.length);
      console.log('Filtros:', { categoriaSeleccionada, ordenSeleccionado, filtroTipo });
      console.groupEnd();
    }
  }, [dispositivo, esCliente, librosFiltrados.length, categoriaSeleccionada, ordenSeleccionado, filtroTipo]);

  // Seleccionar estilos según dispositivo
  const estilos = 
    dispositivo === TIPOS_DISPOSITIVO.MOVIL ? stylesMovil :
    dispositivo === TIPOS_DISPOSITIVO.TABLET ? stylesTablet :
    stylesEscritorio;

  // Inicializar responsividad
  useEffect(() => {
    if (esCliente) {
      const limpiar = inicializarResponsividad();
      return () => limpiar?.();
    }
  }, [esCliente]);

  // Función para aplicar filtros específicos de novedades
  const aplicarFiltros = (libros: Libro[], categoria: string, orden: string, tipo: string) => {
    let resultado = [...libros];

    // 1. Filtrar por tipo de novedad
    switch (tipo) {
      case 'recientes':
        resultado = resultado.filter(libro => {
          const fechaLibro = new Date(libro.fechaLanzamiento);
          const fechaLimite = new Date();
          fechaLimite.setDate(fechaLimite.getDate() - 30); // Últimos 30 días
          return fechaLibro >= fechaLimite && fechaLibro <= new Date();
        });
        break;
      case 'proximamente':
        resultado = resultado.filter(libro => {
          const fechaLibro = new Date(libro.fechaLanzamiento);
          return fechaLibro > new Date();
        });
        break;
      case 'bestsellers':
        resultado = resultado.filter(libro => libro.esBestseller);
        break;
      // 'todas' no necesita filtro
    }

    // 2. Filtrar por categoría
    if (categoria !== 'todas') {
      resultado = resultado.filter(libro => libro.category === categoria);
    }

    // 3. Ordenar
    resultado.sort((a, b) => {
      switch (orden) {
        case 'fecha-desc':
          return new Date(b.fechaLanzamiento).getTime() - new Date(a.fechaLanzamiento).getTime();
        case 'fecha-asc':
          return new Date(a.fechaLanzamiento).getTime() - new Date(b.fechaLanzamiento).getTime();
        case 'titulo-asc':
          return a.title.localeCompare(b.title);
        case 'titulo-desc':
          return b.title.localeCompare(a.title);
        case 'precio-asc':
          return parseInt(a.price.replace(/\D/g, '')) - parseInt(b.price.replace(/\D/g, ''));
        case 'precio-desc':
          return parseInt(b.price.replace(/\D/g, '')) - parseInt(a.price.replace(/\D/g, ''));
        case 'autor-asc':
          return a.author.localeCompare(b.author);
        default:
          return 0;
      }
    });

    return resultado;
  };

  // Efecto para filtrado y ordenado
  useEffect(() => {
    if (esCliente) {
      setCargando(true);
      
      const timeoutId = setTimeout(() => {
        const resultados = aplicarFiltros(
          datosNovedades.libros, 
          categoriaSeleccionada, 
          ordenSeleccionado, 
          filtroTipo
        );
        setLibrosFiltrados(resultados);
        setCargando(false);
        
        // Guardar filtros
        try {
          const filtros = {
            categoria: categoriaSeleccionada,
            orden: ordenSeleccionado,
            tipo: filtroTipo,
            timestamp: Date.now()
          };
          sessionStorage.setItem('filtrosNovedades', JSON.stringify(filtros));
        } catch (e) {
          console.warn('No se pudieron guardar los filtros');
        }
      }, 200);

      return () => clearTimeout(timeoutId);
    }
  }, [categoriaSeleccionada, ordenSeleccionado, filtroTipo, esCliente, datosNovedades.libros]);

  // Manejadores de eventos
  const manejarCambioCategoria = (categoria: string) => setCategoriaSeleccionada(categoria);
  const manejarCambioOrden = (orden: string) => setOrdenSeleccionado(orden);
  const manejarCambioTipo = (tipo: string) => setFiltroTipo(tipo);

  const limpiarFiltros = () => {
    setCategoriaSeleccionada('todas');
    setOrdenSeleccionado('fecha-desc');
    setFiltroTipo('todas');
    try {
      sessionStorage.removeItem('filtrosNovedades');
    } catch (e) {
      console.warn('Error al limpiar filtros');
    }
  };

  const manejarClicLibro = (libro: Libro) => {
    if (esCliente) {
      console.log('Novedad seleccionada:', libro);
      // Implementar navegación
    }
  };

  // Función para determinar el estado del libro
  const obtenerEstadoLibro = (libro: Libro) => {
    const fechaLibro = new Date(libro.fechaLanzamiento);
    const hoy = new Date();
    const fechaLimite30 = new Date();
    fechaLimite30.setDate(fechaLimite30.getDate() - 30);
    
    if (fechaLibro > hoy) return 'proximo';
    if (fechaLibro >= fechaLimite30) return 'reciente';
    return 'disponible';
  };

  // Función para obtener el badge apropiado
  const obtenerBadgeLibro = (libro: Libro) => {
    const estado = obtenerEstadoLibro(libro);
    const badges = [];

    if (estado === 'proximo') {
      const diasHasta = Math.ceil((new Date(libro.fechaLanzamiento).getTime() - new Date().getTime()) / (1000 * 3600 * 24));
      badges.push({
        texto: `En ${diasHasta} días`,
        clase: estilos.badgeProximo,
        icono: '📅'
      });
    } else if (estado === 'reciente') {
      badges.push({
        texto: datosNovedades.textos.nuevoLanzamiento,
        clase: estilos.badgeNuevo,
        icono: '✨'
      });
    }

    if (libro.esBestseller) {
      badges.push({
        texto: datosNovedades.textos.bestseller,
        clase: estilos.badgeBestseller,
        icono: '🔥'
      });
    }

    if (libro.stock === 0 && estado === 'proximo') {
      badges.push({
        texto: 'Preventa',
        clase: estilos.badgePreventa,
        icono: '🚀'
      });
    } else if (libro.stock !== undefined && libro.stock < 5 && libro.stock > 0) {
      badges.push({
        texto: `Solo ${libro.stock}`,
        clase: estilos.badgeStock,
        icono: '⚠️'
      });
    }

    return badges;
  };

  // Placeholder de carga
  if (!esCliente) {
    return (
      <section className={stylesEscritorio.seccion}>
        <div className={stylesEscritorio.contenedor}>
          <div className={stylesEscritorio.header}>
            <h1 className={stylesEscritorio.titulo}>Cargando novedades...</h1>
            <div className={stylesEscritorio.skeletonTexto}></div>
          </div>
          <div className={stylesEscritorio.grid}>
            {[1, 2, 3, 4, 5, 6].map((placeholder) => (
              <div key={placeholder} className={stylesEscritorio.cardLibro}>
                <div className={stylesEscritorio.imagenPlaceholder}></div>
                <div className={stylesEscritorio.contenidoCard}>
                  <div className={stylesEscritorio.skeletonTexto}></div>
                  <div className={stylesEscritorio.skeletonTexto}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={estilos.seccion}>
      <div className={estilos.contenedor}>
        {/* Header */}
        <div className={estilos.header}>
          <div className={estilos.textoHeader}>
            <h1 className={estilos.titulo}>{datosNovedades.titulo}</h1>
            <p className={estilos.subtitulo}>{datosNovedades.subtitulo}</p>
            <p className={estilos.descripcion}>{datosNovedades.descripcionPagina}</p>
          </div>
          
          {/* Estadísticas rápidas */}
          <div className={estilos.estadisticas}>
            <div className={estilos.estadistica}>
              <span className={estilos.numeroEstadistica}>
                {datosNovedades.libros.filter(libro => {
                  const fechaLibro = new Date(libro.fechaLanzamiento);
                  const fechaLimite = new Date();
                  fechaLimite.setDate(fechaLimite.getDate() - 30);
                  return fechaLibro >= fechaLimite && fechaLibro <= new Date();
                }).length}
              </span>
              <span className={estilos.textoEstadistica}>Nuevos este mes</span>
            </div>
            <div className={estilos.estadistica}>
              <span className={estilos.numeroEstadistica}>
                {datosNovedades.libros.filter(libro => 
                  new Date(libro.fechaLanzamiento) > new Date()
                ).length}
              </span>
              <span className={estilos.textoEstadistica}>Próximos</span>
            </div>
            <div className={estilos.estadistica}>
              <span className={estilos.numeroEstadistica}>
                {datosNovedades.libros.filter(libro => libro.esBestseller).length}
              </span>
              <span className={estilos.textoEstadistica}>Bestsellers</span>
            </div>
          </div>
        </div>

        {/* Filtros y controles */}
        <div className={estilos.controles}>
          <div className={estilos.filtros}>
            {/* Filtro por tipo de novedad */}
            <div className={estilos.grupoFiltro}>
              <label htmlFor="tipo" className={estilos.labelFiltro}>
                Tipo de novedad:
              </label>
              <select
                id="tipo"
                value={filtroTipo}
                onChange={(e) => manejarCambioTipo(e.target.value)}
                className={estilos.selectFiltro}
              >
                <option value="todas">Todas las novedades</option>
                <option value="recientes">Recientes (30 días)</option>
                <option value="proximamente">Próximamente</option>
                <option value="bestsellers">Bestsellers</option>
              </select>
            </div>

            {/* Filtro de categorías */}
            <div className={estilos.grupoFiltro}>
              <label htmlFor="categoria" className={estilos.labelFiltro}>
                {datosNovedades.textos.todosCategorias}:
              </label>
              <select
                id="categoria"
                value={categoriaSeleccionada}
                onChange={(e) => manejarCambioCategoria(e.target.value)}
                className={estilos.selectFiltro}
              >
                <option value="todas">{datosNovedades.textos.todosCategorias}</option>
                {datosNovedades.filtros.categorias.map((categoria) => (
                  <option key={categoria} value={categoria}>
                    {categoria.charAt(0).toUpperCase() + categoria.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Filtro de orden */}
            <div className={estilos.grupoFiltro}>
              <label htmlFor="orden" className={estilos.labelFiltro}>
                {datosNovedades.textos.ordenarPor}:
              </label>
              <select
                id="orden"
                value={ordenSeleccionado}
                onChange={(e) => manejarCambioOrden(e.target.value)}
                className={estilos.selectFiltro}
              >
                {datosNovedades.filtros.ordenar.map((opcion) => (
                  <option key={opcion.value} value={opcion.value}>
                    {opcion.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Botón limpiar */}
            <button
              onClick={limpiarFiltros}
              className={estilos.botonLimpiar}
              disabled={categoriaSeleccionada === 'todas' && ordenSeleccionado === 'fecha-desc' && filtroTipo === 'todas'}
            >
              Limpiar filtros
            </button>
          </div>

          {/* Información de resultados */}
          <div className={estilos.infoResultados}>
            <p className={estilos.textoResultados}>
              {cargando ? 
                'Filtrando novedades...' : 
                datosNovedades.textos.mostrandoResultados.replace('{count}', librosFiltrados.length.toString())
              }
            </p>
          </div>
        </div>

        {/* Estado de carga */}
        {cargando && (
          <div className={estilos.estadoCarga}>
            <div className={estilos.spinner}></div>
            <p>Cargando las últimas novedades...</p>
          </div>
        )}

        {/* Contenido principal */}
        {!cargando && (
          <>
            {/* Sin resultados */}
            {librosFiltrados.length === 0 ? (
              <div className={estilos.sinResultados}>
                <div className={estilos.iconoSinResultados}>📚✨</div>
                <h3 className={estilos.tituloSinResultados}>
                  {datosNovedades.textos.noResultados}
                </h3>
                <p className={estilos.textoSinResultados}>
                  Intenta ajustar los filtros para ver más novedades disponibles.
                </p>
                <button onClick={limpiarFiltros} className={estilos.botonLimpiarGrande}>
                  Ver todas las novedades
                </button>
              </div>
            ) : (
              /* Grid de novedades */
              <div className={estilos.grid}>
                {librosFiltrados.map((libro) => {
                  const badges = obtenerBadgeLibro(libro);
                  const estadoLibro = obtenerEstadoLibro(libro);
                  
                  return (
                    <article 
                      key={libro.id} 
                      className={`${estilos.cardLibro} ${estilos[`card${estadoLibro.charAt(0).toUpperCase() + estadoLibro.slice(1)}`]}`}
                      onClick={() => manejarClicLibro(libro)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          manejarClicLibro(libro);
                        }
                      }}
                      aria-label={`Ver detalles de ${libro.title} por ${libro.author}`}
                      data-libro-id={libro.id}
                    >
                      <div className={estilos.imagenContainer}>
                        <img
                          src={libro.cover}
                          alt={`Portada de ${libro.title}`}
                          className={estilos.imagenLibro}
                          loading="lazy"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = '/assets/img/placeholder-libro.png';
                          }}
                        />
                        
                        {/* Badges del libro */}
                        <div className={estilos.containerBadges}>
                          {badges.map((badge, index) => (
                            <span key={index} className={badge.clase} title={badge.texto}>
                              <span className={estilos.iconoBadge}>{badge.icono}</span>
                              {badge.texto}
                            </span>
                          ))}
                        </div>

                        {/* Overlay de información rápida */}
                        <div className={estilos.overlayInfo}>
                          <div className={estilos.fechaLanzamiento}>
                            <span className={estilos.iconoFecha}>📅</span>
                            {estadoLibro === 'proximo' ? 
                              `Disponible el ${new Date(libro.fechaLanzamiento).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}` :
                              `Lanzado el ${new Date(libro.fechaLanzamiento).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}`
                            }
                          </div>
                        </div>
                      </div>

                      <div className={estilos.contenidoCard}>
                        <div className={estilos.infoLibro}>
                          <h3 className={estilos.tituloLibro} data-titulo>
                            {libro.title}
                          </h3>
                          <p className={estilos.autorLibro}>por {libro.author}</p>
                          
                          <p className={estilos.descripcionLibro}>
                            {libro.description.length > 120 
                              ? `${libro.description.substring(0, 120)}...`
                              : libro.description
                            }
                          </p>

                          {/* Categoría */}
                          <div className={estilos.metadatos}>
                            <span className={`${estilos.categoria} ${estilos[`categoria${libro.category.charAt(0).toUpperCase() + libro.category.slice(1)}`]}`}>
                              {libro.category.charAt(0).toUpperCase() + libro.category.slice(1).replace('-', ' ')}
                            </span>
                          </div>
                        </div>

                        <div className={estilos.pieCard}>
                          <div className={estilos.precio}>
                            <span className={estilos.textoPrecio}>{libro.price}</span>
                          </div>

                          <div className={estilos.acciones}>
                            {estadoLibro === 'proximo' ? (
                              <>
                                <button
                                  className={estilos.botonPreventa}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    console.log('Preventa:', libro.id);
                                  }}
                                  aria-label={`Reservar ${libro.title}`}
                                >
                                  <span className={estilos.iconoBoton}>🚀</span>
                                  Reservar
                                </button>
                                <button
                                  className={estilos.botonDetalle}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    manejarClicLibro(libro);
                                  }}
                                  aria-label={`Ver detalles de ${libro.title}`}
                                >
                                  Ver detalles
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  className={estilos.botonCarrito}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    console.log('Agregando novedad al carrito:', libro.id);
                                    if (typeof window !== 'undefined' && window.mostrarNotificacionCarrito) {
                                      window.mostrarNotificacionCarrito(`"${libro.title}" agregado al carrito`);
                                    }
                                  }}
                                  disabled={libro.stock === 0}
                                  aria-label={`Agregar ${libro.title} al carrito`}
                                >
                                  <span className={estilos.iconoBoton}>🛒</span>
                                  {libro.stock === 0 ? 'Agotado' : 'Agregar'}
                                </button>
                                <button
                                  className={estilos.botonDetalle}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    manejarClicLibro(libro);
                                  }}
                                  aria-label={`Ver detalles de ${libro.title}`}
                                >
                                  Ver más
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* Información adicional */}
        <div className={estilos.infoAdicional}>
          <div className={estilos.tarjetaInfo}>
            <div className={estilos.iconoInfo}>🔔</div>
            <div className={estilos.textoInfo}>
              <h4>Mantente al día</h4>
              <p>Recibe notificaciones de nuestras últimas novedades y lanzamientos exclusivos.</p>
            </div>
          </div>
          
          <div className={estilos.tarjetaInfo}>
            <div className={estilos.iconoInfo}>📚</div>
            <div className={estilos.textoInfo}>
              <h4>Catálogo completo</h4>
              <p>Explora toda nuestra colección de libros organizados por categorías.</p>
            </div>
          </div>
          
          <div className={estilos.tarjetaInfo}>
            <div className={estilos.iconoInfo}>🚀</div>
            <div className={estilos.textoInfo}>
              <h4>Preventas</h4>
              <p>Reserva los próximos lanzamientos y asegura tu copia antes que nadie.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}