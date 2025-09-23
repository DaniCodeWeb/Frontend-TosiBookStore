// File: src/components/FAQs/PreguntasFrecuentes.tsx

import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo, anchoPantalla } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';

import stylesMovil from '../../styles/Landing/Preguntas/movil.module.css';
import stylesTablet from '../../styles/Landing/Preguntas/tablet.module.css';
import stylesEscritorio from '../../styles/Landing/Preguntas/desktop.module.css';

import type { InfoFAQs, CategoriaFAQ, PreguntaFAQ } from '../../../data/preguntas/datosFaqs';

interface PropsPreguntasFrecuentes {
  infoFaqs: InfoFAQs;
}

export default function PreguntasFrecuentes({ infoFaqs }: PropsPreguntasFrecuentes) {
  const [esCliente, setEsCliente] = useState(false);
  const [terminoBusqueda, setTerminoBusqueda] = useState('');
  const [preguntasVisibles, setPreguntasVisibles] = useState<Set<string>>(new Set());
  
  const dispositivo = useStore(tipoDispositivo);
  const ancho = useStore(anchoPantalla);

  // Inicializar el estado del cliente
  useEffect(() => {
    setEsCliente(true);
  }, []);

  // Debug cuando estemos en el cliente
  useEffect(() => {
    if (esCliente) {
      console.group('❓ Debug Preguntas Frecuentes');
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

  // Manejar búsqueda
  const manejarBusqueda = (evento: React.ChangeEvent<HTMLInputElement>) => {
    const termino = evento.target.value.toLowerCase();
    setTerminoBusqueda(termino);

    if (termino.length > 2) {
      // Encontrar preguntas que coincidan y abrirlas
      const preguntasCoincidentes = new Set<string>();
      
      infoFaqs.categorias.forEach((categoria, categoriaIndex) => {
        categoria.questions.forEach((pregunta, preguntaIndex) => {
          const coincidePregunta = pregunta.question.toLowerCase().includes(termino);
          const coincideRespuesta = pregunta.answer.toLowerCase().includes(termino);
          
          if (coincidePregunta || coincideRespuesta) {
            preguntasCoincidentes.add(`${categoriaIndex}-${preguntaIndex}`);
          }
        });
      });
      
      setPreguntasVisibles(preguntasCoincidentes);
    } else {
      setPreguntasVisibles(new Set());
    }
  };

  // Manejar clic en categoría
  const manejarClicCategoria = (categoriaIndex: number) => {
    if (esCliente) {
      const elementoCategoria = document.getElementById(`category-${categoriaIndex}`);
      if (elementoCategoria) {
        elementoCategoria.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Determinar si una pregunta debe estar visible
  const debeEstarVisible = (categoriaIndex: number, preguntaIndex: number, pregunta: PreguntaFAQ): boolean => {
    if (!terminoBusqueda) return true;
    
    const coincidePregunta = pregunta.question.toLowerCase().includes(terminoBusqueda.toLowerCase());
    const coincideRespuesta = pregunta.answer.toLowerCase().includes(terminoBusqueda.toLowerCase());
    
    return coincidePregunta || coincideRespuesta;
  };

  // Determinar si una pregunta debe estar abierta
  const debeEstarAbierta = (categoriaIndex: number, preguntaIndex: number): boolean => {
    return preguntasVisibles.has(`${categoriaIndex}-${preguntaIndex}`);
  };

  // Mostrar placeholder mientras se hidrata
  if (!esCliente) {
    return (
      <section className={stylesEscritorio.seccion}>
        <div className={stylesEscritorio.contenedor}>
          <h1 className={stylesEscritorio.titulo}>Cargando...</h1>
          <div className={stylesEscritorio.cardPrincipal}>
            <div className={stylesEscritorio.contenidoCard}>
              <div className={stylesEscritorio.contenidoCardInterior}>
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

  return (
    <section className={estilos.seccion}>
      <div className={estilos.contenedor}>
        <h1 className={estilos.titulo}>{infoFaqs.titulo}</h1>

        {/* Card principal de FAQs */}
        <div className={estilos.cardPrincipal}>
          <div className={estilos.contenidoCard}>
            <div className={estilos.contenidoCardInterior}>
              <p className={estilos.descripcion}>
                {infoFaqs.descripcion}
              </p>

              {/* Búsqueda de FAQs */}
              <div className={estilos.contenedorBuscador}>
                <div className={estilos.buscadorRelativo}>
                  <div className={estilos.iconoBuscador}>
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Buscar pregunta..."
                    className={estilos.inputBuscador}
                    value={terminoBusqueda}
                    onChange={manejarBusqueda}
                  />
                </div>
              </div>

              {/* Navegación de categorías */}
              <div className={estilos.navegacionCategorias}>
                <div className={estilos.contenedorBotonesCategorias}>
                  {infoFaqs.categorias.map((categoria, index) => (
                    <button
                      key={index}
                      className={estilos.botonCategoria}
                      onClick={() => manejarClicCategoria(index)}
                    >
                      {categoria.category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contenido de FAQs por categoría */}
        <div className={estilos.contenedorFaqs}>
          {infoFaqs.categorias.map((categoria, categoriaIndex) => (
            <div key={categoriaIndex} id={`category-${categoriaIndex}`} className={estilos.categoriaFaq}>
              <h2 className={estilos.tituloCategoria}>
                <span className={estilos.numeroCategoria}>
                  {categoriaIndex + 1}
                </span>
                {categoria.category}
              </h2>

              <div className={estilos.listaPreguntas}>
                {categoria.questions.map((pregunta, preguntaIndex) => (
                  <div 
                    key={preguntaIndex} 
                    className={`${estilos.preguntaItem} ${
                      !debeEstarVisible(categoriaIndex, preguntaIndex, pregunta) ? estilos.oculto : ''
                    }`}
                  >
                    <details 
                      className={estilos.preguntaDetalle}
                      open={debeEstarAbierta(categoriaIndex, preguntaIndex)}
                    >
                      <summary className={estilos.preguntaBoton}>
                        <h3 className={estilos.tituloPregunta}>{pregunta.question}</h3>
                        <span className={estilos.iconoFlecha}>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        </span>
                      </summary>
                      <div className={estilos.respuestaContenedor}>
                        <p className={estilos.textoRespuesta}>{pregunta.answer}</p>
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Sección de contacto */}
        <div className={estilos.seccionContacto}>
          <h2 className={estilos.tituloContacto}>{infoFaqs.tituloContacto}</h2>
          <p className={estilos.descripcionContacto}>{infoFaqs.descripcionContacto}</p>
          <a href="/contacto" className={estilos.botonContacto}>
            {infoFaqs.textoBotonContacto}
            <svg className={estilos.iconoContacto} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}