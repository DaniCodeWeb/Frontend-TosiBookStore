"use client"
import React, { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';

import stylesMovil from '@/styles/Landing/Testimonios/movil.module.css';
import stylesTablet from '@/styles/Landing/Testimonios/tablet.module.css';
import stylesEscritorio from '@/styles/Landing/Testimonios/desktop.module.css';

interface Testimonial {
  name: string;
  text: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Laura Martínez",
    text: "TOSIBOOKSTORE se ha convertido en mi librería favorita. Siempre encuentro joyas literarias que no están en otros lugares.",
    avatar: "/src/assets/img/landing/per2.jpg"
  },
  {
    name: "Carlos Rodríguez",
    text: "El servicio es excelente y la selección de libros es impresionante. Recomiendo totalmente esta librería a todos los amantes de la lectura.",
    avatar: "/src/assets/img/landing/pers1.jpg"
  },
  {
    name: "María González",
    text: "Me encanta la sección de novedades, siempre está actualizada con los últimos lanzamientos. ¡No puedo dejar de comprar!",
    avatar: "/src/assets/img/landing/per3.jpg"
  }
];

export default function Testimonials() {
  const dispositivo = useStore(tipoDispositivo);
  const [isClient, setIsClient] = useState(false);

  const styles = 
    dispositivo === TIPOS_DISPOSITIVO.MOVIL ? stylesMovil :
    dispositivo === TIPOS_DISPOSITIVO.TABLET ? stylesTablet :
    stylesEscritorio;

  useEffect(() => {
    setIsClient(true);
    const cleanup = inicializarResponsividad();
    return () => cleanup?.();
  }, []);

  // Renderizado inicial del servidor con estilos por defecto
  if (!isClient) {
    return (
      <section className={stylesEscritorio.sectionWrapper}>
        <div className={stylesEscritorio.container}>
          <h2 className={stylesEscritorio.title}>
            Lo que dicen nuestros lectores
          </h2>
          <div className={stylesEscritorio.testimonialsGrid}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className={stylesEscritorio.testimonialCard}>
                <div className={stylesEscritorio.testimonialHeader}>
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className={stylesEscritorio.avatar}
                  />
                  <h3 className={stylesEscritorio.testimonialName}>
                    {testimonial.name}
                  </h3>
                </div>
                <p className={stylesEscritorio.testimonialText}>
                  "{testimonial.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Renderizado del cliente con estilos responsivos
  return (
    <section className={styles.sectionWrapper} suppressHydrationWarning>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Lo que dicen nuestros lectores
        </h2>
        <div className={styles.testimonialsGrid}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className={styles.testimonialCard}>
              <div className={styles.testimonialHeader}>
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className={styles.avatar}
                />
                <h3 className={styles.testimonialName}>
                  {testimonial.name}
                </h3>
              </div>
              <p className={styles.testimonialText}>
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}