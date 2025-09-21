// CategoriasDestacadas.tsx - CORREGIDO
import { useResponsiveDevice } from '@/hooks/useResponsiveDevice'; // ✅ Usar tu hook

import stylesMovil from '@/styles/Landing/Categoria/mobile.module.css';
import stylesTablet from '@/styles/Landing/Categoria/tablet.module.css';
import stylesEscritorio from '@/styles/Landing/Categoria/desktop.module.css';

const featuredCategories = [
  {
    title: "Comics",
    slug: "comics",
    description: "Descubre las últimas tendencias en literatura actual",
    image: "src/assets/img/landing/comic.jpeg",
  },
  {
    title: "Poesía",
    slug: "poesia",
    description: "Sumérgete en versos que transforman el alma",
    image: "src/assets/img/landing/Poesia.png",
  },
  {
    title: "Infantiles",
    slug: "infantiles",
    description: "Obras que han resistido el paso del tiempo",
    image: "src/assets/img/landing/infantiles.png",
  },
];

export default function CategoriasDestacadas() {
  // ✅ CAMBIO PRINCIPAL: Usar tu hook personalizado
  const { getStyles } = useResponsiveDevice();
  
  // ✅ Usar la utilidad del hook para obtener estilos
  const styles = getStyles(stylesMovil, stylesTablet, stylesEscritorio);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Categorías Destacadas</h2>

        <div className={styles.grid}>
          {featuredCategories.map((category) => (
            <div key={category.slug} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={`Categoría: ${category.title}`}
                  className={styles.image}
                />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{category.title}</h3>
                <p className={styles.cardText}>{category.description}</p>
                <div className={styles.linkWrapper}>
                  <a
                    href={`/categoriasP/${category.slug}`}
                    className={styles.link}
                  >
                    Explorar →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.bottomCtaWrapper}>
          <a
            href="/landing/categorias/categorias/"
            className={styles.bottomCta}
          >
            Ver todas las categorías
          </a>
        </div>
      </div>
    </section>
  );
}