// File: src/components/Libros/ListaLibros.tsx

import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo, anchoPantalla } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';

import stylesMovil from '../../../styles/Landing/ListaLibros/movil.module.css';
import stylesTablet from '../../../styles/Landing/ListaLibros/tablet.module.css';
import stylesEscritorio from '../../../styles/Landing/ListaLibros/desktop.module.css';

import type { DatosLibros, Libro } from '../../../data/libros/datosLibros';

interface PropsListaLibros {
  datosLibros: DatosLibros;
}

export default function ListaLibros({ datosLibros }: PropsListaLibros) {
  const [esCliente, setEsCliente] = useState(false);
  const [librosFiltrados, setLibrosFiltrados] = useState<Libro[]>(datosLibros.libros);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>('todas');
  const [ordenSeleccionado, setOrdenSeleccionado] = useState<string>('titulo-asc');
  const [terminoBusqueda, setTerminoBusqueda] = useState<string>('');
  
  const dispositivo = useStore(tipoDispositivo);
  const ancho = useStore(anchoPantalla);

  // Inicializar el estado del cliente
  useEffect(() => {
    setEsCliente(true);
  }, []);

  // Debug cuando estemos en el cliente
  useEffect(() => {
    if (esCliente) {
      console.group('📚 Debug Lista de Libros');
      console.log('Dispositivo detectado:', dispositivo);
      console.log('Ancho desde store:', ancho);
      console.log('Ancho real ventana:', typeof window !== 'undefined' ? window.innerWidth : 'N/A');
      console.log('Total libros:', datosLibros.libros.length);
      console.groupEnd();
    }
  }, [dispositivo, ancho, esCliente, datosLibros.libros.length]);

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

  // Función para filtrar, buscar y ordenar libros
  const filtrarBuscarYOrdenarLibros = (categoria: string, orden: string, busqueda: string) => {
    let librosResultado = [...datosLibros.libros];

    // Filtrar por término de búsqueda
    if (busqueda.trim()) {
      const terminoLimpio = busqueda.toLowerCase().trim();
      librosResultado = librosResultado.filter(libro => 
        libro.title.toLowerCase().includes(terminoLimpio) ||
        libro.author.toLowerCase().includes(terminoLimpio) ||
        libro.description.toLowerCase().includes(terminoLimpio) ||
        libro.category.toLowerCase().includes(terminoLimpio)
      );
    }

    // Filtrar por categoría
    if (categoria !== 'todas') {
      librosResultado = librosResultado.filter(libro => libro.category === categoria);
    }

    // Ordenar
    librosResultado.sort((a, b) => {
      switch (orden) {
        case 'titulo-asc':
          return a.title.localeCompare(b.title);
        case 'titulo-desc':
          return b.title.localeCompare(a.title);
        case 'autor-asc':
          return a.author.localeCompare(b.author);
        case 'precio-asc':
          return parseInt(a.price.replace(/\D/g, '')) - parseInt(b.price.replace(/\D/g, ''));
        case 'precio-desc':
          return parseInt(b.price.replace(/\D/g, '')) - parseInt(a.price.replace(/\D/g, ''));
        default:
          return 0;
      }
    });

    return librosResultado;
  };

  // Efectos para filtrado, búsqueda y ordenado
  useEffect(() => {
    if (esCliente) {
      const resultados = filtrarBuscarYOrdenarLibros(categoriaSeleccionada, ordenSeleccionado, terminoBusqueda);
      setLibrosFiltrados(resultados);
    }
  }, [categoriaSeleccionada, ordenSeleccionado, terminoBusqueda, esCliente, datosLibros.libros]);

  // Manejar cambio de categoría
  const manejarCambioCategoria = (categoria: string) => {
    setCategoriaSeleccionada(categoria);
  };

  // Manejar cambio de orden
  const manejarCambioOrden = (orden: string) => {
    setOrdenSeleccionado(orden);
  };

  // Manejar cambio en búsqueda
  const manejarCambioBusqueda = (busqueda: string) => {
    setTerminoBusqueda(busqueda);
  };

  // Limpiar filtros
  const limpiarFiltros = () => {
    setCategoriaSeleccionada('todas');
    setOrdenSeleccionado('titulo-asc');
    setTerminoBusqueda('');
  };

  // Manejar clic en libro
  const manejarClicLibro = (libroId: string) => {
    if (esCliente) {
      // Navegar al detalle del libro o agregar al carrito
      console.log('Libro seleccionado:', libroId);
      // window.location.href = `/libros/${libroId}`;
    }
  };

  // Mostrar placeholder mientras se hidrata
  if (!esCliente) {
    return (
      <section className={stylesEscritorio.seccion}>
        <div className={stylesEscritorio.contenedor}>
          <h1 className={stylesEscritorio.titulo}>Cargando...</h1>
          <div className={stylesEscritorio.grid}>
            {[1, 2, 3, 4].map((placeholder) => (
              <div key={placeholder} className={stylesEscritorio.cardLibro}>
                <div className={stylesEscritorio.imagenPlaceholder}></div>
                <div className={stylesEscritorio.contenidoCard}>
                  <div className={stylesEscritorio.textoPlaceholder}></div>
                  <div className={stylesEscritorio.textoPlaceholder}></div>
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
            <h1 className={estilos.titulo}>{datosLibros.titulo}</h1>
            <p className={estilos.subtitulo}>{datosLibros.subtitulo}</p>
            <p className={estilos.descripcion}>{datosLibros.descripcionPagina}</p>
          </div>
        </div>

        {/* Buscador principal */}
        <div className={estilos.contenedorBuscador}>
          <div className={estilos.buscadorPrincipal}>
            <div className={estilos.inputBuscador}>
              <svg className={estilos.iconoBuscar} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Buscar por título, autor, descripción..."
                value={terminoBusqueda}
                onChange={(e) => manejarCambioBusqueda(e.target.value)}
                className={estilos.campoBusqueda}
              />
              {terminoBusqueda && (
                <button 
                  onClick={() => setTerminoBusqueda('')}
                  className={estilos.botonLimpiarBusqueda}
                  aria-label="Limpiar búsqueda"
                >
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filtros y controles */}
        <div className={estilos.controles}>
          <div className={estilos.filtros}>
            {/* Filtro de categorías */}
            <div className={estilos.grupoFiltro}>
              <label htmlFor="categoria" className={estilos.labelFiltro}>
                <svg className={estilos.iconoFiltro} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                Categoría:
              </label>
              <select
                id="categoria"
                value={categoriaSeleccionada}
                onChange={(e) => manejarCambioCategoria(e.target.value)}
                className={estilos.selectFiltro}
              >
                <option value="todas">{datosLibros.textos.todosCategorias}</option>
                {datosLibros.filtros.categorias.map((categoria) => (
                  <option key={categoria} value={categoria}>
                    {categoria.charAt(0).toUpperCase() + categoria.slice(1).replace('-', ' ')}
                  </option>
                ))}
              </select>
            </div>

            {/* Filtro de ordenamiento */}
            <div className={estilos.grupoFiltro}>
              <label htmlFor="orden" className={estilos.labelFiltro}>
                <svg className={estilos.iconoFiltro} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                </svg>
                {datosLibros.textos.ordenarPor}:
              </label>
              <select
                id="orden"
                value={ordenSeleccionado}
                onChange={(e) => manejarCambioOrden(e.target.value)}
                className={estilos.selectFiltro}
              >
                {datosLibros.filtros.ordenar.map((opcion) => (
                  <option key={opcion.value} value={opcion.value}>
                    {opcion.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Contador de resultados y botón limpiar */}
          <div className={estilos.resultados}>
            <span className={estilos.contador}>
              {datosLibros.textos.mostrandoResultados.replace('{count}', librosFiltrados.length.toString())}
            </span>
            {(categoriaSeleccionada !== 'todas' || ordenSeleccionado !== 'titulo-asc' || terminoBusqueda) && (
              <button 
                onClick={limpiarFiltros}
                className={estilos.botonLimpiar}
              >
                <svg className={estilos.iconoLimpiar} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Limpiar filtros
              </button>
            )}
          </div>
        </div>

        {/* Grid de libros */}
        {librosFiltrados.length > 0 ? (
          <div className={estilos.grid}>
            {librosFiltrados.map((libro) => (
              <article
                key={libro.id}
                className={estilos.cardLibro}
                onClick={() => manejarClicLibro(libro.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    manejarClicLibro(libro.id);
                  }
                }}
              >
                {/* Imagen del libro */}
                <div className={estilos.contenedorImagen}>
                  <img
                    src={libro.cover}
                    alt={`Portada del libro ${libro.title}`}
                    className={estilos.imagenLibro}
                    loading="lazy"
                  />
                  <div className={estilos.overlayImagen}>
                    <span className={estilos.textoOverlay}>Ver detalles</span>
                  </div>
                </div>

                {/* Contenido del libro */}
                <div className={estilos.contenidoCard}>
                  <div className={estilos.infoLibro}>
                    <h3 className={estilos.tituloLibro} title={libro.title}>
                      {libro.title}
                    </h3>
                    <p className={estilos.autorLibro}>por {libro.author}</p>
                    <p className={estilos.descripcionLibro} title={libro.description}>
                      {libro.description}
                    </p>
                  </div>

                  <div className={estilos.pieCard}>
                    <div className={estilos.categoriaLibro}>
                      <span className={estilos.tagCategoria}>
                        {libro.category.replace('-', ' ')}
                      </span>
                    </div>
                    <div className={estilos.precioLibro}>
                      <span className={estilos.precio}>{libro.price}</span>
                    </div>
                  </div>

                  {/* Botón de acción */}
                  <button 
                    className={estilos.botonAgregar}
                    onClick={(e) => {
                      e.stopPropagation();
                      console.log('Agregar al carrito:', libro.id);
                    }}
                    aria-label={`Agregar ${libro.title} al carrito`}
                  >
                    Agregar al carrito
                    <svg className={estilos.iconoCarrito} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.8 9M7 13v6a2 2 0 002 2h6a2 2 0 002-2v-6" />
                    </svg>
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className={estilos.sinResultados}>
            <div className={estilos.contenidoSinResultados}>
              <svg className={estilos.iconoSinResultados} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <h3 className={estilos.tituloSinResultados}>
                {terminoBusqueda ? 
                  `No se encontraron resultados para "${terminoBusqueda}"` :
                  datosLibros.textos.noResultados
                }
              </h3>
              <p className={estilos.descripcionSinResultados}>
                {terminoBusqueda ?
                  'Intenta con otros términos de búsqueda o cambia los filtros' :
                  'Intenta cambiar los filtros para encontrar más libros'
                }
              </p>
              {(categoriaSeleccionada !== 'todas' || ordenSeleccionado !== 'titulo-asc' || terminoBusqueda) && (
                <button 
                  onClick={limpiarFiltros}
                  className={estilos.botonLimpiarSinResultados}
                >
                  Limpiar todos los filtros
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}