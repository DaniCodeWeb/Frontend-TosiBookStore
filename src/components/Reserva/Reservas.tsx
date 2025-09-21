// src/components/ModalReservas/ModalReservas.tsx
import { useEffect, useRef, useState } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo } from '@/stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '@/stores/responsividad/tipos';

import stylesMovil from '@/styles/Landing/Reserva/mobile.module.css';
import stylesTablet from '@/styles/Landing/Reserva/tablet.module.css';
import stylesEscritorio from '@/styles/Landing/Reserva/desktop.module.css';

/* Tipo de datos del libro */
interface LibroData {
  titulo?: string;
  autor?: string;
  precio?: string;
  imagen?: string;
}

export default function Reserva() {
  /* -------- Responsividad -------- */
  const dispositivo = useStore(tipoDispositivo);
  const styles =
    dispositivo === TIPOS_DISPOSITIVO.MOVIL
      ? stylesMovil
      : dispositivo === TIPOS_DISPOSITIVO.TABLET
      ? stylesTablet
      : stylesEscritorio;

  /* -------- Control de visibilidad -------- */
  const [isOpen, setIsOpen] = useState(false);
  const [libro, setLibro] = useState<LibroData | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const abrir = (data: LibroData | null = null) => {
    setLibro(data);
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
    // pequeña pausa para activar animación
    requestAnimationFrame(() => {
      contentRef.current?.classList.remove(styles.hiddenContent);
    });
  };

  const cerrar = () => {
    if (!contentRef.current) return;
    contentRef.current.classList.add(styles.hiddenContent);
    setTimeout(() => {
      setIsOpen(false);
      document.body.style.overflow = '';
    }, 300);
  };

  /* -------- Listener global -------- */
  useEffect(() => {
    const handler = (e: Event) => {
      const libroData = (e as CustomEvent<LibroData | null>).detail;
      abrir(libroData);
    };
    document.addEventListener('abrir-reserva-modal', handler);
    return () => document.removeEventListener('abrir-reserva-modal', handler);
  }, []);

  /* -------- Envío de formulario falso -------- */
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('¡Tu reserva ha sido registrada con éxito! Te contactaremos pronto.');
    cerrar();
  };

  return (
    <>
      {isOpen && (
        <div
          className={styles.modalRoot}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Overlay */}
          <div className={styles.overlay} onClick={cerrar} />

          {/* Contenido */}
          <div ref={contentRef} className={styles.modalContent}>
            {/* Botón cerrar */}
            <button
              className={styles.closeButton}
              aria-label="Cerrar modal"
              onClick={cerrar}
            >
              ✕
            </button>

            {/* Panel izquierdo */}
            <div className={styles.leftPanel}>
              <div className={styles.logoBox}>
                <img src="/src/assets/img/Tosilogo1.png" alt="TOSI" />
              </div>

              <h3 id="modal-title" className={styles.heading}>
                Reserva tu Libro
              </h3>
              <p className={styles.subheading}>
                Asegura tu copia en preventa con un depósito mínimo
              </p>

              {/* Libro seleccionado */}
              <div className={styles.bookBox}>
                <div className={styles.bookImageBox}>
                  {libro?.imagen && (
                    <img
                      src={libro.imagen}
                      alt={libro.titulo || 'Portada'}
                      className={styles.bookImage}
                    />
                  )}
                </div>
                <div>
                  <p className={styles.bookTitle}>
                    {libro?.titulo ?? 'Título del Libro'}
                  </p>
                  <p className={styles.bookAuthor}>
                    {libro?.autor ?? 'Autor'}
                  </p>
                  <p className={styles.bookPrice}>
                    {libro?.precio ?? '0.00 bs'}
                  </p>
                </div>
              </div>

              {/* Formulario */}
              <form className={styles.form} onSubmit={onSubmit}>
                <label className={styles.label}>
                  Nombre completo
                  <input
                    required
                    type="text"
                    placeholder="Tu nombre completo"
                    className={styles.input}
                  />
                </label>

                <label className={styles.label}>
                  Correo electrónico
                  <input
                    required
                    type="email"
                    placeholder="tu@email.com"
                    className={styles.input}
                  />
                </label>

                <label className={styles.label}>
                  Teléfono
                  <input
                    required
                    type="tel"
                    placeholder="Tu número de contacto"
                    className={styles.input}
                  />
                </label>

                <label className={styles.label}>
                  Método de pago
                  <select required className={styles.select}>
                    <option value="">Selecciona un método de pago</option>
                    <option value="transferencia">Transferencia bancaria</option>
                    <option value="efectivo">Efectivo en tienda</option>
                    <option value="tarjeta">Tarjeta de crédito/débito</option>
                  </select>
                </label>

                <label className={styles.label}>
                  Comentarios adicionales (opcional)
                  <textarea
                    rows={3}
                    className={styles.textarea}
                    placeholder="¿Alguna indicación especial?"
                  />
                </label>

                <button type="submit" className={styles.submitButton}>
                  Confirmar Reserva
                </button>

                <p className={styles.note}>
                  Al confirmar aceptas nuestros términos y condiciones.
                </p>
              </form>
            </div>

            {/* Panel derecho (solo md+) */}
            <div className={styles.rightPanel}>
              <h2 className={styles.rightHeading}>RESERVA TU LIBRO</h2>

              <div className={styles.infoBlock}>
                <h3 className={styles.infoTitle}>¿Cómo funciona?</h3>
                <p className={styles.infoText}>
                  Reserva tu ejemplar con un depósito del 30 % y asegúralo para
                  el día de lanzamiento.
                </p>
              </div>

              <div className={styles.infoBlock}>
                <h3 className={styles.infoTitle}>Beneficios</h3>
                <ul className={styles.infoList}>
                  <li>Garantiza tu ejemplar</li>
                  <li>Precio especial de preventa</li>
                  <li>Notificaciones de lanzamiento</li>
                  <li>Posible edición firmada</li>
                </ul>
              </div>

              <div className={styles.illustrationBox}>
                <img
                  src="/src/assets/img/login/pajarosfondo.png"
                  alt="Ilustración"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
