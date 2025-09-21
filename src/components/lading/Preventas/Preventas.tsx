// Preventas.tsx
"use client"
import React, { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';
// Usar tipos globales compartidos
import type { Reservation } from '../../../types/global';

// CSS Modules
import stylesMovil from '../../../styles/Landing/Preventas/movil.module.css';
import stylesTablet from '../../../styles/Landing/Preventas/tablet.module.css';
import stylesEscritorio from '../../../styles/Landing/Preventas/desktop.module.css';

interface Book {
  id: number;
  title: string;
  author: string;
  cover: string;
  releaseDate: string;
  price: string;
  discount: string;
}

interface FeaturedBook extends Book {
  description: string;
  discountPercentage: string;
}

interface PreventasProps {
  preorderBooks: Book[];
  featuredBook: FeaturedBook;
  className?: string;
}

const Preventas: React.FC<PreventasProps> = ({ 
  preorderBooks, 
  featuredBook, 
  className = '' 
}) => {
  const dispositivo = useStore(tipoDispositivo);
  const [mounted, setMounted] = useState(false);

  // Evitar hidratación mismatch usando solo estilos de escritorio hasta que monte
  const styles = !mounted ? stylesEscritorio : (
    dispositivo === TIPOS_DISPOSITIVO.MOVIL ? stylesMovil :
    dispositivo === TIPOS_DISPOSITIVO.TABLET ? stylesTablet :
    stylesEscritorio
  );

  useEffect(() => {
    // Inicializar responsividad primero
    const cleanup = inicializarResponsividad();
    
    // Marcar como montado después de que se inicialice la responsividad
    setMounted(true);
    
    return () => cleanup?.();
  }, []);

  // Función para generar un código de reserva único
  const generateReservationCode = () => {
    const timestamp = Date.now().toString(36);
    const randomString = Math.random().toString(36).substring(2, 8);
    return `PRV-${timestamp}-${randomString}`.toUpperCase();
  };

  // Función para convertir datos del libro a formato de reserva
  const convertBookToReservation = (book: Book | FeaturedBook): Reservation => {
    const reservationCode = generateReservationCode();
    const currentDate = new Date();
    const releaseDate = new Date(book.releaseDate);
    
    return {
      id: reservationCode,
      title: `Preventa: ${book.title}`,
      description: `Reserva de preventa para "${book.title}" por ${book.author}. El libro será enviado el día de su lanzamiento oficial.`,
      date: book.releaseDate,
      time: "09:00", // Hora de lanzamiento por defecto
      location: "Envío a domicilio", // Para preventas es envío
      status: 'pending' as const,
      reservationCode: reservationCode,
      customerName: '', // Se puede llenar después
      customerEmail: '', // Se puede llenar después
      price: parseFloat(book.discount.replace('Bs', '').replace('.', '')),
      type: 'Preventa de Libro',
      duration: 'Hasta el lanzamiento',
      notes: `Libro: ${book.title}\nAutor: ${book.author}\nPrecio original: ${book.price}\nPrecio con descuento: ${book.discount}\n\nEste es una reserva de preventa. Recibirás tu libro el día de su lanzamiento oficial (${book.releaseDate}). Puedes cancelar tu reserva sin coste hasta 7 días antes del lanzamiento.`,
      qrCode: undefined // Se puede generar después si es necesario
    };
  };

  const handleReservarClick = (book: Book | FeaturedBook) => {
    console.log('🔄 Intentando abrir modal de reservas para:', book.title);
    
    // Verificar si la función global está disponible
    if (typeof window !== 'undefined' && window.openReservationModal) {
      const reservationData = convertBookToReservation(book);
      console.log('✅ Abriendo modal de reservas con datos:', reservationData);
      window.openReservationModal(reservationData);
    } else {
      console.error('❌ La función openReservationModal no está disponible');
      
      // Fallback: mostrar alerta mientras se implementa el modal
      alert(`Reservando: ${book.title}\nPrecio: ${book.discount}\n\nEsta funcionalidad está siendo implementada.`);
    }

    // También mantener el evento personalizado como fallback
    const libroData = {
      titulo: book.title,
      autor: book.author,
      precio: book.discount,
      imagen: book.cover
    };

    const abrirReservaEvent = new CustomEvent('abrir-reserva-modal', {
      detail: libroData
    });
    document.dispatchEvent(abrirReservaEvent);
  };

  const renderBookCard = (book: Book) => (
    <div key={book.id} className={styles.bookCard}>
      <div className={styles.preventaBadge}>
        PREVENTA
      </div>

      <div className={styles.imageContainer}>
        <img
          src={book.cover || "/placeholder.svg?height=400&width=300"}
          alt={book.title}
          className={styles.bookImage}
        />
        <div className={styles.hoverOverlay}>
          <button 
            className={styles.reservarButton}
            onClick={() => handleReservarClick(book)}
          >
            Reservar ahora
          </button>
        </div>
      </div>

      <div className={styles.bookContent}>
        <h3 className={styles.bookTitle}>{book.title}</h3>
        <p className={styles.bookAuthor}>{book.author}</p>

        <div className={styles.releaseDate}>
          <svg className={styles.calendarIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2z" />
          </svg>
          <span>Lanzamiento: {book.releaseDate}</span>
        </div>

        <div className={styles.priceContainer}>
          <div className={styles.prices}>
            <span className={styles.originalPrice}>{book.price}</span>
            <span className={styles.discountPrice}>{book.discount}</span>
          </div>
          <span className={styles.savingsBadge}>
            Ahorra 15%
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <section className={`${styles.preventasSection} ${className}`}>
      <div className={styles.container}>
        {/* Hero Section */}
        <div className={styles.heroSection}>
          <div className={styles.heroOverlay}></div>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>PREVENTAS</h1>
            <p className={styles.heroSubtitle}>
              Reserva ahora los próximos lanzamientos y sé el primero en leerlos. Envío prioritario el día de publicación.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className={styles.mainContent}>
          <div className={styles.contentGrid}>
            {/* Sidebar */}
            <div className={styles.sidebar}>
              <div className={styles.promoCard}>
                <h2 className={styles.promoTitle}>¡Reserva con anticipación!</h2>
                <p className={styles.promoText}>
                  Asegura tu copia de los libros más esperados antes de su lanzamiento. Preventas con descuentos exclusivos y envío prioritario.
                </p>
                <p className={styles.promoText}>
                  Sé el primero en disfrutar de las novedades literarias más esperadas del año.
                </p>
                <a href="/preventas/ListaPreventas" className={styles.promoButton}>
                  Todas las Preventas
                </a>
              </div>

              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>
                  <svg className={styles.infoIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  ¿Cómo funcionan las preventas?
                </h3>
                <ul className={styles.infoList}>
                  <li className={styles.infoItem}>
                    <svg className={styles.checkIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Reserva ahora y paga al precio de preventa (con descuento)</span>
                  </li>
                  <li className={styles.infoItem}>
                    <svg className={styles.checkIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Recibirás o se enviara tu libro el mismo día de su lanzamiento</span>
                  </li>
                  <li className={styles.infoItem}>
                    <svg className={styles.checkIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Envío prioritario para clientes de preventa</span>
                  </li>
                  <li className={styles.infoItem}>
                    <svg className={styles.checkIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Cancela tu reserva sin coste hasta 7 días antes del lanzamiento</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Books Grid */}
            <div className={styles.booksSection}>
              <div className={styles.booksGrid}>
                {preorderBooks.map(renderBookCard)}
              </div>

              {/* Featured Book */}
              <div className={styles.featuredBook}>
                <div className={styles.featuredContent}>
                  <div className={styles.featuredInfo}>
                    <span className={styles.featuredBadge}>
                      PREVENTA DESTACADA
                    </span>
                    <h3 className={styles.featuredTitle}>{featuredBook.title}</h3>
                    <p className={styles.featuredDescription}>
                      {featuredBook.description}
                    </p>
                    <div className={styles.featuredDate}>
                      <svg className={styles.calendarIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2z" />
                      </svg>
                      <span>Lanzamiento: {featuredBook.releaseDate}</span>
                    </div>
                    <div className={styles.featuredPricing}>
                      <div className={styles.featuredPrices}>
                        <span className={styles.originalPrice}>{featuredBook.price}</span>
                        <span className={styles.featuredDiscountPrice}>{featuredBook.discount}</span>
                      </div>
                      <button 
                        className={styles.featuredButton}
                        onClick={() => handleReservarClick(featuredBook)}
                      >
                        Reservar con {featuredBook.discountPercentage} descuento
                      </button>
                    </div>
                  </div>
                  <div className={styles.featuredImageContainer}>
                    <img
                      src={featuredBook.cover}
                      alt={featuredBook.title}
                      className={styles.featuredImage}
                    />
                  </div>
                </div>
              </div>

              {/* More Books Button */}
              <div className={styles.moreBooks}>
                <a
                  href="/preventas/ListaPreventas"
                  className={styles.moreBooksButton}
                >
                  Ver todas las preventas
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Preventas;