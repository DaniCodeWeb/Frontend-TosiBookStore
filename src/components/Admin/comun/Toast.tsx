// src/components/admin/common/Toast.tsx

import { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  onClose: () => void;
  duration?: number;
  styles: any;
}

export default function Toast({
  message,
  type,
  onClose,
  duration = 4000,
  styles
}: ToastProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    // Show toast with animation
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 10);

    // Auto-hide timer
    const hideTimer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [duration]);

  const handleClose = () => {
    setIsLeaving(true);
    setTimeout(() => {
      setIsVisible(false);
      onClose();
    }, 300); // Match CSS animation duration
  };

  const getToastClass = () => {
    let toastClass = `${styles.toast} ${styles.toastShow}`;
    
    if (isVisible && !isLeaving) {
      toastClass += ` ${styles.toastVisible}`;
    }
    
    if (isLeaving) {
      toastClass += ` ${styles.toastLeaving}`;
    }

    switch (type) {
      case 'success':
        toastClass += ` ${styles.toastSuccess}`;
        break;
      case 'error':
        toastClass += ` ${styles.toastError}`;
        break;
      case 'warning':
        toastClass += ` ${styles.toastWarning}`;
        break;
      case 'info':
        toastClass += ` ${styles.toastInfo}`;
        break;
      default:
        toastClass += ` ${styles.toastInfo}`;
    }

    return toastClass;
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return 'bi-check-circle-fill';
      case 'error':
        return 'bi-exclamation-circle-fill';
      case 'warning':
        return 'bi-exclamation-triangle-fill';
      case 'info':
        return 'bi-info-circle-fill';
      default:
        return 'bi-info-circle-fill';
    }
  };

  if (!isVisible && !isLeaving) {
    return null;
  }

  return (
    <div className={styles.toastContainer}>
      <div className={getToastClass()}>
        <div className={styles.toastContent}>
          <div className={styles.toastIcon}>
            <i className={`bi ${getIcon()}`}></i>
          </div>
          <div className={styles.toastMessage}>
            {message}
          </div>
          <button
            type="button"
            className={styles.toastClose}
            onClick={handleClose}
            aria-label="Cerrar"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>
        
        {/* Progress bar */}
        <div 
          className={styles.toastProgress}
          style={{
            animationDuration: `${duration}ms`,
            animationPlayState: isLeaving ? 'paused' : 'running'
          }}
        />
      </div>
    </div>
  );
}