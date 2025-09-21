// src/components/admin/dashboard/DashboardMain.tsx

import { useEffect, useState, useRef, useCallback } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo, anchoPantalla } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';

// Data imports
import { 
  dashboardStats, 
  recentProducts, 
  comments, 
  infoBoxes, 
  categoriesData, 
  salesChartData, 
  pieChartData,
  type DashboardStats,
  type RecentProduct,
  type Comment,
  type InfoBoxData,
  type CategoryData
} from '../../../data/admin/dashboardData';

// Styles imports
import stylesMovil from '../../../styles/admin/dashboard/DashboardMain/movil.module.css';
import stylesTablet from '../../../styles/admin/dashboard/DashboardMain/tablet.module.css';
import stylesEscritorio from '../../../styles/admin/dashboard/DashboardMain/desktop.module.css';

// Types
interface Props {
  title?: string;
  currentPage?: string;
}

declare global {
  interface Window {
    ApexCharts: any;
    Sortable: any;
  }
}

export default function DashboardMain({ title = "Panel de control", currentPage = "dashboard" }: Props) {
  const [isClient, setIsClient] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [chartsReady, setChartsReady] = useState(false);
  const [salesChart, setSalesChart] = useState<any>(null);
  const [pieChart, setPieChart] = useState<any>(null);
  const [newComment, setNewComment] = useState('');
  const [sortableInstance, setSortableInstance] = useState<any>(null);
  
  const salesChartRef = useRef<HTMLDivElement>(null);
  const pieChartRef = useRef<HTMLDivElement>(null);
  const sortableRef = useRef<HTMLDivElement>(null);
  const initTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  
  const dispositivo = useStore(tipoDispositivo);
  const ancho = useStore(anchoPantalla);

  // Determine styles based on device
  const styles = 
    dispositivo === TIPOS_DISPOSITIVO.MOVIL ? stylesMovil :
    dispositivo === TIPOS_DISPOSITIVO.TABLET ? stylesTablet :
    stylesEscritorio;

  // Initialize client state y comunicar con AdminLayout
  useEffect(() => {
    setIsClient(true);
    
    // Señalar al AdminLayout que React se está montando
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('adminDashboardComponentReady'));
    }
  }, []);

  // Initialize responsiveness
  useEffect(() => {
    if (isClient) {
      const cleanup = inicializarResponsividad();
      return () => cleanup?.();
    }
  }, [isClient]);

  // Función para esperar ApexCharts con timeout mejorado
  const waitForApexCharts = useCallback((): Promise<boolean> => {
    return new Promise<boolean>((resolve) => {
      if (window.ApexCharts) {
        resolve(true);
        return;
      }

      let attempts = 0;
      const maxAttempts = 50; // 5 segundos máximo
      
      const checkApex = () => {
        attempts++;
        if (window.ApexCharts) {
          resolve(true);
        } else if (attempts >= maxAttempts) {
          console.warn('ApexCharts not loaded after 5 seconds, proceeding without charts');
          resolve(false);
        } else {
          setTimeout(checkApex, 100);
        }
      };
      
      checkApex();
    });
  }, []);

  // Función para esperar SortableJS
  const waitForSortable = useCallback((): Promise<boolean> => {
    return new Promise<boolean>((resolve) => {
      if (window.Sortable) {
        resolve(true);
        return;
      }

      let attempts = 0;
      const maxAttempts = 30; // 3 segundos máximo
      
      const checkSortable = () => {
        attempts++;
        if (window.Sortable) {
          resolve(true);
        } else if (attempts >= maxAttempts) {
          console.warn('SortableJS not loaded after 3 seconds, proceeding without sortable');
          resolve(false);
        } else {
          setTimeout(checkSortable, 100);
        }
      };
      
      checkSortable();
    });
  }, []);

  // Initialize ApexCharts con manejo de errores mejorado
  useEffect(() => {
    if (!isClient || !salesChartRef.current || !pieChartRef.current) return;

    const initCharts = async () => {
      try {
        // Clear any existing timeout
        if (initTimeoutRef.current) {
          clearTimeout(initTimeoutRef.current);
        }

        const apexAvailable = await waitForApexCharts();
        
        if (!apexAvailable) {
          setIsLoading(false);
          setChartsReady(false);
          return;
        }

        // Sales Chart
        const salesOptions = {
          series: salesChartData.series,
          chart: {
            height: dispositivo === TIPOS_DISPOSITIVO.MOVIL ? 250 : 300,
            type: 'area',
            toolbar: { show: false },
            animations: { enabled: true, easing: 'easeinout', speed: 800 }
          },
          legend: {
            show: true,
            position: 'top'
          },
          colors: ['#007bff', '#28a745'],
          dataLabels: { enabled: false },
          stroke: { curve: 'smooth', width: 2 },
          xaxis: {
            type: 'datetime',
            categories: salesChartData.categories
          },
          tooltip: {
            x: { format: 'MMMM yyyy' }
          },
          responsive: [{
            breakpoint: 480,
            options: {
              legend: { position: 'bottom' }
            }
          }]
        };

        // Pie Chart
        const pieOptions = {
          series: pieChartData.series,
          chart: {
            type: 'pie',
            height: dispositivo === TIPOS_DISPOSITIVO.MOVIL ? 200 : 250
          },
          labels: pieChartData.labels,
          colors: pieChartData.colors,
          responsive: [{
            breakpoint: 480,
            options: {
              chart: { width: 200 },
              legend: { position: 'bottom' }
            }
          }]
        };

        // Create charts with error handling
        const salesChartInstance = new window.ApexCharts(salesChartRef.current, salesOptions);
        const pieChartInstance = new window.ApexCharts(pieChartRef.current, pieOptions);

        await Promise.all([
          salesChartInstance.render().catch((err: Error) => console.warn('Sales chart render error:', err)),
          pieChartInstance.render().catch((err: Error) => console.warn('Pie chart render error:', err))
        ]);

        setSalesChart(salesChartInstance);
        setPieChart(pieChartInstance);
        setChartsReady(true);
        setIsLoading(false);
        
        console.log('✅ Charts initialized successfully');
        
      } catch (error) {
        console.error('Error initializing charts:', error);
        setIsLoading(false);
        setChartsReady(false);
      }
    };

    // Set a fallback timeout (reducido para coordinarse con AdminLayout)
    initTimeoutRef.current = setTimeout(() => {
      console.warn('Charts initialization timeout - proceeding without charts');
      setIsLoading(false);
      setChartsReady(false);
    }, 5000); // Reducido a 5 segundos

    initCharts();

    return () => {
      if (initTimeoutRef.current) {
        clearTimeout(initTimeoutRef.current);
      }
      if (salesChart) {
        salesChart.destroy().catch((err: Error) => console.warn('Error destroying sales chart:', err));
      }
      if (pieChart) {
        pieChart.destroy().catch((err: Error) => console.warn('Error destroying pie chart:', err));
      }
    };
  }, [isClient, dispositivo, waitForApexCharts]);

  // Initialize SortableJS con manejo de errores mejorado
  useEffect(() => {
    if (!isClient || !sortableRef.current) return;

    const initSortable = async () => {
      try {
        const sortableAvailable = await waitForSortable();
        
        if (!sortableAvailable) {
          console.warn('SortableJS not available, drag & drop disabled');
          return;
        }

        const sortable = new window.Sortable(sortableRef.current, {
          group: 'shared',
          handle: `.${styles.cardHeader}`,
          animation: 150,
          ghostClass: styles.sortableGhost || 'sortable-ghost',
          chosenClass: styles.sortableChosen || 'sortable-chosen',
          dragClass: styles.sortableDrag || 'sortable-drag'
        });

        setSortableInstance(sortable);

        // Add cursor style to draggable headers
        const cardHeaders = sortableRef.current?.querySelectorAll(`.${styles.cardHeader}`);
        cardHeaders?.forEach((header: Element) => {
          (header as HTMLElement).style.cursor = 'move';
        });

        console.log('✅ SortableJS initialized successfully');

      } catch (error) {
        console.error('Error initializing sortable:', error);
      }
    };

    initSortable();

    return () => {
      if (sortableInstance) {
        try {
          sortableInstance.destroy();
        } catch (err: unknown) {
          console.warn('Error destroying sortable:', err);
        }
      }
    };
  }, [isClient, styles.cardHeader, waitForSortable]);

  // Handle comment submission
  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      // Here you would typically send to backend
      console.log('New comment:', newComment);
      setNewComment('');
    }
  };

  // Render stat box
  const renderStatBox = (stat: DashboardStats, index: number) => (
    <div 
      key={stat.id}
      className={styles.statBox}
      data-color={stat.color}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className={styles.statBoxInner}>
        <h3 className={styles.statValue}>{stat.value}</h3>
        <p className={styles.statTitle}>{stat.title}</p>
      </div>
      <svg className={styles.statIcon} fill="currentColor" viewBox="0 0 24 24">
        <path d={stat.icon} />
      </svg>
      <a href={stat.link} className={styles.statLink}>
        {stat.subtitle}
        <svg className={styles.statLinkIcon} fill="currentColor" viewBox="0 0 24 24">
          <path d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
        </svg>
      </a>
    </div>
  );

  // Render comment item
  const renderComment = (comment: Comment) => (
    <div 
      key={comment.id} 
      className={`${styles.commentItem} ${comment.isOwn ? styles.commentOwn : ''}`}
    >
      <img 
        src={comment.avatar} 
        alt={`${comment.user} avatar`}
        className={styles.commentAvatar}
        onError={(e) => {
          e.currentTarget.src = '/src/assets/img/default-avatar.png'; // Fallback image
        }}
      />
      <div className={styles.commentContent}>
        <div className={styles.commentHeader}>
          <span className={styles.commentUser}>{comment.user}</span>
          <span className={styles.commentTime}>{comment.timestamp}</span>
        </div>
        <p className={styles.commentText}>{comment.message}</p>
      </div>
    </div>
  );

  // Render product item
  const renderProduct = (product: RecentProduct) => (
    <div key={product.id} className={styles.productItem}>
      <img 
        src={product.image} 
        alt={product.name}
        className={styles.productImage}
        onError={(e) => {
          e.currentTarget.src = '/src/assets/img/default-product.png'; // Fallback image
        }}
      />
      <div className={styles.productInfo}>
        <a href="#" className={styles.productName}>
          {product.name}
        </a>
        <p className={styles.productAuthor}>{product.author}</p>
      </div>
      <span className={styles.productPrice}>${product.price}</span>
    </div>
  );

  // Render info box
  const renderInfoBox = (info: InfoBoxData) => (
    <div key={info.id} className={styles.infoBox} data-color={info.color}>
      <i className={`${info.icon} ${styles.infoBoxIcon}`}></i>
      <div className={styles.infoBoxContent}>
        <span className={styles.infoBoxText}>{info.title}</span>
        <span className={styles.infoBoxNumber}>{info.value}</span>
      </div>
    </div>
  );

  // Render category item
  const renderCategory = (category: CategoryData) => (
    <li key={category.name} className={styles.categoryItem}>
      <a href="#" className={styles.categoryLink}>
        <span>{category.name}</span>
        <span className={`${styles.categoryPercentage} ${styles[category.trend] || ''}`}>
          <i className={`bi bi-arrow-${category.trend === 'up' ? 'up' : category.trend === 'down' ? 'down' : 'left'} ${styles.categoryIcon}`}></i>
          {Math.abs(category.percentage)}%
        </span>
      </a>
    </li>
  );

  if (!isClient) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.appWrapper} data-admin-component="dashboard-main">
      <main className={styles.appMain}>
        {/* Content Header */}
        <div className={styles.appContentHeader}>
          <div className={styles.containerFluid}>
            <div className={styles.headerRow}>
              <h3 className={styles.pageTitle}>{title}</h3>
              <nav className={styles.breadcrumb}>
                <span className={styles.breadcrumbItem}>
                  <a href="#" className={styles.breadcrumbLink}>Home</a>
                </span>
                <span className={`${styles.breadcrumbItem} ${styles.breadcrumbActive}`}>
                  {title}
                </span>
              </nav>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className={styles.appContent}>
          {/* Stats Grid */}
          <div className={styles.statsGrid}>
            {dashboardStats.map((stat, index) => renderStatBox(stat, index))}
          </div>

          {/* Main Grid */}
          <div className={styles.mainGrid}>
            {/* Left Column */}
            <div className={styles.leftColumn} ref={sortableRef}>
              {/* Sales Chart */}
              <div className={`${styles.card} ${isLoading ? styles.cardLoading || 'loading' : ''}`}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.cardTitle}>Ventas y Compras por Mes</h3>
                  <div className={styles.cardTools}>
                    <button type="button" className={styles.cardToolBtn}>
                      <i className="bi bi-plus-lg"></i>
                    </button>
                    <button type="button" className={styles.cardToolBtn}>
                      <i className="bi bi-x-lg"></i>
                    </button>
                  </div>
                </div>
                <div className={styles.cardBody}>
                  {isLoading ? (
                    <div className="d-flex justify-content-center align-items-center" style={{ height: '300px' }}>
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Cargando gráfico...</span>
                      </div>
                    </div>
                  ) : (
                    <div className={styles.chartContainer} ref={salesChartRef}>
                      {!chartsReady && (
                        <div className="alert alert-info">
                          Los gráficos no están disponibles en este momento.
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Comments */}
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.cardTitle}>Comentarios</h3>
                  <div className={styles.cardTools}>
                    <span className="badge text-bg-primary">{comments.length}</span>
                    <button type="button" className={styles.cardToolBtn}>
                      <i className="bi bi-chat-text-fill"></i>
                    </button>
                  </div>
                </div>
                <div className={`${styles.cardBody} ${styles.cardBodyNoPadding || ''}`}>
                  <div className={styles.commentsContainer}>
                    {comments.map(renderComment)}
                  </div>
                </div>
                <div className={styles.cardFooter}>
                  <form onSubmit={handleCommentSubmit} className={styles.commentForm}>
                    <div className={styles.commentInputGroup}>
                      <input
                        type="text"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Escribe tu comentario..."
                        className={styles.commentInput}
                      />
                      <button type="submit" className={styles.commentSubmitBtn}>
                        Enviar
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Recent Products */}
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.cardTitle}>Productos recientemente añadidos</h3>
                  <div className={styles.cardTools}>
                    <button type="button" className={styles.cardToolBtn}>
                      <i className="bi bi-plus-lg"></i>
                    </button>
                  </div>
                </div>
                <div className={`${styles.cardBody} ${styles.cardBodyNoPadding || ''}`}>
                  <div className={styles.productList}>
                    {recentProducts.map(renderProduct)}
                  </div>
                </div>
                <div className={styles.cardFooter}>
                  <a href="#" className={styles.cardFooterLink}>
                    Ver todos los productos
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className={styles.rightColumn}>
              {/* Info Boxes */}
              {infoBoxes.map(renderInfoBox)}

              {/* Categories Chart */}
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.cardTitle}>Categorias disponibles</h3>
                  <div className={styles.cardTools}>
                    <button type="button" className={styles.cardToolBtn}>
                      <i className="bi bi-plus-lg"></i>
                    </button>
                  </div>
                </div>
                <div className={styles.cardBody}>
                  {isLoading ? (
                    <div className="d-flex justify-content-center align-items-center" style={{ height: '250px' }}>
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Cargando gráfico...</span>
                      </div>
                    </div>
                  ) : (
                    <div className={styles.pieChartContainer} ref={pieChartRef}>
                      {!chartsReady && (
                        <div className="alert alert-info">
                          Los gráficos no están disponibles en este momento.
                        </div>
                      )}
                    </div>
                  )}
                </div>
                <div className={`${styles.cardBody} ${styles.cardBodyNoPadding || ''}`}>
                  <ul className={styles.categoriesList}>
                    {categoriesData.map(renderCategory)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}