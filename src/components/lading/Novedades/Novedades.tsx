"use client"
// File: src/components/NovedadesReactivas.tsx
import { useEffect } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';

import stylesMovil from '@/styles/Landing/Novedades/movil.module.css';
import stylesTablet from '@/styles/Landing/Novedades/tablet.module.css';
import stylesEscritorio from '@/styles/Landing/Novedades/desktop.module.css';

const newReleases = [
  {
    title: 'La Ciudad de Vapor',
    author: 'Carlos Ruiz Zafón',
    cover: '/src/assets/img/landing/poetx.png',
    price: '200 bs',
    description:'Proin lorem est, scelerisque vitae nisi viverra, sagittis rhoncus metus. Nam nisi est, congue at nulla vulputate, malesuada lacinia risus. Cras sodales varius tellus, et facilisis sapien. Pellentesque condimentum lectus urna, ut blandit purus posuere et. Nunc eleifend felis et sapien venenatis, a viverra mi congue. Aliquam quis libero commodo, hendrerit mi vitae, vestibulum eros. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec ac ante nec orci convallis lacinia. Praesent rhoncus lacus et lacus gravida, et ornare risus dictum.',
  },
  {
    title: 'Reina Roja',
    author: 'Juan Gómez-Jurado',
    cover: '/src/assets/img/landing/ojala.png',
    price: '200 bs',
    description:'congue at nulla vulputate, malesuada lacinia risus. Cras sodales varius tellus, et facilisis sapien. Pellentesque condimentum lectus urna, ut blandit purus posuere et. Nunc eleifend felis et sapien venenatis, a viverra mi congue. Aliquam quis libero commodo, hendrerit mi vitae, vestibulum eros. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec ac ante nec orci convallis lacinia. Praesent rhoncus lacus et lacus gravida, et ornare risus dictum.',
 
  },
  {
    title: 'El Italiano',
    author: 'Arturo Pérez-Reverte',
    cover: '/src/assets/img/landing/ojos.png',
    price: '200 bs',
    description:'i convallis lacinia. Praesent rhoncus lacus et lacus gravida, et ornare risus dictum.',
 
  },
  {
    title: 'Línea de Fuego',
    author: 'Arturo Pérez-Reverte',
    cover: '/src/assets/img/landing/neruda.png',
    price: '200 bs',
    description:'malesuada lacinia risus. Cras sodales varius tellus, et facilisis sapien. Pellentesque condimentum lectus urna, ut blandit purus posuere et. Nunc eleifend felis et sapien venenatis, a viverra mi congue. Aliquam quis libero commodo, hendrerit mi vitae, vestibulum eros. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec ac ante nec orci convallis lacinia. Praesent rhoncus lacus et lacus gravida, et ornare risus dictum.',
  },
];

export default function NovedadesReactivas() {
  const dispositivo = useStore(tipoDispositivo);

  const styles = 
    dispositivo === TIPOS_DISPOSITIVO.MOVIL ? stylesMovil :
    dispositivo === TIPOS_DISPOSITIVO.TABLET ? stylesTablet :
    stylesEscritorio;

  useEffect(() => {
    const cleanup = inicializarResponsividad();
    return () => cleanup?.();
  }, []);

  return (
    <section className={styles.sectionWrapper}>
      <div className={styles.container}>
        <h2 className={styles.title}>Últimas Novedades</h2>

        <div className={styles.gridWrapper}>
          <div className={styles.infoCard}>
            <div>
              <h3 className={styles.infoTitle}>Descubre Nuevos Mundos</h3>
              <div className={styles.imageWrapper}>
                <img
                  src="/src/assets/img/landing/Libros.webp"
                  alt="La Última Profecía"
                  className={styles.rotatingImage}
                />
              </div>
              <p className={styles.paragraph}>
                Explora nuestra colección de últimas novedades literarias cuidadosamente seleccionadas para los
                amantes de la lectura.
              </p>
              <p className={styles.paragraph}>
                Cada mes actualizamos nuestro catálogo con los títulos más esperados de autores nacionales e
                internacionales.
              </p>
            </div>
            <div className={styles.buttonWrapper}>
              <button className={styles.subscribeButton}>Suscríbete a novedades</button>
            </div>
          </div>

          <div className={styles.booksGrid}>
            {newReleases.map((book, index) => (
              <div key={index} className={styles.bookCard}>
                <div className={styles.imageContainer}>
                  <img
                    src={book.cover || '/placeholder.svg'}
                    alt={book.title}
                    className={styles.bookImage}
                  />
                  <div className={styles.overlay}>
                    <button className={styles.detailsButton}>Ver detalles</button>
                  </div>
                </div>
                <h3 className={styles.bookTitle}>{book.title}</h3>
                <p className={styles.bookAuthor}>{book.author}</p>
                <p className={styles.bookPrice}>{book.price}</p>
                <p className={styles.bookDescription}>{book.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.seeAllWrapper}>
          <a href="/landing/libros/novedades/" className={styles.seeAllButton}>
            Ver todas las novedades
          </a>
        </div>
      </div>
    </section>
  );
}
