// components/Sidebar/Sidebar.tsx
import React from 'react';
import { useStore } from '@nanostores/react';
import { $sidebarOpen } from '../../../stores/ui/uiStore';
import './Sidebar.css';

export const Sidebar: React.FC = () => {
  const sidebarOpen = useStore($sidebarOpen);

  const closeSidebar = () => {
    $sidebarOpen.set(false);
  };

  return (
    <>
      {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}
      <aside className={`app-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <img src="/assets/img/Tosilogo1.png" alt="TosiBookStore" className="brand-image" />
          <span className="brand-text">TosiBookStore</span>
        </div>
        
        <nav className="sidebar-nav">
          <ul className="nav-list">
            <li className="nav-item">
              <a href="/administracion/" className="nav-link">
                <i className="nav-icon icon-dashboard"></i>
                <span>Panel de control</span>
              </a>
            </li>
            
            <li className="nav-item">
              <div className="nav-group">
                <span className="nav-group-title">
                  <i className="nav-icon icon-person"></i>
                  <span>Usuarios</span>
                </span>
                <ul className="nav-sublist">
                  <li><a href="/administracion/usuarios" className="nav-link">Lista de usuarios</a></li>
                </ul>
              </div>
            </li>
            
            <li className="nav-item">
              <div className="nav-group">
                <span className="nav-group-title">
                  <i className="nav-icon icon-currency"></i>
                  <span>Ventas</span>
                </span>
                <ul className="nav-sublist">
                  <li><a href="/administracion/ventas" className="nav-link">Lista de Ventas</a></li>
                </ul>
              </div>
            </li>
            
            <li className="nav-item">
              <div className="nav-group">
                <span className="nav-group-title">
                  <i className="nav-icon icon-book"></i>
                  <span>Productos</span>
                </span>
                <ul className="nav-sublist">
                  <li><a href="/administracion/productos" className="nav-link active">Lista de productos</a></li>
                </ul>
              </div>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
};
