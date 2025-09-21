// components/Header/Header.tsx
import React from 'react';
import { useStore } from '@nanostores/react';
import { $notifications } from '../../../stores/notificaciones/notificationStore';
import { $sidebarOpen } from '@/stores/ui/uiStore';
import './Header.css';

interface HeaderProps {
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({ title = "TosiBookStore" }) => {
  const sidebarOpen = useStore($sidebarOpen);
  const notifications = useStore($notifications);

  const toggleSidebar = () => {
    $sidebarOpen.set(!sidebarOpen);
  };

  return (
    <nav className="app-header">
      <div className="header-container">
        <div className="header-start">
          <button className="sidebar-toggle" onClick={toggleSidebar} aria-label="Toggle sidebar">
            <i className="icon-menu"></i>
          </button>
          <span className="header-title">{title}</span>
        </div>
        
        <div className="header-end">
          <div className="notifications">
            <button className="notification-btn" aria-label="Notifications">
              <i className="icon-bell"></i>
              {notifications.length > 0 && (
                <span className="notification-badge">{notifications.length}</span>
              )}
            </button>
          </div>
          
          <div className="user-menu">
            <button className="user-btn" aria-label="User menu">
              <img src="/assets/img/user2-160x160.jpg" alt="User" className="user-avatar" />
              <span className="user-name">Diego</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};