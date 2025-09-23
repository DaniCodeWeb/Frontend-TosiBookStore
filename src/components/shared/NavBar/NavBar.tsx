import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo, anchoPantalla } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';
  
import stylesMovil from '../../../styles/Landing/NavBar/movil.module.css';
import stylesTablet from '../../../styles/Landing/NavBar/tablet.module.css';
import stylesEscritorio from '../../../styles/Landing/NavBar/escritorio.module.css';
  
interface NavLink {
  href?: string;
  label: string;
  iconPath: string;
  isSection: boolean;
  isBackButton?: boolean;
}

interface NavbarData {
  sectionLinks: NavLink[];
  pageLinks: NavLink[];
}

interface Props {
  navbarData: NavbarData;
  isHomePage: boolean;
}

declare global {
  interface Window {
    openAuthModal?: (action: string) => void;
  }
}

export default function NavBarResponsive({ navbarData, isHomePage }: Props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isClient, setIsClient] = useState(false); // ✅ Estado para saber si estamos en el cliente
  
  const dispositivo = useStore(tipoDispositivo);
  const ancho = useStore(anchoPantalla);

  // ✅ Inicializar el estado del cliente
  useEffect(() => {
    setIsClient(true);
  }, []);

  // ✅ Solo hacer debug cuando estemos en el cliente
  useEffect(() => {
    if (isClient) {
      console.group('📱 Debug NavBar');
      console.log('Dispositivo detectado:', dispositivo);
      console.log('Ancho desde store:', ancho);
      console.log('Ancho real ventana:', typeof window !== 'undefined' ? window.innerWidth : 'N/A');
      console.log('TIPOS_DISPOSITIVO:', TIPOS_DISPOSITIVO);
      console.groupEnd();
    }
  }, [dispositivo, ancho, isClient]);

  // ✅ Usar un valor por defecto consistente para el servidor
  const styles = 
    dispositivo === TIPOS_DISPOSITIVO.MOVIL ? stylesMovil :
    dispositivo === TIPOS_DISPOSITIVO.TABLET ? stylesTablet :
    stylesEscritorio;

  // ✅ Solo inicializar responsividad en el cliente
  useEffect(() => {
    if (isClient) {
      const cleanup = inicializarResponsividad();
      return () => cleanup?.();
    }
  }, [isClient]);

  // ✅ Solo agregar el scroll listener en el cliente
  useEffect(() => {
    if (!isClient) return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsNavbarVisible(false);
      } else {
        setIsNavbarVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, isClient]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

// En tu componente, modifica la función handleLinkClick:
const handleLinkClick = (href: string, isBackButton = false) => {
  if (isBackButton) {
    // ✅ Usa el historial del navegador para volver atrás
    if (window.history.length > 1) {
      window.history.back();
    } else {
      // Fallback si no hay historial
      window.location.href = '/';
    }
    return;
  }

  if (href.startsWith('#')) {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
  setIsMenuOpen(false);
};

// Y en el renderNavLinks, modifica el onClick:
const renderNavLinks = (links: NavLink[], isMobile = false) => (
  <>
    {links.map((link) => (
      <a
        key={link.href || link.label} // Usa label como fallback si no hay href
        href={link.isBackButton ? '#' : link.href} // Evita href en botón "Volver"
        className={isMobile ? styles.mobileNavLink : styles.navLink}
        title={link.label}
        onClick={(e) => {
          e.preventDefault();
          handleLinkClick(link.href || '', link.isBackButton);
        }}
        {...(link.isSection && { 'data-section': link.href?.replace('#', '') })}
        >
          <svg 
            className={styles.icon} 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor" 
            aria-hidden="true"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              d={link.iconPath} 
            />
          </svg>
          <span className={styles.linkText}>{link.label}</span>
        </a>
      ))}
    </>
  );

  const renderUserSection = (isMobile = false) => (
    <div className={isMobile ? styles.mobileUserSection : styles.userSection}>
      <div className={styles.userIcon}>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className={styles.icon} 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor" 
          aria-hidden="true"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
          />
        </svg>
      </div>
      <button
        id={isMobile ? 'mobile-login-button' : 'login-button'}
        className={styles.loginButton}
        aria-label="Acceder a mi cuenta"
        onClick={() => {
          if (isClient && window.openAuthModal) {
            window.openAuthModal('login');
          }
        }}
      >
        {isMobile && (
          <svg 
            className={styles.icon} 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor" 
            aria-hidden="true"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
            />
          </svg>
        )}
        <span className={styles.loginText}>Mi cuenta</span>
      </button>
    </div>
  );

  // ✅ Mostrar un placeholder mientras se hidrata para evitar layout shift
  if (!isClient) {
    return (
      <nav className={stylesEscritorio.navbar} id="navbar">
        <div className={stylesEscritorio.container}>
          <div className={stylesEscritorio.navbarContent}>
            <div className={stylesEscritorio.logoSection}>
              <a 
                href="/" 
                className={stylesEscritorio.logo} 
                aria-label="TOSI - Inicio"
              >
                <img 
                  className={stylesEscritorio.logoImage} 
                  src="/src/assets/img/TosiBook2.png" 
                  alt="TOSI" 
                />
              </a>
            </div>
            <div className={stylesEscritorio.desktopNavigation}>
              {/* Placeholder navigation */}
            </div>
            <div className={stylesEscritorio.userSection}>
              <button className={stylesEscritorio.loginButton}>
                <span className={stylesEscritorio.loginText}>Mi cuenta</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav 
      className={`${styles.navbar} ${!isNavbarVisible ? styles.navbarHidden : ''}`}
      id="navbar"
    >
      <div className={styles.container}>
        <div className={styles.navbarContent}>
          
          {/* Logo y botón móvil */}
          <div className={styles.logoSection}>
            <a 
              href="/" 
              className={styles.logo} 
              aria-label="TOSI - Inicio"
            >
              <img 
                className={styles.logoImage} 
                src="/src/assets/img/TosiBook2.png" 
                alt="TOSI" 
              />
            </a>
            
            {/* Botón de menú móvil */}
            <button
              className={`${styles.mobileMenuButton} ${isMenuOpen ? styles.mobileMenuButtonOpen : ''}`}
              onClick={toggleMenu}
              aria-label="Abrir menú de navegación"
              aria-expanded={isMenuOpen}
            >
              <svg 
                className={styles.hamburgerIcon} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                aria-hidden="true"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d="M4 6h16M4 12h16M4 18h16" 
                />
              </svg>
            </button>
          </div>

          {/* Navegación desktop/tablet */}
          <div className={styles.desktopNavigation}>
            {isHomePage ? 
              renderNavLinks(navbarData.sectionLinks) : 
              renderNavLinks(navbarData.pageLinks)
            }
          </div>

          {/* Sección de usuario desktop/tablet */}
          {renderUserSection()}
        </div>
      </div>

      {/* Menú móvil */}
      <div 
        className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ''}`}
        role="navigation" 
        aria-label="Menú de navegación móvil"
      >
        <div className={styles.mobileMenuContent}>
          
          {/* Enlaces de navegación móvil */}
          <div className={styles.mobileNavSection}>
            {isHomePage ? 
              renderNavLinks(navbarData.sectionLinks, true) : 
              renderNavLinks(navbarData.pageLinks, true)
            }
          </div>

          {/* Sección de usuario móvil */}
          <div className={styles.mobileUserSectionWrapper}>
            {renderUserSection(true)}
          </div>
        </div>
      </div>
    </nav>
  );
}