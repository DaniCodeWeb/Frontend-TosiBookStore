// src/components/admin/dashboard/Sidebar.tsx

import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { sidebarVisible, hideSidebar } from '../../../stores/admin/sidebarStore';

// Data imports
import { 
  sidebarMenuItems, 
  sidebarLabels,
  type MenuItem
} from '../../../data/admin/sidebarData';

// Styles imports
import stylesMovil from '../../../styles/admin/dashboard/Sidebar/movil.module.css';
import stylesTablet from '../../../styles/admin/dashboard/Sidebar/tablet.module.css';
import stylesEscritorio from '../../../styles/admin/dashboard/Sidebar/desktop.module.css';

// Types
interface Props {
  isVisible?: boolean;
  onClose?: () => void;
  currentPath?: string;
  mainPage?: string;
  page?: string;
}

export default function Sidebar({ 
  isVisible: propIsVisible = false, 
  onClose,
  currentPath = '/administracion/',
  mainPage = 'dashboard',
  page = 'index'
}: Props) {
  const [isClient, setIsClient] = useState(false);
  const [openMenus, setOpenMenus] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const dispositivo = useStore(tipoDispositivo);
  const storeIsVisible = useStore(sidebarVisible);

  // Determine visibility based on device type
  const isVisible = dispositivo === TIPOS_DISPOSITIVO.ESCRITORIO 
    ? propIsVisible // En escritorio usar la prop
    : storeIsVisible; // En móvil/tablet usar el store

  // Determine styles based on device
  const styles = 
    dispositivo === TIPOS_DISPOSITIVO.MOVIL ? stylesMovil :
    dispositivo === TIPOS_DISPOSITIVO.TABLET ? stylesTablet :
    stylesEscritorio;

  // Initialize client state
  useEffect(() => {
    setIsClient(true);
    setIsLoading(false);
  }, []);

  // Handle menu item click
  const handleMenuClick = (menuId: string, hasSubmenu: boolean, href?: string) => {
    if (hasSubmenu) {
      setOpenMenus(prev => 
        prev.includes(menuId) 
          ? prev.filter(id => id !== menuId)
          : [...prev, menuId]
      );
    } else if (href) {
      // Navigate to href
      window.location.href = href;
      
      // Close sidebar on mobile and tablet
      if ((dispositivo === TIPOS_DISPOSITIVO.MOVIL || dispositivo === TIPOS_DISPOSITIVO.TABLET)) {
        hideSidebar();
      }
      
      // También llamar onClose si existe (compatibilidad)
      if (onClose) {
        onClose();
      }
    }
  };

  // Check if menu item is active
  const isMenuActive = (item: MenuItem): boolean => {
    if (item.href === currentPath) return true;
    if (item.children) {
      return item.children.some(child => child.href === currentPath);
    }
    return false;
  };

  // Check if menu has active child
  const hasActiveChild = (item: MenuItem): boolean => {
    if (!item.children) return false;
    return item.children.some(child => child.href === currentPath);
  };

  // Handle overlay click (mobile/tablet)
  const handleOverlayClick = () => {
    if (dispositivo === TIPOS_DISPOSITIVO.MOVIL || dispositivo === TIPOS_DISPOSITIVO.TABLET) {
      hideSidebar();
    }
    
    if (onClose) {
      onClose();
    }
  };

  // Handle escape key
  useEffect(() => {
    if (!isClient) return;

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isVisible) {
        if (dispositivo === TIPOS_DISPOSITIVO.MOVIL || dispositivo === TIPOS_DISPOSITIVO.TABLET) {
          hideSidebar();
        }
        
        if (onClose) {
          onClose();
        }
      }
    };

    document.addEventListener('keydown', handleEscapeKey);
    return () => document.removeEventListener('keydown', handleEscapeKey);
  }, [isClient, isVisible, dispositivo, onClose]);

  // Prevent body scroll when sidebar is open (mobile/tablet)
  useEffect(() => {
    if (!isClient) return;

    if (dispositivo === TIPOS_DISPOSITIVO.MOVIL || dispositivo === TIPOS_DISPOSITIVO.TABLET) {
      if (isVisible) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isClient, isVisible, dispositivo]);

  // Handle click outside to close sidebar (mobile/tablet)
  useEffect(() => {
    if (!isClient) return;
    
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      const sidebar = document.querySelector('[data-sidebar="true"]');
      const topbar = document.querySelector('[data-topbar="true"]');
      
      if ((dispositivo === TIPOS_DISPOSITIVO.MOVIL || dispositivo === TIPOS_DISPOSITIVO.TABLET) && 
          isVisible &&
          sidebar && 
          !sidebar.contains(target) &&
          topbar && 
          !topbar.contains(target)) {
        hideSidebar();
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isClient, isVisible, dispositivo]);

  // Render menu item
  const renderMenuItem = (item: MenuItem) => {
    const isActive = isMenuActive(item);
    const hasActiveChildItem = hasActiveChild(item);
    const isOpen = openMenus.includes(item.id);

    return (
      <li 
        key={item.id} 
        className={`${styles.navItem} ${isOpen ? styles.menuOpen : ''} ${hasActiveChildItem ? styles.hasActiveChild : ''}`}
      >
        <button
          className={`${styles.navLink} ${isActive ? styles.active : ''}`}
          onClick={() => handleMenuClick(item.id, item.hasSubmenu || false, item.href)}
          aria-expanded={item.hasSubmenu ? isOpen : undefined}
          aria-label={item.label}
        >
          <i className={`${item.icon} ${styles.navIcon}`}></i>
          <span className={styles.navText}>{item.label}</span>
          {item.hasSubmenu && (
            <i className={`bi bi-chevron-right ${styles.navArrow}`}></i>
          )}
        </button>

        {/* Submenu */}
        {item.children && (
          <ul className={styles.navTreeview}>
            {item.children.map(child => (
              <li key={child.id} className={styles.navItem}>
                <a
                  href={child.href}
                  className={`${styles.navLink} ${child.href === currentPath ? styles.active : ''}`}
                  onClick={() => {
                    if (dispositivo === TIPOS_DISPOSITIVO.MOVIL || dispositivo === TIPOS_DISPOSITIVO.TABLET) {
                      hideSidebar();
                    }
                    if (onClose) {
                      onClose();
                    }
                  }}
                >
                  <i className={`${child.icon} ${styles.navIcon}`}></i>
                  <span className={styles.navText}>{child.label}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </li>
    );
  };

  // Render label item
  const renderLabelItem = (item: MenuItem) => (
    <li key={item.id} className={`${styles.navItem} ${styles.labelItem}`}>
      <a 
        href={item.href} 
        className={styles.navLink}
        onClick={() => {
          if (dispositivo === TIPOS_DISPOSITIVO.MOVIL || dispositivo === TIPOS_DISPOSITIVO.TABLET) {
            hideSidebar();
          }
        }}
      >
        <i className={`${item.icon} ${styles.navIcon}`}></i>
        <span className={styles.navText}>{item.label}</span>
      </a>
    </li>
  );

  if (!isClient) {
    return <div>Loading...</div>;
  }

  return (
    <>
      {/* Sidebar */}
      <aside 
        className={`${styles.appSidebar} ${isVisible ? styles.show : ''}`}
        data-sidebar="true"
      >
        {/* Brand */}
        <div className={styles.sidebarBrand}>
          <a href="/Admin/" className={styles.brandLink}>
            <img
              src="/src/assets/img/Tosilogo1.png"
              alt="logo TosiBookStore"
              className={styles.brandImage}
            />
            <span className={styles.brandText}>TosiBookStore</span>
          </a>
        </div>

        {/* Sidebar Content */}
        <div className={styles.sidebarWrapper}>
          {isLoading ? (
            <div className={styles.sidebarLoading}>
              <div className={styles.loadingSpinner}></div>
            </div>
          ) : (
            <nav className={styles.sidebarNav}>
              <ul className={styles.sidebarMenu}>
                {/* Main Menu Items */}
                {sidebarMenuItems.map(renderMenuItem)}

                {/* Labels Section */}
                <li className={styles.navHeader}>Etiquetas</li>
                {sidebarLabels.map(renderLabelItem)}
              </ul>
            </nav>
          )}
        </div>
      </aside>

      {/* Overlay for mobile/tablet */}
      {(dispositivo === TIPOS_DISPOSITIVO.MOVIL || dispositivo === TIPOS_DISPOSITIVO.TABLET) && (
        <div 
          className={`${styles.sidebarOverlay} ${isVisible ? styles.show : ''}`}
          onClick={handleOverlayClick}
          aria-hidden="true"
        ></div>
      )}
    </>
  );
}