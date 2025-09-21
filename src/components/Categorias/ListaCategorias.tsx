// File: src/components/Categorias/ListaCategorias.tsx

import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo, anchoPantalla } from '../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../stores/responsividad/inicializarResponsividad';

import stylesMovil from '../../styles/Landing/ListaCategorias/movil.module.css';
import stylesTablet from '../../styles/Landing/ListaCategorias/tablet.module.css';
import stylesEscritorio from '../../styles/Landing/ListaCategorias/desktop.module.css';

import type { DatosCategorias, Categoria } from '../../data/categorias/datosCategorias';

interface PropsListaCategorias {
  datosCategorias: DatosCategorias;
}

type VistaCategoria = 'grid' | 'lista' | 'cartas';

export default function ListaCategorias({ datosCategorias }: PropsListaCategorias) {
  const [esCliente, setEsCliente] = useState(false);
  const [categoriasFiltradas, setCategoriasFiltradas] = useState<Categoria[]>([]);
  const [busqueda, setBusqueda] = useState<string>('');
  const [ordenSeleccionado, setOrdenSeleccionado] = useState<string>('orden-asc');
  const [vistaSeleccionada, setVistaSeleccionada] = useState<VistaCategoria>('grid');
  const [imagenFondoActual, setImagenFondoActual] = useState<string>('');
  
  const dispositivo = useStore(tipoDispositivo);
  const ancho = useStore(anchoPantalla);

  // Inicializar el estado del cliente
  useEffect(() => {
    setEsCliente(true);
    setImagenFondoActual(datosCategorias.imagenFondoPrincipal);
  }, [datosCategorias.imagenFondoPrincipal]);

  // Debug cuando estemos en el cliente
  useEffect(() => {
    if (esCliente) {
      console.group('📚 Debug Lista de Categorías');
      console.log('Dispositivo detectado:', dispositivo);
      console.log('Ancho desde store:', ancho);
      console.log('Ancho real ventana:', typeof window !== 'undefined' ? window.innerWidth : 'N/A');
      console.log('Total categorías:', datosCategorias.categorias.length);
      console.groupEnd();
    }
  }, [dispositivo, ancho, esCliente, datosCategorias.categorias.length]);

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

  // Función para filtrar y ordenar categorías
  const filtrarYOrdenarCategorias = (termino: string, orden: string) => {
    let categoriasResultado = datosCategorias.categorias.filter(categoria => categoria.activa);

    // Filtrar por búsqueda
    if (termino.trim()) {
      const terminoLowerCase = termino.toLowerCase();
      categoriasResultado = categoriasResultado.filter(categoria =>
        categoria.nombre.toLowerCase().includes(terminoLowerCase) ||
        categoria.descripcion.toLowerCase().includes(terminoLowerCase)
      );
    }

    // Ordenar
    categoriasResultado.sort((a, b) => {
      switch (orden) {
        case 'nombre-asc':
          return a.nombre.localeCompare(b.nombre);
        case 'nombre-desc':
          return b.nombre.localeCompare(a.nombre);
        case 'libros-desc':
          return b.totalLibros - a.totalLibros;
        case 'libros-asc':
          return a.totalLibros - b.totalLibros;
        case 'orden-asc':
          return a.orden - b.orden;
        case 'reciente':
          return new Date(b.fechaCreacion).getTime() - new Date(a.fechaCreacion).getTime();
        default:
          return a.orden - b.orden;
      }
    });

    return categoriasResultado;
  };

  // Efectos para filtrado y ordenado
  useEffect(() => {
    if (esCliente) {
      const resultados = filtrarYOrdenarCategorias(busqueda, ordenSeleccionado);
      setCategoriasFiltradas(resultados);
    }
  }, [busqueda, ordenSeleccionado, esCliente, datosCategorias.categorias]);

  // Manejar cambio de búsqueda
  const manejarCambioBusqueda = (termino: string) => {
    setBusqueda(termino);
  };

  // Manejar cambio de orden
  const manejarCambioOrden = (orden: string) => {
    setOrdenSeleccionado(orden);
  };

  // Manejar cambio de vista
  const manejarCambioVista = (vista: VistaCategoria) => {
    setVistaSeleccionada(vista);
  };

  // Manejar hover en categoría para cambiar fondo
  const manejarHoverCategoria = (categoria: Categoria | null) => {
    if (categoria) {
      setImagenFondoActual(categoria.imagenFondo);
    } else {
      setImagenFondoActual(datosCategorias.imagenFondoPrincipal);
    }
  };

  // Manejar clic en categoría
  const manejarClicCategoria = (categoria: Categoria) => {
    if (esCliente) {
      console.log('Categoría seleccionada:', categoria.slug);
      // window.location.href = `/libros/categoria/${categoria.slug}`;
    }
  };

  // Limpiar búsqueda
  const limpiarBusqueda = () => {
    setBusqueda('');
  };

  // Mostrar placeholder mientras se hidrata
  if (!esCliente) {
    return (
      <section className={stylesEscritorio.seccion}>
        <div 
          className={stylesEscritorio.fondoHero}
          style={{ backgroundImage: `url(${datosCategorias.imagenFondoPrincipal})` }}
        >
          <div className={stylesEscritorio.overlayFondo}></div>
          <div className={stylesEscritorio.contenedorHero}>
            <h1 className={stylesEscritorio.tituloHero}>Cargando...</h1>
          </div>
        </div>
        <div className={stylesEscritorio.contenedor}>
          <div className={stylesEscritorio.grid}>
            {[1, 2, 3, 4].map((placeholder) => (
              <div key={placeholder} className={stylesEscritorio.cardCategoria}>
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
      {/* Hero Section con fondo dinámico */}
      <div 
        className={estilos.fondoHero}
        style={{ 
          backgroundImage: `url(${imagenFondoActual})`,
          transition: 'background-image 0.5s ease-in-out'
        }}
      >
        <div className={estilos.overlayFondo}></div>
        <div className={estilos.contenedorHero}>
          <div className={estilos.textoHero}>
            <h1 className={estilos.tituloHero}>{datosCategorias.titulo}</h1>
            <p className={estilos.subtituloHero}>{datosCategorias.subtitulo}</p>
            <p className={estilos.descripcionHero}>{datosCategorias.descripcionPagina}</p>
          </div>
        </div>
      </div>

      <div className={estilos.contenedor}>
        {/* Buscador y controles */}
        <div className={estilos.controles}>
          <div className={estilos.grupoBusqueda}>
            <div className={estilos.contenedorBusqueda}>
              <input
                type="text"
                placeholder={datosCategorias.filtros.busqueda.placeholder}
                value={busqueda}
                onChange={(e) => manejarCambioBusqueda(e.target.value)}
                className={estilos.inputBusqueda}
                title={datosCategorias.filtros.busqueda.ayuda}
              />
              <svg className={estilos.iconoBusqueda} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {busqueda && (
                <button
                  onClick={limpiarBusqueda}
                  className={estilos.botonLimpiar}
                  title={datosCategorias.textos.limpiarBusqueda}
                >
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          <div className={estilos.grupoFiltros}>
            {/* Filtro de ordenamiento */}
            <div className={estilos.grupoFiltro}>
              <label htmlFor="orden" className={estilos.labelFiltro}>
                {datosCategorias.textos.ordenarPor}:
              </label>
              <select
                id="orden"
                value={ordenSeleccionado}
                onChange={(e) => manejarCambioOrden(e.target.value)}
                className={estilos.selectFiltro}
              >
                {datosCategorias.filtros.ordenar.map((opcion) => (
                  <option key={opcion.value} value={opcion.value}>
                    {opcion.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Selector de vista */}
            <div className={estilos.grupoVista}>
              <span className={estilos.labelVista}>{datosCategorias.textos.cambiarVista}:</span>
              <div className={estilos.botonesVista}>
                {datosCategorias.filtros.vista.map((vista) => (
                  <button
                    key={vista.value}
                    onClick={() => manejarCambioVista(vista.value as VistaCategoria)}
                    className={`${estilos.botonVista} ${vistaSeleccionada === vista.value ? estilos.vistaActiva : ''}`}
                    title={vista.label}
                  >
                    {vista.icono === 'grid' && (
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                      </svg>
                    )}
                    {vista.icono === 'list' && (
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                      </svg>
                    )}
                    {vista.icono === 'cards' && (
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14-7H5a2 2 0 00-2 2v12a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2z" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Contador de resultados */}
          <div className={estilos.resultados}>
            <span className={estilos.contador}>
              {datosCategorias.textos.mostrandoResultados.replace('{count}', categoriasFiltradas.length.toString())}
            </span>
          </div>
        </div>

        {/* Grid/Lista de categorías */}
        {categoriasFiltradas.length > 0 ? (
          <div className={`${estilos.contenedorCategorias} ${estilos[`vista${vistaSeleccionada.charAt(0).toUpperCase() + vistaSeleccionada.slice(1)}`]}`}>
            {categoriasFiltradas.map((categoria) => (
              <article
                key={categoria.id}
                className={estilos.cardCategoria}
                onMouseEnter={() => manejarHoverCategoria(categoria)}
                onMouseLeave={() => manejarHoverCategoria(null)}
                onClick={() => manejarClicCategoria(categoria)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    manejarClicCategoria(categoria);
                  }
                }}
              >
                {/* Imagen de la categoría */}
                <div className={estilos.contenedorImagen}>
                  <img
                    src={categoria.imagen}
                    alt={`Categoría ${categoria.nombre}`}
                    className={estilos.imagenCategoria}
                    loading="lazy"
                  />
                  <div 
                    className={estilos.overlayColor}
                    style={{ backgroundColor: categoria.color + '20' }}
                  ></div>
                  <div className={estilos.overlayImagen}>
                    <span className={estilos.textoOverlay}>Explorar</span>
                  </div>
                </div>

                {/* Contenido de la categoría */}
                <div className={estilos.contenidoCard}>
                  <div className={estilos.infoCategoria}>
                    <h3 
                      className={estilos.nombreCategoria}
                      style={{ borderBottomColor: categoria.color }}
                    >
                      {categoria.nombre}
                    </h3>
                    <p className={estilos.descripcionCategoria}>{categoria.descripcion}</p>
                  </div>

                  <div className={estilos.estadisticas}>
                    <div className={estilos.totalLibros}>
                      <svg className={estilos.iconoLibro} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <span>
                        {datosCategorias.textos.librosEnCategoria.replace('{count}', categoria.totalLibros.toString())}
                      </span>
                    </div>
                  </div>

                  {/* Botón de acción */}
                  <button 
                    className={estilos.botonExplorar}
                    style={{ backgroundColor: categoria.color }}
                    onClick={(e) => {
                      e.stopPropagation();
                      manejarClicCategoria(categoria);
                    }}
                  >
                    Explorar categoría
                    <svg className={estilos.iconoFlecha} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className={estilos.tituloSinResultados}>
                {datosCategorias.textos.noResultados}
              </h3>
              <p className={estilos.descripcionSinResultados}>
                {busqueda ? 
                  `No encontramos categorías que coincidan con "${busqueda}"` : 
                  datosCategorias.textos.sinCategoriasActivas
                }
              </p>
              {busqueda && (
                <button 
                  onClick={limpiarBusqueda}
                  className={estilos.botonLimpiarResultados}
                >
                  {datosCategorias.textos.limpiarBusqueda}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Enlace para ver todos los libros */}
        <div className={estilos.accionesGenerales}>
          <a href="/landing/libros/libros/" className={estilos.enlaceTodosLibros}>
            {datosCategorias.textos.verTodosLibros}
            <svg className={estilos.iconoFlecha} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}