/* File: src/components/Footer/PieDePagina.tsx */
import { useResponsiveDevice } from '@/hooks/useResponsiveDevice'; // ✅ Usar tu hook
import { TIPOS_DISPOSITIVO } from '@/stores/responsividad/tipos';

import stylesMovil from '@/styles/Landing/Footer/movil.module.css';
import stylesTablet from '@/styles/Landing/Footer/tablet.module.css';
import stylesEscritorio from '@/styles/Landing/Footer/escritorio.module.css';

const currentYear = new Date().getFullYear();

export default function PieDePagina() {
  // ✅ CAMBIO PRINCIPAL: Usar tu hook personalizado
  const { currentDevice, isClient, getStyles } = useResponsiveDevice();
  
  // ✅ Usar la utilidad del hook para obtener estilos
  const styles = getStyles(stylesMovil, stylesTablet, stylesEscritorio);
  
  // ✅ OPCIONAL: Mostrar skeleton/loading durante hidratación
  if (!isClient) {
    // Renderizar versión del servidor (escritorio por defecto)
    return (
      <footer className={stylesEscritorio.footer}>
        <div className={stylesEscritorio.container}>
          <div className={stylesEscritorio.grid}>
            <section className={stylesEscritorio.section}>
              <h3 className={stylesEscritorio.title}>TOSIBOOKSTORE</h3>
              <p className={stylesEscritorio.text}>Tu destino literario favorito, donde cada libro cuenta una historia única.</p>
              <div className={stylesEscritorio.socialIcons}>
                <a href="#" className={stylesEscritorio.iconLink} aria-label="Facebook">
                  <svg className={stylesEscritorio.icon} viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"/>
                  </svg>
                </a>
                <a href="#" className={stylesEscritorio.iconLink} aria-label="Instagram">
                  <svg className={stylesEscritorio.icon} viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd"/>
                  </svg>
                </a>
                <a href="#" className={stylesEscritorio.iconLink} aria-label="TikTok">
                  <svg className={stylesEscritorio.icon} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.10-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                  </svg>
                </a>
              </div>
            </section>

            <section className={stylesEscritorio.section}>
              <h3 className={stylesEscritorio.title}>Explorar</h3>
              <ul className={stylesEscritorio.linkList}>
                <li><a href="#libros" className={stylesEscritorio.link}>Libros</a></li>
                <li><a href="#novedades" className={stylesEscritorio.link}>Novedades</a></li>
                <li><a href="#categorias" className={stylesEscritorio.link}>Categorías</a></li>
                <li><a href="#preventas" className={stylesEscritorio.link}>Preventas</a></li>
                <li><a href="#" className={stylesEscritorio.link}>Ofertas</a></li>
              </ul>
            </section>

            <section className={stylesEscritorio.section}>
              <h3 className={stylesEscritorio.title}>Ayuda</h3>
              <ul className={stylesEscritorio.linkList}>
                <li><a href="/landing/perfil/perfil/" className={stylesEscritorio.link}>Mi cuenta</a></li>
                <li><a href="/landing/envios/envios/" className={stylesEscritorio.link}>Envíos</a></li>
                <li><a href="/landing/devoluciones/devoluciones/" className={stylesEscritorio.link}>Devoluciones</a></li>
                <li><a href="/landing/preguntas/preguntas/" className={stylesEscritorio.link}>Preguntas frecuentes</a></li>
              </ul>
            </section>

            <section className={stylesEscritorio.section}>
              <h3 className={stylesEscritorio.title}>Contacto</h3>
              <address className={stylesEscritorio.address}>
                <p>Tel: +591 79320182</p>
                <p>Tel: +591 65269398</p>
              </address>
            </section>
          </div>

          <div className={stylesEscritorio.bottom}>
            <p>&copy; {currentYear} TOSIBOOKSTORE. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    );
  }

  // ✅ Renderizar versión hidratada con dispositivo correcto
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <section className={styles.section}>
            <h3 className={styles.title}>TOSIBOOKSTORE</h3>
            <p className={styles.text}>Tu destino literario favorito, donde cada libro cuenta una historia única.</p>
            <div className={styles.socialIcons}>
              <a href="#" className={styles.iconLink} aria-label="Facebook">
                <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"/>
                </svg>
              </a>
              <a href="#" className={styles.iconLink} aria-label="Instagram">
                <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd"/>
                </svg>
              </a>
              <a href="#" className={styles.iconLink} aria-label="TikTok">
                <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.10-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                </svg>
              </a>
            </div>
          </section>

          <section className={styles.section}>
            <h3 className={styles.title}>Explorar</h3>
            <ul className={styles.linkList}>
              <li><a href="#libros" className={styles.link}>Libros</a></li>
              <li><a href="#novedades" className={styles.link}>Novedades</a></li>
              <li><a href="#categorias" className={styles.link}>Categorías</a></li>
              <li><a href="#preventas" className={styles.link}>Preventas</a></li>
              <li><a href="#" className={styles.link}>Ofertas</a></li>
            </ul>
          </section>

          <section className={styles.section}>
            <h3 className={styles.title}>Ayuda</h3>
            <ul className={styles.linkList}>
              <li><a href="/landing/perfil/perfil/" className={styles.link}>Mi cuenta</a></li>
              <li><a href="/landing/envios/envios/" className={styles.link}>Envíos</a></li>
              <li><a href="/landing/devoluciones/devoluciones/" className={styles.link}>Devoluciones</a></li>
              <li><a href="/landing/preguntas/preguntas/" className={styles.link}>Preguntas frecuentes</a></li>
            </ul>
          </section>

          <section className={styles.section}>
            <h3 className={styles.title}>Contacto</h3>
            <address className={styles.address}>
              <p>Tel: +591 79320182</p>
              <p>Tel: +591 65269398</p>
            </address>
          </section>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {currentYear} TOSIBOOKSTORE. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}