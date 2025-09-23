// src/components/books/bookModal/BookModal.tsx
import React, { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo } from '../../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../../stores/responsividad/inicializarResponsividad';
import type { Book } from '../../../../data/bookData';

import stylesMovil from '../../../../styles/Landing/ModalLibros/movil.module.css';
import stylesTablet from '../../../../styles/Landing/ModalLibros/tablet.module.css';
import stylesEscritorio from '../../../../styles/Landing/ModalLibros/escritorio.module.css';

interface BookModalProps {
  isOpen: boolean;
  book: Book | null;
  onClose: () => void;
}

export default function BookModal({ 
  isOpen, 
  book,
  onClose 
}: BookModalProps) {
  const [isClient, setIsClient] = useState(false);
  const dispositivo = useStore(tipoDispositivo);

  const styles = 
    dispositivo === TIPOS_DISPOSITIVO.MOVIL ? stylesMovil :
    dispositivo === TIPOS_DISPOSITIVO.TABLET ? stylesTablet :
    stylesEscritorio;

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient) {
      const cleanup = inicializarResponsividad();
      return () => cleanup?.();
    }
  }, [isClient]);

  // Bloquear scroll del body cuando el modal esté abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Cerrar con ESC
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscKey);
    return () => document.removeEventListener('keydown', handleEscKey);
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleAddToCart = () => {
    if (!book) return;
    
    // Aquí puedes integrar con tu sistema de carrito
    console.log('Añadiendo al carrito:', book.title);
    // Ejemplo: cartService.addItem(book);
    
    // Mostrar feedback visual
    alert(`"${book.title}" ha sido añadido al carrito`);
  };

  const handleBuyNow = () => {
    if (!book) return;
    
    // Redirigir a checkout o proceso de compra
    console.log('Comprar ahora:', book.title);
    // window.location.href = `/checkout?book=${book.id}`;
  };

  if (!isOpen || !book) return null;

  return (
    <div className={styles.overlay} onClick={handleBackdropClick}>
      <div className={styles.modal}>
        <button 
          onClick={onClose}
          className={styles.closeButton}
          aria-label="Cerrar modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className={styles.closeIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className={styles.content}>
          {/* Sección de imagen */}
          <div className={styles.imageSection}>
            <div className={styles.imageContainer}>
              <img
                src={book.cover || "/placeholder.svg?height=400&width=300"}
                alt={book.title}
                className={styles.bookImage}
              />
              {book.highlighted && (
                <div className={styles.highlightedBadge}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={styles.starIcon} viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  Destacado
                </div>
              )}
            </div>
          </div>

          {/* Sección de información */}
          <div className={styles.infoSection}>
            <div className={styles.header}>
              <h2 className={styles.title}>{book.title}</h2>
              {book.author && (
                <p className={styles.author}>por <span>{book.author}</span></p>
              )}
              {book.genre && (
                <div className={styles.genreTag}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={styles.genreIcon} viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a3 3 0 013-3h5c.256 0 .512.098.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                  </svg>
                  {book.genre}
                </div>
              )}
            </div>

            <div className={styles.description}>
              <p>{book.description}</p>
            </div>

            {/* Keywords/Tags */}
            {book.keywords && book.keywords.length > 0 && (
              <div className={styles.keywords}>
                <h4 className={styles.keywordsTitle}>Palabras clave:</h4>
                <div className={styles.keywordsList}>
                  {book.keywords.map((keyword, index) => (
                    <span key={index} className={styles.keyword}>
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Precio (si está disponible) */}
            {book.price && (
              <div className={styles.priceSection}>
                <span className={styles.price}>
                  Bs{book.price}
                  {book.originalPrice && (
                    <span className={styles.originalPrice}>Bs{book.originalPrice}</span>
                  )}
                </span>
                {book.discount && (
                  <span className={styles.discount}>-{book.discount}%</span>
                )}
              </div>
            )}

            {/* Botones de acción */}
            <div className={styles.actions}>
              <button
                onClick={handleAddToCart}
                className={styles.addToCartButton}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className={styles.cartIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Añadir al carrito
              </button>
              
              <button
                onClick={handleBuyNow}
                className={styles.buyNowButton}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className={styles.buyIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Comprar ahora
              </button>

              {/* Botón para ver en la página del libro */}
              {book.url && (
                <a
                  href={book.url}
                  className={styles.viewPageButton}
                  onClick={onClose}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className={styles.linkIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Ver página completa
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}