import { useStore } from '@nanostores/react';
import { useState, useEffect } from 'react';
import { tipoDispositivo } from '@/stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '@/stores/responsividad/tipos';

import stylesMovil from '@/styles/Landing/Contactos/mobile.module.css';
import stylesTablet from '@/styles/Landing/Contactos/tablet.module.css';
import stylesEscritorio from '@/styles/Landing/Contactos/desktop.module.css';

export default function Contactos() {
  const dispositivo = useStore(tipoDispositivo);
  const [isClient, setIsClient] = useState(false);

  // Elegimos el módulo css adecuado
  const styles =
    dispositivo === TIPOS_DISPOSITIVO.MOVIL
      ? stylesMovil
      : dispositivo === TIPOS_DISPOSITIVO.TABLET
      ? stylesTablet
      : stylesEscritorio;

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Renderizado inicial del servidor con estilos por defecto
  if (!isClient) {
    return (
      <section className={stylesEscritorio.section}>
        <div className={stylesEscritorio.background}>
          <img
            src="/src/assets/img/landing/fondoPrin.jpg"
            alt="Fondo de suscripción"
            className={stylesEscritorio.image}
          />
          <div className={stylesEscritorio.overlay}></div>
        </div>
        <div className={stylesEscritorio.container}>
          <h2 className={stylesEscritorio.title}>
            Mantente al día con nuestras novedades
          </h2>
          <p className={stylesEscritorio.text}>
            Suscríbete a nuestro boletín y recibe información sobre nuevos
            lanzamientos, eventos literarios y ofertas exclusivas.
          </p>
          <form className={stylesEscritorio.form} onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Tu correo electrónico"
              required
              className={stylesEscritorio.input}
            />
            <button type="submit" className={stylesEscritorio.button}>
              Suscribirme
            </button>
          </form>
        </div>
      </section>
    );
  }

  // Renderizado del cliente con estilos responsivos
  return (
    <section className={styles.section} suppressHydrationWarning>
      <div className={styles.background}>
        <img
          src="/src/assets/img/landing/fondoPrin.jpg"
          alt="Fondo de suscripción"
          className={styles.image}
        />
        <div className={styles.overlay}></div>
      </div>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Mantente al día con nuestras novedades
        </h2>
        <p className={styles.text}>
          Suscríbete a nuestro boletín y recibe información sobre nuevos
          lanzamientos, eventos literarios y ofertas exclusivas.
        </p>
        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Tu correo electrónico"
            required
            className={styles.input}
          />
          <button type="submit" className={styles.button}>
            Suscribirme
          </button>
        </form>
      </div>
    </section>
  );
}