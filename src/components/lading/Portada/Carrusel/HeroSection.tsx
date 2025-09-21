import { useEffect, useState, useRef } from 'react';
import { useResponsiveDevice } from '../../../../hooks/useResponsiveDevice';

import stylesMovil from '../../../../styles/Landing/HeroSection/movil.module.css';
import stylesTablet from '../../../../styles/Landing/HeroSection/tablet.module.css';
import stylesEscritorio from '../../../../styles/Landing/HeroSection/desktop.module.css';

interface HeroSectionProps {
  children?: React.ReactNode;
}

interface IconProps {
  className?: string;
}

export default function HeroSectionResponsive({ children }: HeroSectionProps) {
  const [isHydrated, setIsHydrated] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  
  const {
    currentDevice,
    isClient,
    isMobileOrTablet,
    isDesktop,
    getStyles,
    debugInfo
  } = useResponsiveDevice();

  // Seleccionar estilos de forma más eficiente
  const styles = getStyles(stylesMovil, stylesTablet, stylesEscritorio);

  // Manejar la hidratación de forma más eficiente
  useEffect(() => {
    // Marcar como hidratado inmediatamente
    setIsHydrated(true);
    
    // Marcar el DOM para CSS
    if (heroRef.current) {
      heroRef.current.setAttribute('data-hydrated', 'true');
      heroRef.current.classList.add('hydrated');
    }

    // Debug info solo en desarrollo
    if (process.env.NODE_ENV === 'development') {
      console.group('🏠 HeroSection Hydrated');
      console.log('Device:', currentDevice);
      console.log('IsClient:', isClient);
      console.groupEnd();
    }
  }, []);

  // Componentes de iconos optimizados
  const StarIcon = ({ className }: IconProps) => (
    <svg 
      className={className} 
      viewBox="0 0 30 30" 
      fill="#FFD700"
      aria-hidden="true"
    >
      <path d="M15 0L18.5 11.5H30L20.5 18.5L24 30L15 23L6 30L9.5 18.5L0 11.5H11.5L15 0Z"/>
    </svg>
  );

  const SmallStarIcon = ({ className }: IconProps) => (
    <svg 
      className={className} 
      viewBox="0 0 20 20" 
      fill="#FFD700"
      aria-hidden="true"
    >
      <path d="M10 0L12.3 7.7H20L13.8 12.3L16.1 20L10 15.4L3.9 20L6.2 12.3L0 7.7H7.7L10 0Z"/>
    </svg>
  );

  const DecorationCurve = ({ className }: IconProps) => (
    <svg 
      className={className} 
      viewBox="0 0 150 100" 
      fill="none"
      aria-hidden="true"
    >
      <path 
        d="M140 10C140 10 100 20 80 40C60 60 50 90 50 90" 
        stroke="#FFD700" 
        strokeWidth="2"
      />
      <circle cx="140" cy="10" r="8" fill="#FFD700"/>
    </svg>
  );

  // Valores computados una sola vez
  const showDesktopCard = isClient ? isDesktop : true;
  const showMobileLayout = isClient ? isMobileOrTablet : false;
  const showDecorations = isClient ? isDesktop : true;

  return (
    <section 
      ref={heroRef}
      className={`${styles.heroSection} ${isHydrated ? styles.heroLoaded : ''}`}
      data-device={currentDevice}
      data-hydrated={isHydrated}
      data-hero-section
    >
      <div className={styles.heroContainer}>
        
        {/* Card promocional (desktop only) */}
        {showDesktopCard && (
          <div className={styles.cardSection}>
            <div className={styles.cardContainer}>
              <div className={styles.cardContent}>
                <h2 className={styles.cardTitle}>
                  En <span className={styles.cardTitleHighlight}>TOSIBOOKSTORE</span>
                </h2>
                <p className={styles.cardSubtitle}>
                  Siempre tenemos tesoros frescos para los amantes de la lectura.
                </p>
                
                <div className={styles.cardImageContainer}>
                  <img 
                    src="/src/assets/img/landing/pizarnikB.jpg" 
                    alt="Libros clásicos" 
                    className={styles.cardImage}
                    loading="eager"
                    decoding="async"
                  />
                </div>
                
                <p className={styles.cardCtaText}>
                  ¡Reserva el tuyo antes de que se agoten!
                </p>
                
                <a href="#novedades" className={styles.cardButton}>
                  Novedades
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Sección del carrusel */}
        <div className={`${styles.carouselSection} ${showMobileLayout ? styles.carouselSectionFullWidth : ''}`}>
          {/* Fondo optimizado */}
          <div className={styles.backgroundImage} aria-hidden="true"></div>
          <div className={styles.backgroundOverlay} aria-hidden="true"></div>

          {/* Decoraciones (solo desktop) */}
          {showDecorations && (
            <div className={styles.topStarDecoration} aria-hidden="true">
              <StarIcon className={styles.topStar} />
            </div>
          )}

          {/* Contenido principal */}
          <div className={styles.carouselContent}>
            <div className={styles.titleSection}>
              <h1 className={styles.mainTitle}>
                Encuentra lo mejor en nuestra página con las{' '}
                <br className={styles.titleBreak} />
                <span className={styles.highlightText}>mejores novedades</span>
              </h1>
            </div>

            <div className={`${styles.carouselContainer} ${showMobileLayout ? styles.carouselContainerMobile : ''}`}>
              {children ? (
                <div className={showMobileLayout ? 'carousel-mobile-arrows' : 'carousel-desktop-arrows'}>
                  {children}
                </div>
              ) : (
                <div className={styles.carouselPlaceholder}>
                  <p className={styles.carouselText}>Cargando carrusel...</p>
                </div>
              )}
            </div>
          </div>

          {/* Decoraciones adicionales (solo desktop) */}
          {showDecorations && (
            <>
              <div className={styles.bottomLeftDecoration} aria-hidden="true">
                <SmallStarIcon className={styles.bottomLeftStar} />
              </div>
              <div className={styles.bottomRightDecoration} aria-hidden="true">
                <DecorationCurve className={styles.decorationCurve} />
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}