// src/components/auth/registerModal/RegisterModal.tsx
import React, { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo } from '../../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../../stores/responsividad/inicializarResponsividad';
import { authService, type RegisterRequest } from '../../../../lib/auth';

import stylesMovil from '../../../../styles/auth/registro/movil.module.css';
import stylesTablet from '../../../../styles/auth/registro/tablet.module.css';
import stylesEscritorio from '../../../../styles/auth/registro/desktop.module.css';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
}

export default function RegisterModal({ 
  isOpen, 
  onClose, 
  onSwitchToLogin 
}: RegisterModalProps) {
  const [formData, setFormData] = useState<RegisterRequest>({
    email: '',
    nombre: '',
    apellido: '',
    password: ''
  });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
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
    
    if (name === 'confirmPassword') {
      setConfirmPassword(value);
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    if (error) setError(null);
  };

  const validateForm = (): string | null => {
    if (!formData.nombre.trim()) return 'El nombre es requerido';
    if (!formData.apellido.trim()) return 'El apellido es requerido';
    if (!formData.email.trim()) return 'El email es requerido';
    if (!formData.password) return 'La contraseña es requerida';
    if (formData.password.length < 6) return 'La contraseña debe tener al menos 6 caracteres';
    if (formData.password !== confirmPassword) return 'Las contraseñas no coinciden';
    if (!acceptTerms) return 'Debes aceptar los términos y condiciones';
    
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await authService.register(formData);
      setSuccess(true);
      
      setTimeout(() => {
        onSwitchToLogin();
        setSuccess(false);
        resetForm();
      }, 2000);

    } catch (error) {
      setError(error instanceof Error ? error.message : 'Error al crear la cuenta');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleRegister = () => {
    console.log('Google register clicked');
  };

  const resetForm = () => {
    setFormData({
      email: '',
      nombre: '',
      apellido: '',
      password: ''
    });
    setConfirmPassword('');
    setAcceptTerms(false);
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

          <div className={styles.welcomeText}>
            <p>¡Únete a nuestra comunidad y disfruta de ofertas exclusivas para miembros!</p>
          </div>

          {success && (
            <div className={styles.successAlert}>
              <p>¡Cuenta creada exitosamente! Revisa tu email para verificar tu cuenta.</p>
            </div>
          )}

          {error && (
            <div className={styles.errorAlert}>
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            <p className={styles.formTitle}>Completa tus datos para crear una cuenta</p>

            <div className={styles.nameInputs}>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  placeholder="Nombre"
                  className={styles.input}
                  required
                  disabled={isLoading}
                />
              </div>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="apellido"
                  value={formData.apellido}
                  onChange={handleInputChange}
                  placeholder="Apellido"
                  className={styles.input}
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Correo electrónico"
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
                placeholder="Contraseña"
                autoComplete="new-password"
                className={styles.input}
                required
                disabled={isLoading}
              />
            </div>

            <div className={styles.inputGroup}>
              <input
                type="password"
                name="confirmPassword"
                value={confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirmar contraseña"
                autoComplete="new-password"
                className={styles.input}
                required
                disabled={isLoading}
              />
            </div>

            <div className={styles.checkboxGroup}>
              <input
                type="checkbox"
                id="terminos"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className={styles.checkbox}
                required
                disabled={isLoading}
              />
              <label htmlFor="terminos" className={styles.checkboxLabel}>
                Acepto los <a href="/terminos" className={styles.termsLink} target="_blank" rel="noopener noreferrer">términos y condiciones</a>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`${styles.submitButton} ${isLoading ? styles.loading : ''}`}
            >
              {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
            </button>

            <div className={styles.divider}>
              <div className={styles.dividerLine}></div>
              <span className={styles.dividerText}>o</span>
              <div className={styles.dividerLine}></div>
            </div>

            <button
              type="button"
              onClick={handleGoogleRegister}
              disabled={isLoading}
              className={`${styles.googleButton} ${isLoading ? styles.loading : ''}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className={styles.googleIcon} viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Registrate con Google
            </button>

            <div className={styles.switchModal}>
              ¿Ya tienes una cuenta? 
              <button 
                type="button"
                onClick={onSwitchToLogin}
                className={styles.switchButton}
                disabled={isLoading}
              >
                Inicia sesión aquí
              </button>
            </div>
          </form>
        </div>

        <div className={styles.imageSide}>
          <h2 className={styles.imageTitle}>ÚNETE A TOSIBOOKSTORE</h2>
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