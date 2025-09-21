// src/components/admin/products/ProductsMain.tsx - Optimizaciones TSX específicas

import { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { useStore } from '@nanostores/react';
import { tipoDispositivo, anchoPantalla } from '../../../stores/responsividad/stores';
import { TIPOS_DISPOSITIVO } from '../../../stores/responsividad/tipos';
import { inicializarResponsividad } from '../../../stores/responsividad/inicializarResponsividad';

// Data imports
import { 
  productsData, 
  categoriesOptions, 
  statusesOptions,
  type Product,
  type ProductFormData 
} from '../../../data/admin/productos/productsData';

// Styles imports
import stylesMovil from '../../../styles/Admin/Productos/movil.module.css';
import stylesTablet from '../../../styles/Admin/Productos/tablet.module.css';
import stylesEscritorio from '../../../styles/Admin/Productos/desktop.module.css';

// Components
import ProductModal from './ProductModal';
import ProductTable from './ProductTable';
import ProductFilters from './ProductFilters';
import Toast from '../comun/Toast';

// Types específicos para TSX
interface Props {
  title?: string;
  currentPage?: string;
}

interface FilterState {
  search: string;
  category: string;
  status: string;
  priceRange: string;
}

interface ToastState {
  show: boolean;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

type StylesType = typeof stylesMovil | typeof stylesTablet | typeof stylesEscritorio;

export default function ProductsMain({ title = "Gestión de Productos", currentPage = "productos" }: Props) {
  // Estados con tipado explícito
  const [isClient, setIsClient] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // Inicializar products de forma estable para evitar re-renders
  const [products, setProducts] = useState<Product[]>(() => [...productsData]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(() => [...productsData]);
  
  // Modal states con tipado explícito
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [showViewModal, setShowViewModal] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Filter state
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: '',
    status: '',
    priceRange: ''
  });
  
  // Toast state
  const [toast, setToast] = useState<ToastState>({
    show: false,
    message: '',
    type: 'success'
  });
  
  const dispositivo = useStore(tipoDispositivo);
  const ancho = useStore(anchoPantalla);

  // Memoizar styles para evitar re-cálculos
  const styles: StylesType = useMemo(() => {
    return dispositivo === TIPOS_DISPOSITIVO.MOVIL ? stylesMovil :
           dispositivo === TIPOS_DISPOSITIVO.TABLET ? stylesTablet :
           stylesEscritorio;
  }, [dispositivo]);

  // Memoizar opciones para evitar re-renders en componentes hijos
  const memoizedCategoriesOptions = useMemo(() => categoriesOptions, []);
  const memoizedStatusesOptions = useMemo(() => statusesOptions, []);

  // Initialize client state
  useEffect(() => {
    setIsClient(true);
    
    // Signal to AdminLayout that React is mounting
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('adminProductsComponentReady'));
    }
  }, []);

  // Initialize responsiveness
  useEffect(() => {
    if (isClient) {
      const cleanup = inicializarResponsividad();
      setIsLoading(false);
      return () => cleanup?.();
    }
  }, [isClient]);

  // Funciones memoizadas para evitar re-renders
  const showToast = useCallback((message: string, type: ToastState['type'] = 'success') => {
    setToast({ show: true, message, type });
  }, []);

  const hideToast = useCallback(() => {
    setToast(prev => ({ ...prev, show: false }));
  }, []);

  // Memoizar getPriceRange
  const getPriceRange = useCallback((priceFilter: string): [number | null, number | null] => {
    switch(priceFilter) {
      case '0-100': return [0, 100];
      case '100-500': return [100, 500];
      case '500-1000': return [500, 1000];
      case '1000+': return [1000, null];
      default: return [null, null];
    }
  }, []);

  // Apply filters con dependencias estables
  useEffect(() => {
    let filtered = [...products]; // Crear nueva referencia para evitar mutaciones

    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description?.toLowerCase().includes(searchTerm)
      );
    }

    // Category filter
    if (filters.category) {
      filtered = filtered.filter(product => product.category === filters.category);
    }

    // Status filter
    if (filters.status) {
      filtered = filtered.filter(product => product.status === filters.status);
    }

    // Price range filter
    if (filters.priceRange) {
      const [min, max] = getPriceRange(filters.priceRange);
      filtered = filtered.filter(product => {
        const price = product.price;
        return (min === null || price >= min) && (max === null || price <= max);
      });
    }

    setFilteredProducts(filtered);
  }, [filters, products, getPriceRange]);

  // Handlers memoizados para evitar re-renders del ProductTable
  const handleViewProduct = useCallback((product: Product) => {
    setSelectedProduct(product);
    setShowViewModal(true);
  }, []);

  const handleEditProduct = useCallback((product: Product) => {
    setSelectedProduct(product);
    setShowEditModal(true);
  }, []);

  const handleDeleteClick = useCallback((product: Product) => {
    setSelectedProduct(product);
    setShowDeleteModal(true);
  }, []);

  // Otros handlers memoizados
  const handleFiltersChange = useCallback((newFilters: FilterState) => {
    setFilters(newFilters);
    showToast('Filtros aplicados', 'info');
  }, [showToast]);

  const handleSearch = useCallback((searchTerm: string) => {
    setFilters(prev => ({ ...prev, search: searchTerm }));
    if (searchTerm) {
      showToast(`Búsqueda: "${searchTerm}"`, 'info');
    }
  }, [showToast]);

  const handleResetFilters = useCallback(() => {
    setFilters({
      search: '',
      category: '',
      status: '',
      priceRange: ''
    });
    showToast('Filtros reseteados', 'info');
  }, [showToast]);

  // CRUD Operations memoizadas
  const handleCreateProduct = useCallback((productData: ProductFormData) => {
    const newProduct: Product = {
      ...productData,
      id: Math.max(...products.map(p => p.id)) + 1,
      created: new Date().toISOString().split('T')[0],
      image: productData.image || 'placeholder.jpg'
    };

    setProducts(prev => [...prev, newProduct]);
    setShowCreateModal(false);
    showToast('Producto creado exitosamente');
  }, [products, showToast]);

  const handleUpdateProduct = useCallback((productData: ProductFormData) => {
    if (!selectedProduct) return;

    const updatedProduct: Product = {
      ...selectedProduct,
      ...productData
    };

    setProducts(prev => prev.map(p => 
      p.id === selectedProduct.id ? updatedProduct : p
    ));
    setShowEditModal(false);
    setSelectedProduct(null);
    showToast('Producto actualizado exitosamente');
  }, [selectedProduct, showToast]);

  const handleDeleteProduct = useCallback(() => {
    if (!selectedProduct) return;

    setProducts(prev => prev.filter(p => p.id !== selectedProduct.id));
    setShowDeleteModal(false);
    setSelectedProduct(null);
    showToast('Producto eliminado exitosamente');
  }, [selectedProduct, showToast]);

  // Handlers de modales memoizados
  const handleEditFromView = useCallback(() => {
    setShowViewModal(false);
    setShowEditModal(true);
  }, []);

  const handleCloseCreateModal = useCallback(() => {
    setShowCreateModal(false);
  }, []);

  const handleCloseEditModal = useCallback(() => {
    setShowEditModal(false);
    setSelectedProduct(null);
  }, []);

  const handleCloseViewModal = useCallback(() => {
    setShowViewModal(false);
    setSelectedProduct(null);
  }, []);

  const handleCloseDeleteModal = useCallback(() => {
    setShowDeleteModal(false);
    setSelectedProduct(null);
  }, []);

  // Export functions memoizadas
  const handleExportCSV = useCallback(() => {
    const headers = 'ID,Nombre,Categoría,Precio,Stock,Estado,Fecha\n';
    const csvContent = filteredProducts.map(product => 
      `${product.id},"${product.name}",${product.category},${product.price},${product.stock},${product.status},${product.created}`
    ).join('\n');

    const blob = new Blob([headers + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `productos_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url); // Limpiar memoria
    
    showToast('Exportación CSV completada');
  }, [filteredProducts, showToast]);

  const handleExportPDF = useCallback(() => {
    showToast('Generando PDF...', 'info');
    // Simulate PDF generation
    setTimeout(() => {
      showToast('Exportación PDF completada');
    }, 1000);
  }, [showToast]);

  const handleCreateProductClick = useCallback(() => {
    setShowCreateModal(true);
  }, []);

  // Early return si no está en cliente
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
    <div className={styles.appWrapper} data-admin-component="products-main">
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
                <span className={styles.breadcrumbItem}>
                  <a href="#" className={styles.breadcrumbLink}>Productos</a>
                </span>
                <span className={`${styles.breadcrumbItem} ${styles.breadcrumbActive}`}>
                  Lista de productos
                </span>
              </nav>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className={styles.appContent}>
          <div className={styles.containerFluid}>
            
            {/* Filters Card */}
            <ProductFilters
              filters={filters}
              categories={memoizedCategoriesOptions}
              statuses={memoizedStatusesOptions}
              onFiltersChange={handleFiltersChange}
              onSearch={handleSearch}
              onReset={handleResetFilters}
              onCreateProduct={handleCreateProductClick}
              onExportCSV={handleExportCSV}
              onExportPDF={handleExportPDF}
              styles={styles}
            />

            {/* Products Table Card */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>Lista de Productos</h3>
                <div className={styles.cardTools}>
                  <span className="badge text-bg-primary">
                    {filteredProducts.length} producto{filteredProducts.length !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
              
              <ProductTable
                products={filteredProducts}
                onView={handleViewProduct}
                onEdit={handleEditProduct}
                onDelete={handleDeleteClick}
                isLoading={isLoading}
                styles={styles}
              />

              {/* Pagination */}
              <div className={styles.cardFooter}>
                <nav className={styles.pagination}>
                  <ul className={styles.paginationList}>
                    <li className={styles.paginationItem}>
                      <a className={styles.paginationLink} href="#">&laquo;</a>
                    </li>
                    <li className={`${styles.paginationItem} ${styles.paginationActive}`}>
                      <a className={styles.paginationLink} href="#">1</a>
                    </li>
                    <li className={styles.paginationItem}>
                      <a className={styles.paginationLink} href="#">2</a>
                    </li>
                    <li className={styles.paginationItem}>
                      <a className={styles.paginationLink} href="#">3</a>
                    </li>
                    <li className={styles.paginationItem}>
                      <a className={styles.paginationLink} href="#">&raquo;</a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Modals con handlers memoizados */}
      {showCreateModal && (
        <ProductModal
          type="create"
          categories={memoizedCategoriesOptions}
          statuses={memoizedStatusesOptions}
          onSave={handleCreateProduct}
          onCancel={handleCloseCreateModal}
          styles={styles}
        />
      )}

      {showEditModal && selectedProduct && (
        <ProductModal
          type="edit"
          product={selectedProduct}
          categories={memoizedCategoriesOptions}
          statuses={memoizedStatusesOptions}
          onSave={handleUpdateProduct}
          onCancel={handleCloseEditModal}
          styles={styles}
        />
      )}

      {showViewModal && selectedProduct && (
        <ProductModal
          type="view"
          product={selectedProduct}
          onEdit={handleEditFromView}
          onCancel={handleCloseViewModal}
          styles={styles}
        />
      )}

      {showDeleteModal && selectedProduct && (
        <ProductModal
          type="delete"
          product={selectedProduct}
          onConfirm={handleDeleteProduct}
          onCancel={handleCloseDeleteModal}
          styles={styles}
        />
      )}

      {/* Toast Notification */}
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={hideToast}
          styles={styles}
        />
      )}
    </div>
  );
}