// src/components/admin/products/ProductFilters.tsx

import { useState, useEffect } from 'react';

interface FilterState {
  search: string;
  category: string;
  status: string;
  priceRange: string;
}

interface ProductFiltersProps {
  filters: FilterState;
  categories: string[];
  statuses: string[];
  onFiltersChange: (filters: FilterState) => void;
  onSearch: (searchTerm: string) => void;
  onReset: () => void;
  onCreateProduct: () => void;
  onExportCSV: () => void;
  onExportPDF: () => void;
  styles: any;
}

const priceRanges = [
  { value: "0-100", label: "$0 - $100" },
  { value: "100-500", label: "$100 - $500" },
  { value: "500-1000", label: "$500 - $1000" },
  { value: "1000+", label: "$1000+" }
];

export default function ProductFilters({
  filters,
  categories,
  statuses,
  onFiltersChange,
  onSearch,
  onReset,
  onCreateProduct,
  onExportCSV,
  onExportPDF,
  styles
}: ProductFiltersProps) {
  const [localFilters, setLocalFilters] = useState<FilterState>(filters);
  const [showExportMenu, setShowExportMenu] = useState(false);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setLocalFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = () => {
    onSearch(localFilters.search);
  };

  const handleApplyFilters = () => {
    onFiltersChange(localFilters);
  };

  const handleReset = () => {
    setLocalFilters({
      search: '',
      category: '',
      status: '',
      priceRange: ''
    });
    onReset();
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const toggleExportMenu = () => {
    setShowExportMenu(!showExportMenu);
  };

  const handleExport = (type: 'csv' | 'pdf') => {
    if (type === 'csv') {
      onExportCSV();
    } else {
      onExportPDF();
    }
    setShowExportMenu(false);
  };

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>
          <i className="bi bi-funnel me-2"></i>
          Filtros
        </h3>
        <div className={styles.cardTools}>
          <button
            type="button"
            className={`${styles.btn} ${styles.btnOutlineSecondary} ${styles.btnSm}`}
            onClick={handleReset}
            title="Resetear filtros"
          >
            <i className="bi bi-arrow-counterclockwise"></i>
          </button>
        </div>
      </div>
      
      <div className={styles.cardBody}>
        <div className={styles.filtersGrid}>
          {/* Search */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Buscar producto</label>
            <div className={styles.searchGroup}>
              <input
                type="text"
                name="search"
                value={localFilters.search}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                className={styles.formControl}
                placeholder="Buscar por nombre..."
              />
              <button
                type="button"
                className={`${styles.btn} ${styles.btnPrimary}`}
                onClick={handleSearch}
              >
                <i className="bi bi-search"></i>
              </button>
            </div>
          </div>

          {/* Category Filter */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Categoría</label>
            <select
              name="category"
              value={localFilters.category}
              onChange={handleInputChange}
              className={styles.formControl}
            >
              <option value="">Todas las categorías</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Estado</label>
            <select
              name="status"
              value={localFilters.status}
              onChange={handleInputChange}
              className={styles.formControl}
            >
              <option value="">Todos los estados</option>
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          {/* Price Range Filter */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Rango de precio</label>
            <select
              name="priceRange"
              value={localFilters.priceRange}
              onChange={handleInputChange}
              className={styles.formControl}
            >
              <option value="">Todos los precios</option>
              {priceRanges.map(range => (
                <option key={range.value} value={range.value}>{range.label}</option>
              ))}
            </select>
          </div>

          {/* Apply Filters Button */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>&nbsp;</label>
            <button
              type="button"
              className={`${styles.btn} ${styles.btnOutlinePrimary} ${styles.btnBlock}`}
              onClick={handleApplyFilters}
            >
              <i className="bi bi-check2-circle me-1"></i>
              Aplicar Filtros
            </button>
          </div>
        </div>
      </div>

      <div className={styles.cardFooter}>
        <div className={styles.cardFooterActions}>
          {/* Export Dropdown */}
          <div className={styles.dropdown} onClick={e => e.stopPropagation()}>
            <button
              type="button"
              className={`${styles.btn} ${styles.btnOutlineInfo}`}
              onClick={toggleExportMenu}
            >
              <i className="bi bi-download me-1"></i>
              Exportar
              <i className={`bi bi-chevron-${showExportMenu ? 'up' : 'down'} ms-1`}></i>
            </button>
            
            {showExportMenu && (
              <div className={styles.dropdownMenu}>
                <button
                  type="button"
                  className={styles.dropdownItem}
                  onClick={() => handleExport('csv')}
                >
                  <i className="bi bi-file-earmark-spreadsheet me-2"></i>
                  Exportar a CSV
                </button>
                <button
                  type="button"
                  className={styles.dropdownItem}
                  onClick={() => handleExport('pdf')}
                >
                  <i className="bi bi-file-earmark-pdf me-2"></i>
                  Exportar a PDF
                </button>
              </div>
            )}
          </div>

          {/* Create Product Button */}
          <button
            type="button"
            className={`${styles.btn} ${styles.btnSuccess}`}
            onClick={onCreateProduct}
          >
            <i className="bi bi-plus-circle-fill me-1"></i>
            Nuevo Producto
          </button>
        </div>
      </div>

      {/* Click outside to close dropdown */}
      {showExportMenu && (
        <div 
          className={styles.dropdownBackdrop}
          onClick={() => setShowExportMenu(false)}
        />
      )}
    </div>
  );
}