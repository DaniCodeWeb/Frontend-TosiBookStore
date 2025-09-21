import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';

import stylesMovil from '../../styles/Landing/Devoluciones/movil.module.css';
import stylesTablet from '../../styles/Landing/Devoluciones/tablet.module.css';
import stylesEscritorio from '../../styles/Landing/Devoluciones/escritorio.module.css';

interface ReturnMethod {
  method: string;
  timeframe: string;
  cost: string;
}

interface ReturnsInfo {
  title: string;
  description: string;
  returnPeriod: number;
  conditions: string[];
  returnMethods: ReturnMethod[];
}

interface Props {
  returnsInfo: ReturnsInfo;
}

export default function ReturnsComponent({ returnsInfo }: Props) {
  const dispositivo = useStore(tipoDispositivo);

  const styles = 
    dispositivo === TIPOS_DISPOSITIVO.MOVIL ? stylesMovil :
    dispositivo === TIPOS_DISPOSITIVO.TABLET ? stylesTablet :
    stylesEscritorio;

  useEffect(() => {
    const cleanup = inicializarResponsividad();
    return () => cleanup?.();
  }, []);

  const renderCheckIcon = () => (
    <svg 
      className={styles.checkIcon} 
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor"
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth="2" 
        d="M5 13l4 4L19 7"
      />
    </svg>
  );

  const renderStepIcon = (iconPath: string) => (
    <svg 
      className={styles.stepIcon} 
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor"
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth="2" 
        d={iconPath} 
      />
    </svg>
  );

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h1 className={styles.title}>{returnsInfo.title}</h1>

        {/* Card principal de devoluciones */}
        <div className={styles.mainCard}>
          <div className={styles.cardLayout}>
            {/* Imagen de devoluciones */}
            <div className={styles.imageContainer}>
              <img
                src="/src/assets/img/landing/returns.png"
                alt="Devoluciones y cambios"
                className={styles.image}
              />
            </div>

            {/* Contenido de devoluciones */}
            <div className={styles.contentContainer}>
              <div className={styles.headerSection}>
                <div className={styles.badge}>
                  {returnsInfo.returnPeriod} días de garantía
                </div>
                <h2 className={styles.subtitle}>Cambios y Devoluciones</h2>
                <p className={styles.description}>{returnsInfo.description}</p>
              </div>

              <div className={styles.conditionsSection}>
                <h3 className={styles.sectionTitle}>Condiciones</h3>
                <ul className={styles.conditionsList}>
                  {returnsInfo.conditions.map((condition, index) => (
                    <li key={index} className={styles.conditionItem}>
                      {renderCheckIcon()}
                      <span className={styles.conditionText}>{condition}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.methodsSection}>
                <h3 className={styles.sectionTitle}>Métodos de Devolución</h3>
                <div className={styles.methodsTable}>
                  <div className={styles.tableHeader}>
                    <div className={styles.tableHeaderCell}>Método</div>
                    <div className={styles.tableHeaderCell}>Tiempo de procesamiento</div>
                    <div className={styles.tableHeaderCell}>Costo</div>
                  </div>
                  {returnsInfo.returnMethods.map((method, index) => (
                    <div 
                      key={index} 
                      className={`${styles.tableRow} ${index % 2 === 0 ? styles.tableRowEven : styles.tableRowOdd}`}
                    >
                      <div className={styles.tableCell}>{method.method}</div>
                      <div className={styles.tableCell}>{method.timeframe}</div>
                      <div className={styles.tableCell}>{method.cost}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pasos para hacer una devolución */}
        <div className={styles.stepsSection}>
          <h2 className={styles.stepsTitle}>¿Cómo hacer una devolución?</h2>
          <div className={styles.stepsContainer}>
            <div className={styles.stepsGrid}>
              <div className={styles.stepCard}>
                <div className={styles.stepIconContainer}>
                  {renderStepIcon("M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z")}
                </div>
                <h3 className={styles.stepTitle}>1. Contáctanos</h3>
                <p className={styles.stepDescription}>
                  Envía un email a soporte@tienda.com con tu número de pedido y motivo de devolución
                </p>
              </div>

              <div className={styles.stepCard}>
                <div className={styles.stepIconContainer}>
                  {renderStepIcon("M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z")}
                </div>
                <h3 className={styles.stepTitle}>2. Aprobación</h3>
                <p className={styles.stepDescription}>
                  Recibirás un email con la confirmación y las instrucciones para proceder
                </p>
              </div>

              <div className={styles.stepCard}>
                <div className={styles.stepIconContainer}>
                  {renderStepIcon("M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z")}
                </div>
                <h3 className={styles.stepTitle}>3. Reembolso</h3>
                <p className={styles.stepDescription}>
                  Una vez recibido y verificado el producto, procesaremos tu reembolso
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}