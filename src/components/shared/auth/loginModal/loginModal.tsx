// src/components/auth/loginModal/LoginModal.tsx
import React, { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo } from '../../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../../stores/responsividad/inicializarResponsividad';
import { authService, type LoginRequest } from '../../../../lib/auth';

import stylesMovil from '../../../../styles/auth/login/movil.module.css';
import stylesTablet from '../../../../styles/auth/login/tablet.module.css';
import stylesEscritorio from '../../../../styles//auth/login/desktop.module.css';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void;
  onSwitchToRecover: () => void;
}

export default function LoginModal({ 
  isOpen, 
  onClose, 
  onSwitchToRegister, 
  onSwitchToRecover 
}: LoginModalProps) {
  const [formData, setFormData] = useState<LoginRequest>({
    email: '',
    password: ''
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await authService.login(formData);
      
      authService.setToken(response.access_token, {
        id: response.usuario_id,
        rol: response.rol
      });

      setSuccess(true);
      
      setTimeout(() => {
        onClose();
        setSuccess(false);
        setFormData({ email: '', password: '' });
        window.location.reload();
      }, 1500);

    } catch (error) {
      setError(error instanceof Error ? error.message : 'Error al iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    console.log('Google login clicked');
  };

  const handleClose = () => {
    setFormData({ email: '', password: '' });
    setError(null);
    setSuccess(false);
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

          <div className={styles.welcomeText}>
            <p>¡Libros increíbles a precios que no podrás resistir! Perfectos para regalos o tu próxima lectura</p>
          </div>

          {success && (
            <div className={styles.successAlert}>
              <p>¡Inicio de sesión exitoso! Redirigiendo...</p>
            </div>
          )}

          {error && (
            <div className={styles.errorAlert}>
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            <p className={styles.formTitle}>Por favor ingresa tus datos para iniciar sesión</p>

            <div className={styles.inputGroup}>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="correo electrónico"
                autoComplete="email"
                className={styles.input}
                required
                disabled={isLoading}
              />
            </div>

            <div className={styles.inputGroup}>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="contraseña"
                autoComplete="current-password"
                className={styles.input}
                required
                disabled={isLoading}
              />
              <div className={styles.forgotPassword}>
                <button 
                  type="button"
                  onClick={onSwitchToRecover}
                  className={styles.forgotPasswordButton}
                  disabled={isLoading}
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`${styles.submitButton} ${isLoading ? styles.loading : ''}`}
            >
              {isLoading ? 'Iniciando sesión...' : 'Inicio de Sesión'}
            </button>

            <div className={styles.divider}>
              <div className={styles.dividerLine}></div>
              <span className={styles.dividerText}>o</span>
              <div className={styles.dividerLine}></div>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className={`${styles.googleButton} ${isLoading ? styles.loading : ''}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className={styles.googleIcon} viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Inicia Sesión con Google
            </button>

            <div className={styles.switchModal}>
              ¿No tienes una cuenta? 
              <button 
                type="button"
                onClick={onSwitchToRegister}
                className={styles.switchButton}
                disabled={isLoading}
              >
                registrarte aquí
              </button>
            </div>
          </form>
        </div>

        <div className={styles.imageSide}>
          <h2 className={styles.imageTitle}>BIENVENIDO A TOSIBOOKSTORE</h2>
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