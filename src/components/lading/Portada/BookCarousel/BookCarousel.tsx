import React, { useState, useEffect, useRef } from 'react';
import { useResponsiveDevice } from '../../../../hooks/useResponsiveDevice';

import movilStyles from '../../../../styles/Landing/BookCarousel/movil.module.css';
import tabletStyles from '../../../../styles/Landing/BookCarousel/tablet.module.css';
import escritorioStyles from '../../../../styles/Landing/BookCarousel/desktop.module.css';

// ✅ Interfaz local que acepta libros con o sin description
interface LocalBook {
  id: number;
  title: string;
  author: string;
  cover: string;
  url: string;
  description?: string; // ✅ Opcional para mayor flexibilidad
}

interface BookCarouselProps {
  books: LocalBook[]; // ✅ Usar la interfaz local
  maxWidth?: string;
  visibleCards?: number;
}

const BookCarousel: React.FC<BookCarouselProps> = ({ 
  books, 
  maxWidth = "4xl", 
  visibleCards = 3 
}) => {
  const [currentPage, setCurrentPage] = useState(0);
  const carouselWrapperRef = useRef<HTMLDivElement>(null);
  const bookCardRef = useRef<HTMLDivElement>(null);

  // ✅ Usar el hook personalizado para evitar hydration mismatch
  const {
    currentDevice,
    isClient,
    isMobile,
    isTablet,
    getStyles,
    debugInfo
  } = useResponsiveDevice();

  // ✅ Seleccionar estilos de forma consistente
  const styles = getStyles(movilStyles, tabletStyles, escritorioStyles);

  // ✅ Debug logs solo en cliente
  useEffect(() => {
    if (isClient) {
      console.group('📚 Debug BookCarousel');
      console.log('Dispositivo actual:', currentDevice);
      console.log('Debug info:', debugInfo);
      console.groupEnd();
    }
  }, [currentDevice, debugInfo, isClient]);

  // ✅ Configuración responsiva usando el dispositivo consistente
  const getVisibleCards = () => {
    // Durante SSR y hasta hidratación, usar valores por defecto
    if (!isClient) {
      return visibleCards;
    }
    
    // Usar currentDevice del hook en lugar del store directamente
    if (isMobile) return 1;
    if (isTablet) return 2;
    return visibleCards;
  };

  const currentVisibleCards = getVisibleCards();
  const totalPages = Math.ceil(books.length / currentVisibleCards);

  // ✅ Función para abrir el modal del libro (igual que en BookSearch)
  const handleBookClick = (e: React.MouseEvent, book: LocalBook) => {
    e.preventDefault();
    
    // ✅ Transformar LocalBook a formato esperado por el modal
    const modalBook = {
      id: book.id,
      title: book.title,
      author: book.author,
      cover: book.cover,
      url: book.url,
      description: book.description || `Descubre más sobre "${book.title}" de ${book.author}`, // ✅ Fallback
    };
    
    if (isClient && window.openBookModal) {
      window.openBookModal(modalBook);
    }
  };

  // Función para ir a una página específica
  const goToPage = (page: number) => {
    if (page < 0 || page >= totalPages) return;
    
    setCurrentPage(page);
    
    if (carouselWrapperRef.current && bookCardRef.current) {
      const cardWidth = bookCardRef.current.offsetWidth;
      const cardGap = 24; // gap entre tarjetas
      const totalCardWidth = cardWidth + cardGap;
      const position = page * (currentVisibleCards * totalCardWidth);
      
      carouselWrapperRef.current.style.transform = `translateX(-${position}px)`;
    }
  };

  // Navegación
  const goToPrev = () => {
    if (currentPage > 0) {
      goToPage(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages - 1) {
      goToPage(currentPage + 1);
    }
  };

  // ✅ Reset al cambiar dispositivo (solo después de hidratación)
  useEffect(() => {
    if (isClient) {
      setCurrentPage(0);
      // Pequeño delay para asegurar que el DOM esté actualizado
      setTimeout(() => {
        goToPage(0);
      }, 100);
    }
  }, [currentDevice, isClient]);

  // ✅ Manejo de redimensionado (solo en cliente)
  useEffect(() => {
    if (!isClient) return;
    
    const handleResize = () => {
      // Debounce para evitar llamadas excesivas
      setTimeout(() => {
        setCurrentPage(0);
        goToPage(0);
      }, 150);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [isClient]);

  // ✅ Render del componente libro individual con modal
  const renderBookCard = (book: LocalBook, index: number, isSSR: boolean = false) => (
    <div
      key={book.id}
      ref={index === 0 ? bookCardRef : null}
      className={styles.bookCard}
    >
      {/* ✅ Wrapper clickeable para el modal */}
      <div 
        className={styles.bookClickable}
        onClick={(e) => handleBookClick(e, book)}
        style={{ cursor: 'pointer' }}
      >
        <div className={styles.bookImageContainer}>
          <img
            src={book.cover || "/placeholder.svg"}
            alt={`Portada de ${book.title}`}
            className={styles.bookImage}
            width="200"
            height="256"
            loading={isSSR ? "eager" : "lazy"}
          />
          <div className={styles.bookOverlay}>
            {/* ✅ Indicador visual de que es clickeable */}
            <div className={styles.clickIndicator}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={styles.clickIcon}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              <span>Ver más</span>
            </div>
          </div>
        </div>
        <div className={styles.bookInfo}>
          <h3 className={styles.bookTitle}>{book.title}</h3>
          <p className={styles.bookAuthor}>{book.author}</p>
        </div>
      </div>

      {/* ✅ Link original como fallback (opcional) */}
      <a 
        href={book.url} 
        className={styles.bookLinkFallback}
        aria-label={`Ver página completa de ${book.title}`}
        style={{ display: 'none' }} // Oculto por defecto, solo para accesibilidad/SEO
      >
        <span className="sr-only">Ir a la página de Libros</span>
      </a>
    </div>
  );

  // ✅ Durante SSR, mostrar versión simplificada pero consistente
  if (!isClient) {
    return (
      <div className={`${styles.carouselOuterContainer} ${styles[`max-w-${maxWidth}`] || ''}`}>
        <div className={styles.carouselContainer}>
          <div className={styles.carouselWrapper}>
            {books.slice(0, visibleCards).map((book, index) => 
              renderBookCard(book, index, true)
            )}
          </div>
        </div>
        
        {/* Sección "Descubre más" también durante SSR */}
        <div className={styles.discoverMore}>
          <h2 className={styles.discoverTitle}>Descubre más...</h2>
          <div className={styles.discoverIcon}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className={styles.arrowIcon} 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M19 14l-7 7m0 0l-7-7m7 7V3" 
              />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  // ✅ Render completo después de hidratación
  return (
    <div className={`${styles.carouselOuterContainer} ${styles[`max-w-${maxWidth}`] || ''}`}>
      {/* Botón anterior */}
      <button
        className={`${styles.carouselButton} ${styles.prev} ${
          currentPage <= 0 ? styles.disabled : ''
        }`}
        onClick={goToPrev}
        disabled={currentPage <= 0}
        aria-label="Libros anteriores"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className={styles.buttonIcon} 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            d="M15 19l-7-7 7-7" 
          />
        </svg>
      </button>

      {/* Contenedor del carrusel */}
      <div className={styles.carouselContainer}>
        <div 
          ref={carouselWrapperRef}
          className={styles.carouselWrapper}
        >
          {books.map((book, index) => renderBookCard(book, index))}
        </div>
      </div>

      {/* Botón siguiente */}
      <button
        className={`${styles.carouselButton} ${styles.next} ${
          currentPage >= totalPages - 1 ? styles.disabled : ''
        }`}
        onClick={goToNext}
        disabled={currentPage >= totalPages - 1}
        aria-label="Siguientes libros"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className={styles.buttonIcon} 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            d="M9 5l7 7-7 7" 
          />
        </svg>
      </button>

      {/* Sección "Descubre más" */}
      <div className={styles.discoverMore}>
        <h2 className={styles.discoverTitle}>Descubre más...</h2>
        <div className={styles.discoverIcon}>
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className={styles.arrowIcon} 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              d="M19 14l-7 7m0 0l-7-7m7 7V3" 
            />
          </svg>
        </div>
      </div>

      {/* Indicadores de página */}
      {totalPages > 1 && (
        <div className={styles.carouselIndicators}>
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              className={`${styles.indicator} ${
                index === currentPage ? styles.indicatorActive : ''
              }`}
              onClick={() => goToPage(index)}
              aria-label={`Página ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default BookCarousel;