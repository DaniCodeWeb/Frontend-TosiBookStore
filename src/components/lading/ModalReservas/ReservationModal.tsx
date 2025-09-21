// src/components/reservations/reservationModal/ReservationModal.tsx
import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';

import stylesMovil from '../../../styles/Landing/ModalReservacion/movil.module.css';
import stylesTablet from '../../../styles/Landing/ModalReservacion/tablet.module.css';
import stylesEscritorio from '../../../styles/Landing/ModalReservacion/escritorio.module.css';

export interface Reservation {
  id: string;
  title: string;
  description?: string;
  date: string;
  time: string;
  location?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  qrCode?: string;
  reservationCode: string;
  customerName?: string;
  customerEmail?: string;
  price?: number;
  type?: string;
  duration?: string;
  notes?: string;
}

interface ReservationModalProps {
  isOpen: boolean;
  reservation: Reservation | null;
  onClose: () => void;
}

export default function ReservationModal({ 
  isOpen, 
  reservation,
  onClose 
}: ReservationModalProps) {
  const [isClient, setIsClient] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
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

  // Limpiar imagen subida cuando se cierre el modal
  useEffect(() => {
    if (!isOpen) {
      setUploadedImage(null);
    }
  }, [isOpen]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecciona solo archivos de imagen');
      return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB
      alert('La imagen es demasiado grande. Por favor, selecciona una imagen menor a 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setUploadedImage(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveImage = () => {
    setUploadedImage(null);
  };

  const handleCancelReservation = () => {
    if (!reservation) return;
    
    // Aquí puedes integrar con tu sistema de cancelación
    console.log('Cancelando reserva:', reservation.reservationCode);
    
    // Mostrar confirmación
    if (window.confirm('¿Estás seguro de que deseas cancelar esta reserva?')) {
      alert(`Reserva "${reservation.title}" ha sido cancelada`);
      onClose();
    }
  };

  const handleModifyReservation = () => {
    if (!reservation) return;
    
    // Redirigir a página de modificación
    console.log('Modificar reserva:', reservation.reservationCode);
    console.log('Imagen subida:', uploadedImage);
    // window.location.href = `/reservations/modify/${reservation.id}`;
  };

  const handleDownloadQR = () => {
    if (!reservation?.qrCode) return;
    
    // Crear enlace de descarga para el QR
    const link = document.createElement('a');
    link.href = reservation.qrCode;
    link.download = `qr-reserva-${reservation.reservationCode}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return '#10b981';
      case 'pending':
        return '#f59e0b';
      case 'cancelled':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmada';
      case 'pending':
        return 'Pendiente';
      case 'cancelled':
        return 'Cancelada';
      default:
        return 'Desconocido';
    }
  };

  if (!isOpen || !reservation) return null;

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
          {/* Sección del QR */}
          <div className={styles.qrSection}>
            <div className={styles.qrContainer}>
              {reservation.qrCode ? (
                <div className={styles.qrCodeWrapper}>
                  <img
                    src={reservation.qrCode}
                    alt={`QR Code para reserva ${reservation.reservationCode}`}
                    className={styles.qrImage}
                  />
                  <button
                    onClick={handleDownloadQR}
                    className={styles.downloadQrButton}
                    title="Descargar QR"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className={styles.downloadIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    </svg>
                  </button>
                </div>
              ) : (
                <div className={styles.qrPlaceholder}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={styles.qrPlaceholderIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                  </svg>
                  <p>QR no disponible</p>
                </div>
              )}
            </div>
            
            {/* Status Badge */}
            <div 
              className={styles.statusBadge}
              style={{ backgroundColor: getStatusColor(reservation.status) }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className={styles.statusIcon} viewBox="0 0 20 20" fill="currentColor">
                {reservation.status === 'confirmed' && (
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                )}
                {reservation.status === 'pending' && (
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                )}
                {reservation.status === 'cancelled' && (
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                )}
              </svg>
              {getStatusText(reservation.status)}
            </div>
          </div>

          {/* Sección de información */}
          <div className={styles.infoSection}>
            <div className={styles.header}>
              <h2 className={styles.title}>{reservation.title}</h2>
              <div className={styles.reservationCode}>
                <svg xmlns="http://www.w3.org/2000/svg" className={styles.codeIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 20l4-16m2 16l4-16M6 9l-2 2 2 2m12-4l2 2-2 2" />
                </svg>
                <span>Código: <strong>{reservation.reservationCode}</strong></span>
              </div>
            </div>

            {reservation.description && (
              <div className={styles.description}>
                <p>{reservation.description}</p>
              </div>
            )}

            {/* Información de la reserva */}
            <div className={styles.reservationInfo}>
              <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={styles.infoIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h1a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2h3z" />
                  </svg>
                  <div>
                    <span className={styles.infoLabel}>Fecha</span>
                    <span className={styles.infoValue}>{reservation.date}</span>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={styles.infoIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className={styles.infoLabel}>Hora</span>
                    <span className={styles.infoValue}>{reservation.time}</span>
                  </div>
                </div>

                {reservation.location && (
                  <div className={styles.infoItem}>
                    <svg xmlns="http://www.w3.org/2000/svg" className={styles.infoIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <span className={styles.infoLabel}>Ubicación</span>
                      <span className={styles.infoValue}>{reservation.location}</span>
                    </div>
                  </div>
                )}

                {reservation.duration && (
                  <div className={styles.infoItem}>
                    <svg xmlns="http://www.w3.org/2000/svg" className={styles.infoIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <span className={styles.infoLabel}>Duración</span>
                      <span className={styles.infoValue}>{reservation.duration}</span>
                    </div>
                  </div>
                )}

                {reservation.type && (
                  <div className={styles.infoItem}>
                    <svg xmlns="http://www.w3.org/2000/svg" className={styles.infoIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a3 3 0 013-3h5c.256 0 .512.098.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <span className={styles.infoLabel}>Tipo</span>
                      <span className={styles.infoValue}>{reservation.type}</span>
                    </div>
                  </div>
                )}

                {reservation.customerName && (
                  <div className={styles.infoItem}>
                    <svg xmlns="http://www.w3.org/2000/svg" className={styles.infoIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <div>
                      <span className={styles.infoLabel}>Cliente</span>
                      <span className={styles.infoValue}>{reservation.customerName}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Precio (si está disponible) */}
            {reservation.price && (
              <div className={styles.priceSection}>
                <span className={styles.price}>
                  Bs{reservation.price}
                </span>
              </div>
            )}

            {/* Notas adicionales */}
            {reservation.notes && (
              <div className={styles.notes}>
                <h4 className={styles.notesTitle}>Notas adicionales:</h4>
                <p className={styles.notesContent}>{reservation.notes}</p>
              </div>
            )}

            {/* Sección de subida de imagen */}
            <div className={styles.imageUploadSection}>
              <h4 className={styles.imageUploadTitle}>Subir imagen adicional</h4>
              <div 
                className={`${styles.imageUploadContainer} ${isDragOver ? styles.dragOver : ''}`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={handleUploadClick}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileInputChange}
                  className={styles.hiddenFileInput}
                />
                
                {uploadedImage ? (
                  <div>
                    <img 
                      src={uploadedImage} 
                      alt="Imagen subida" 
                      className={styles.uploadedImage}
                    />
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveImage();
                      }}
                      className={styles.removeImageButton}
                    >
                      Eliminar imagen
                    </button>
                  </div>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className={styles.uploadIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className={styles.uploadText}>Haz clic o arrastra una imagen aquí</p>
                    <p className={styles.uploadSubtext}>PNG, JPG, GIF hasta 5MB</p>
                  </>
                )}
              </div>
            </div>

            {/* Botones de acción */}
            <div className={styles.actions}>
              {reservation.status !== 'cancelled' && (
                <>
                  <button
                    onClick={handleModifyReservation}
                    className={styles.modifyButton}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className={styles.editIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Modificar reserva
                  </button>
                  
                  <button
                    onClick={handleCancelReservation}
                    className={styles.cancelButton}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className={styles.cancelIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Cancelar reserva
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}