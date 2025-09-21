// components/Toast/Toast.tsx
import React from 'react';
import { useStore } from '@nanostores/react';
import { $notifications, notificationAPI } from '../../../stores/notificaciones/notificationStore';

export const Toast: React.FC = () => {
  const notifications = useStore($notifications);

  if (notifications.length === 0) return null;

  return (
    <div className="toast-container">
      {notifications.map((notification) => (
        <div key={notification.id} className={`toast ${notification.type}`}>
          <div className="toast-header">
            <span>
              {notification.type === 'success' && '✅'}
              {notification.type === 'error' && '❌'}
              {notification.type === 'warning' && '⚠️'}
              {notification.type === 'info' && 'ℹ️'}
              {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
            </span>
            <button
              className="toast-close"
              onClick={() => notificationAPI.remove(notification.id)}
            >
              ×
            </button>
          </div>
          <div className="toast-body">
            {notification.message}
          </div>
        </div>
      ))}
    </div>
  );
};