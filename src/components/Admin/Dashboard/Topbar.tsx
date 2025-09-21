// src/components/admin/dashboard/Topbar.tsx

import { useEffect, useState, useRef } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';

// Data imports
import { 
  notifications, 
  userData, 
  getTotalNotifications,
  type Notification,
  type NotificationGroup,
  type UserData
} from '../../../data/admin/topbarData';

// Sidebar menu data import
import { 
  sidebarMenuItems, 
  sidebarLabels,
  type MenuItem
} from '../../../data/admin/sidebarData';

// Styles imports
import stylesMovil from '../../../styles/admin/dashboard/Topbar/movil.module.css';
import stylesTablet from '../../../styles/admin/dashboard/Topbar/tablet.module.css';
import stylesEscritorio from '../../../styles/admin/dashboard/Topbar/desktop.module.css';

// Types
interface Props {
  currentNotifications?: NotificationGroup;
  currentUser?: UserData;
  currentPath?: string;
}

interface ToastNotification {
  id: string;
  type: string;
  message: string;
  timestamp: number;
}

export default function Topbar({ 
  currentNotifications = notifications,
  currentUser = userData,
  currentPath = '/administracion/'
}: Props) {
  const [isClient, setIsClient] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNavMenu, setShowNavMenu] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [openSubmenus, setOpenSubmenus] = useState<string[]>([]);
  
  const notificationsRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const navMenuRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  
  const dispositivo = useStore(tipoDispositivo);

  // Determine styles based on device
  const styles = 
    dispositivo === TIPOS_DISPOSITIVO.MOVIL ? stylesMovil :
    dispositivo === TIPOS_DISPOSITIVO.TABLET ? stylesTablet :
    stylesEscritorio;

  // Initialize client state
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Handle click outside to close dropdowns
  useEffect(() => {
    if (!isClient) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      
      if (notificationsRef.current && !notificationsRef.current.contains(target)) {
        setShowNotifications(false);
      }
      
      if (userMenuRef.current && !userMenuRef.current.contains(target)) {
        setShowUserMenu(false);
      }

      if (navMenuRef.current && !navMenuRef.current.contains(target)) {
        setShowNavMenu(false);
        setOpenSubmenus([]);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isClient]);

  // Handle fullscreen changes
  useEffect(() => {
    if (!isClient) return;

    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [isClient]);

  // Simulate real-time notifications
  useEffect(() => {
    if (!isClient) return;

    const notificationTypes = ['venta', 'compra', 'usuario'];
    const notificationMessages = {
      venta: 'Nueva venta registrada',
      compra: 'Nueva compra procesada',
      usuario: 'Nuevo usuario registrado'
    };

    const simulateNotification = () => {
      const randomType = notificationTypes[Math.floor(Math.random() * notificationTypes.length)];
      const message = notificationMessages[randomType as keyof typeof notificationMessages];
      
      showToast(randomType, message);
    };

    const interval = setInterval(simulateNotification, 30000);
    return () => clearInterval(interval);
  }, [isClient]);

  // Auto-remove toasts
  useEffect(() => {
    if (toasts.length === 0) return;
    
    const timer = setTimeout(() => {
      setToasts(prev => prev.slice(1));
    }, 5000);

    return () => clearTimeout(timer);
  }, [toasts]);

  // Toggle fullscreen
  const handleFullscreenToggle = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        }
      }
    } catch (error) {
      console.error('Error toggling fullscreen:', error);
    }
  };

  // Show toast notification
  const showToast = (type: string, message: string) => {
    const newToast: ToastNotification = {
      id: `toast-${Date.now()}`,
      type,
      message,
      timestamp: Date.now()
    };

    setToasts(prev => [...prev, newToast]);
  };

  // Remove toast
  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  // Toggle notifications dropdown
  const toggleNotifications = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowNotifications(!showNotifications);
    setShowUserMenu(false);
    setShowNavMenu(false);
  };

  // Toggle user menu
  const toggleUserMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowUserMenu(!showUserMenu);
    setShowNotifications(false);
    setShowNavMenu(false);
  };

  // Toggle navigation menu
  const toggleNavMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowNavMenu(!showNavMenu);
    setShowNotifications(false);
    setShowUserMenu(false);
    if (!showNavMenu) {
      setOpenSubmenus([]);
    }
  };

  // Handle navigation menu item click
  const handleNavMenuClick = (menuId: string, hasSubmenu: boolean, href?: string) => {
    if (hasSubmenu) {
      setOpenSubmenus(prev => 
        prev.includes(menuId) 
          ? prev.filter(id => id !== menuId)
          : [...prev, menuId]
      );
    } else if (href) {
      // Navigate to href
      window.location.href = href;
      // Close menu
      setShowNavMenu(false);
      setOpenSubmenus([]);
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

  // Render notification item
  const renderNotification = (notification: Notification) => (
    <a key={notification.id} href="#" className={styles.notificationItem}>
      <i className={`${notification.icon} ${styles.notificationIcon} ${styles[notification.type]}`}></i>
      <div className={styles.notificationContent}>
        <div className={styles.notificationMessage}>{notification.message}</div>
        <div className={styles.notificationTime}>{notification.time}</div>
      </div>
    </a>
  );

  // Render navigation menu item
  const renderNavMenuItem = (item: MenuItem) => {
    const isActive = isMenuActive(item);
    const isOpen = openSubmenus.includes(item.id);

    return (
      <li 
        key={item.id} 
        className={`${styles.navMenuItem} ${isOpen ? styles.menuOpen : ''}`}
      >
        <button
          className={`${styles.navMenuLink} ${isActive ? styles.active : ''}`}
          onClick={() => handleNavMenuClick(item.id, item.hasSubmenu || false, item.href)}
          aria-expanded={item.hasSubmenu ? isOpen : undefined}
          type="button"
        >
          <i className={`${item.icon} ${styles.navMenuIcon}`}></i>
          <span className={styles.navMenuText}>{item.label}</span>
          {item.hasSubmenu && (
            <i className={`bi bi-chevron-right ${styles.navMenuArrow} ${isOpen ? styles.rotated : ''}`}></i>
          )}
        </button>

        {/* Submenu */}
        {item.children && isOpen && (
          <ul className={styles.navSubmenu}>
            {item.children.map(child => (
              <li key={child.id} className={styles.navSubmenuItem}>
                <a
                  href={child.href}
                  className={`${styles.navSubmenuLink} ${child.href === currentPath ? styles.active : ''}`}
                  onClick={() => {
                    setShowNavMenu(false);
                    setOpenSubmenus([]);
                  }}
                >
                  <i className={`${child.icon} ${styles.navSubmenuIcon}`}></i>
                  <span className={styles.navSubmenuText}>{child.label}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </li>
    );
  };

  // Render navigation label item
  const renderNavLabelItem = (item: MenuItem) => (
    <li key={item.id} className={styles.navLabelItem}>
      <a 
        href={item.href} 
        className={`${styles.navMenuLink} ${styles.labelLink}`}
        onClick={() => {
          setShowNavMenu(false);
          setOpenSubmenus([]);
        }}
      >
        <i className={`${item.icon} ${styles.navMenuIcon}`}></i>
        <span className={styles.navMenuText}>{item.label}</span>
      </a>
    </li>
  );

  // Render toast
  const renderToast = (toast: ToastNotification) => (
    <div key={toast.id} className={`${styles.toast} ${styles.show}`}>
      <div className={`${styles.toastHeader} ${styles[toast.type as keyof typeof styles] || styles.primary}`}>
        <strong>{toast.type.charAt(0).toUpperCase() + toast.type.slice(1)}</strong>
        <small>Ahora</small>
        <button 
          type="button" 
          className={styles.toastClose}
          onClick={() => removeToast(toast.id)}
        >
          ×
        </button>
      </div>
      <div className={styles.toastBody}>
        {toast.message}
      </div>
    </div>
  );

  const totalNotifications = getTotalNotifications(currentNotifications);

  if (!isClient) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <nav className={styles.appHeader} data-topbar="true">
        <div className={styles.containerFluid}>
          {/* Start Navbar */}
          <ul className={styles.startNavbar}>
            {/* Logo - Siempre visible */}
            <li className={styles.navItem}>
              <a href="/Admin/" className={styles.brandLink}>
                <img
                  src="/src/assets/img/TosiBook2_2.png"
                  alt="logo TosiBookStore"
                  className={styles.brandImage}
                />
              </a>
            </li>

            {/* Botón de menú de navegación (solo para móvil/tablet) */}
            {(dispositivo === TIPOS_DISPOSITIVO.MOVIL || dispositivo === TIPOS_DISPOSITIVO.TABLET) && (
              <li className={styles.navItem}>
                <button 
                  className={`${styles.navLink} ${styles.navMenuToggle} ${showNavMenu ? styles.active : ''}`}
                  onClick={toggleNavMenu}
                  aria-label="Toggle navigation menu"
                  aria-pressed={showNavMenu}
                  type="button"
                >
                  <i className="bi bi-grid-3x3-gap-fill"></i>
                </button>
              </li>
            )}
          </ul>

          {/* End Navbar */}
          <ul className={styles.endNavbar}>
            {/* Navigation Menu - Solo para desktop */}
            {dispositivo === TIPOS_DISPOSITIVO.ESCRITORIO && (
              <li className={styles.navItem}>
                <div className={styles.navMenuDropdown} ref={navMenuRef}>
                  <button
                    className={`${styles.navLink} ${styles.navMenuButton}`}
                    onClick={toggleNavMenu}
                    aria-label="Navigation menu"
                    type="button"
                  >
                    <i className="bi bi-grid-3x3-gap-fill"></i>
                  </button>

                  <div className={`${styles.navMenuPanel} ${showNavMenu ? styles.show : ''}`}>
                    <div className={styles.navMenuHeader}>
                      <h6 className={styles.navMenuTitle}>Navegación</h6>
                    </div>

                    <div className={styles.navMenuBody}>
                      <ul className={styles.navMenuList}>
                        {/* Main Menu Items */}
                        {sidebarMenuItems.map(renderNavMenuItem)}

                        {/* Divider */}
                        <li className={styles.navMenuDivider}></li>

                        {/* Labels Section */}
                        <li className={styles.navMenuHeader}>
                          <span className={styles.navMenuHeaderText}>Etiquetas</span>
                        </li>
                        {sidebarLabels.map(renderNavLabelItem)}
                      </ul>
                    </div>

                    <div className={styles.navMenuFooter}>
                      <small className={styles.navMenuFooterText}>
                        Acceso rápido a todas las secciones
                      </small>
                    </div>
                  </div>
                </div>
              </li>
            )}

            {/* Notifications */}
            <li className={styles.navItem}>
              <div className={styles.notificationsDropdown} ref={notificationsRef}>
                <button
                  className={styles.notificationsBell}
                  onClick={toggleNotifications}
                  aria-label="View notifications"
                  type="button"
                >
                  <i className="bi bi-bell-fill"></i>
                  {totalNotifications > 0 && (
                    <span className={styles.notificationsBadge}>
                      {totalNotifications}
                    </span>
                  )}
                </button>

                <div className={`${styles.notificationsMenu} ${showNotifications ? styles.show : ''}`}>
                  <div className={styles.notificationsHeader}>
                    {totalNotifications} Notificaciones
                  </div>

                  {/* Sales Notifications */}
                  {currentNotifications.sales.length > 0 && (
                    <>
                      <div className={styles.notificationsDivider}></div>
                      {currentNotifications.sales.map(renderNotification)}
                    </>
                  )}

                  {/* Purchase Notifications */}
                  {currentNotifications.purchases.length > 0 && (
                    <>
                      <div className={styles.notificationsDivider}></div>
                      {currentNotifications.purchases.map(renderNotification)}
                    </>
                  )}

                  {/* User Notifications */}
                  {currentNotifications.users.length > 0 && (
                    <>
                      <div className={styles.notificationsDivider}></div>
                      {currentNotifications.users.map(renderNotification)}
                    </>
                  )}

                  <div className={styles.notificationsDivider}></div>
                  <div className={styles.notificationsFooter}>
                    <a href="#" className={styles.notificationsFooterLink}>
                      Ver todas las notificaciones
                    </a>
                  </div>
                </div>
              </div>
            </li>

            {/* Fullscreen Toggle - Solo desktop */}
            {dispositivo === TIPOS_DISPOSITIVO.ESCRITORIO && (
              <li className={styles.navItem}>
                <button
                  className={styles.navLink}
                  onClick={handleFullscreenToggle}
                  aria-label="Toggle fullscreen"
                  type="button"
                >
                  <i className={`bi ${isFullscreen ? 'bi-fullscreen-exit' : 'bi-arrows-fullscreen'}`}></i>
                </button>
              </li>
            )}

            {/* User Menu */}
            <li className={styles.navItem}>
              <div className={styles.userMenu} ref={userMenuRef}>
                <button
                  className={styles.userMenuToggle}
                  onClick={toggleUserMenu}
                  aria-label="User menu"
                  type="button"
                >
                  <img
                    src={currentUser.avatar}
                    alt="User avatar"
                    className={styles.userImage}
                  />
                  <span className={styles.userName}>{currentUser.name}</span>
                </button>

                <div className={`${styles.userDropdown} ${showUserMenu ? styles.show : ''}`}>
                  {/* User Header */}
                  <div className={styles.userHeader}>
                    <img
                      src={currentUser.avatar}
                      alt="User avatar"
                      className={styles.userHeaderImage}
                    />
                    <div className={styles.userHeaderName}>
                      {currentUser.name} - {currentUser.role}
                    </div>
                    <div className={styles.userHeaderRole}>
                      Miembro desde {currentUser.memberSince}
                    </div>
                  </div>

                  {/* User Stats */}
                  <div className={styles.userBody}>
                    <div className={styles.userStats}>
                      <div className={styles.userStat}>
                        <div className={styles.userStatNumber}>{currentUser.salesCount}</div>
                        <div className={styles.userStatLabel}>Ventas</div>
                      </div>
                      <div className={styles.userStat}>
                        <div className={styles.userStatNumber}>{currentUser.followers}</div>
                        <div className={styles.userStatLabel}>Seguidores</div>
                      </div>
                      <div className={styles.userStat}>
                        <div className={styles.userStatNumber}>{currentUser.friends}</div>
                        <div className={styles.userStatLabel}>Amigos</div>
                      </div>
                    </div>
                  </div>

                  {/* User Actions */}
                  <div className={styles.userFooter}>
                    <a href="#" className={`${styles.userBtn} ${styles.userBtnPrimary}`}>
                      <i className={`bi bi-person ${styles.userBtnIcon}`}></i>
                      Perfil
                    </a>
                    <a href="#" className={`${styles.userBtn} ${styles.userBtnDanger}`}>
                      <i className={`bi bi-box-arrow-right ${styles.userBtnIcon}`}></i>
                      Salir
                    </a>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>

        {/* Navigation Menu Panel for Mobile/Tablet */}
        {(dispositivo === TIPOS_DISPOSITIVO.MOVIL || dispositivo === TIPOS_DISPOSITIVO.TABLET) && (
          <div className={`${styles.mobileNavMenu} ${showNavMenu ? styles.show : ''}`}>
            <div className={styles.mobileNavMenuContent}>
              <div className={styles.mobileNavMenuHeader}>
                <h6 className={styles.mobileNavMenuTitle}>Navegación</h6>
                <button 
                  className={styles.mobileNavMenuClose}
                  onClick={() => {
                    setShowNavMenu(false);
                    setOpenSubmenus([]);
                  }}
                  aria-label="Close navigation menu"
                  type="button"
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              </div>

              <div className={styles.mobileNavMenuBody}>
                <ul className={styles.mobileNavMenuList}>
                  {/* Main Menu Items */}
                  {sidebarMenuItems.map(renderNavMenuItem)}

                  {/* Divider */}
                  <li className={styles.mobileNavMenuDivider}></li>

                  {/* Labels Section */}
                  <li className={styles.mobileNavMenuHeader}>
                    <span className={styles.mobileNavMenuHeaderText}>Etiquetas</span>
                  </li>
                  {sidebarLabels.map(renderNavLabelItem)}
                </ul>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Dropdown Overlay */}
      <div 
        className={`${styles.dropdownOverlay} ${(showNotifications || showUserMenu || showNavMenu) ? styles.show : ''}`}
        ref={overlayRef}
      ></div>

      {/* Toast Notifications */}
      <div className={styles.toastContainer}>
        {toasts.map(renderToast)}
      </div>
    </>
  );
}