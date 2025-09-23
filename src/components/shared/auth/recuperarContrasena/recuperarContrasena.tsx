// src/components/auth/recoverModal/RecoverModal.tsx
import React, { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo } from '../../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../../stores/responsividad/inicializarResponsividad';
import { authService, type RecoverPasswordRequest } from '../../../../lib/auth';

import stylesMovil from '../../../../styles/auth/recuperar/movil.module.css';
import stylesTablet from '../../../../styles/auth/recuperar/tablet.module.css';
import stylesEscritorio from '../../../../styles/auth/recuperar/desktop.module.css';

interface RecoverModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
}

export default function RecoverModal({ 
  isOpen, 
  onClose, 
  onSwitchToLogin 
}: RecoverModalProps) {
  const [formData, setFormData] = useState<RecoverPasswordRequest>({
    email: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const dispositivo = useStore(tipoDispositivo);

  const styles = 
    dispositivo === TIPOS_DISPOSITIVO.MOVIL ? stylesMovil :
    dispositivo === TIPOS_DISPOSITIVO.TABLET ? stylesTablet :
    stylesEscritorio;

  useEffect(() => {
    const cleanup = inicializarResponsividad();
    return () => cleanup?.();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError(null);
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email.trim()) {
      setError('El correo electrónico es requerido');
      return;
    }

    if (!validateEmail(formData.email)) {
      setError('Por favor ingresa un correo electrónico válido');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await authService.recoverPassword(formData);
      console.log('Enviado');
      setSuccess(true);
      
      setTimeout(() => {
        onSwitchToLogin();
        resetForm();
      }, 3000);

    } catch (error) {
      setError(error instanceof Error ? error.message : 'Error al enviar el correo de recuperación');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ email: '' });
    setError(null);
    setSuccess(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div 
        className={styles.overlayBackground} 
        onClick={handleClose}
      />

      <div className={styles.modal}>
        <button 
          onClick={handleClose}
          className={styles.closeButton}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className={styles.closeIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className={styles.formSide}>
          <div className={styles.logoContainer}>
            <img src="/src/assets/img/Tosilogo1.png" alt="TOSI" className={styles.logo} />
          </div>

          <div className={styles.titleContainer}>
            <h3 className={styles.title}>¿Olvidaste tu contraseña?</h3>
            <p className={styles.subtitle}>
              No te preocupes, te enviaremos instrucciones para restablecerla.
            </p>
          </div>

          {success && (
            <div className={styles.successAlert}>
              <p>¡Listo! Si tu correo está registrado, recibirás las instrucciones en breve.</p>
            </div>
          )}

          {error && (
            <div className={styles.errorAlert}>
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <label htmlFor="email" className={styles.label}>
                Correo electrónico
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Ingresa tu correo electrónico"
                autoComplete="email"
                className={styles.input}
                required
                disabled={isLoading || success}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || success}
              className={`${styles.submitButton} ${isLoading ? styles.loading : ''} ${success ? styles.success : ''}`}
            >
              {isLoading ? 'Enviando...' : success ? 'Enviado ✓' : 'Enviar instrucciones'}
            </button>

            <div className={styles.switchModal}>
              <button 
                type="button"
                onClick={onSwitchToLogin}
                className={styles.switchButton}
                disabled={isLoading}
              >
                Volver al inicio de sesión
              </button>
            </div>
          </form>
        </div>

        <div className={styles.imageSide}>
          <h2 className={styles.imageTitle}>RECUPERA TU ACCESO</h2>
          <div className={styles.imageContainer}>
            <img
              src="/src/assets/img/login/pajarosfondo.png"
              alt="Ilustración de libro"
              className={styles.image}
            />
          </div>
        </div>
      </div>
    </div>
  );
}