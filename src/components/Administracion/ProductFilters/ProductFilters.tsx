// components/ProductFilters/ProductFilters.tsx
import React from 'react';
import { useStore } from '@nanostores/react';
import { $filters, $categories } from '../../../stores/productos/productStore';
import { $currentModal } from '@/stores/ui/uiStore';
import { exportToCSV, exportToPDF } from '../../../utils/exportacion/export';
import './ProductFilters.css';

export const ProductFilters: React.FC = () => {
  const filters = useStore($filters);
  const categories = useStore($categories);

  const updateFilter = (key: keyof typeof filters, value: string) => {
    $filters.set({ ...filters, [key]: value });
  };

  const resetFilters = () => {
    $filters.set({ search: '', category: '', status: '', priceRange: '' });
  };

  const openCreateModal = () => {
    $currentModal.set('create');
  };

  return (
    <div className="filters-card">
      <div className="filters-header">
        <h3>Filtros</h3>
      </div>
      
      <div className="filters-body">
        <div className="filters-row">
          <div className="filter-group">
            <div className="search-input">
              <input
                type="text"
                placeholder="Buscar producto..."
                value={filters.search}
                onChange={(e) => updateFilter('search', e.target.value)}
              />
              <button className="search-btn" aria-label="Buscar">
                <i className="icon-search"></i>
              </button>
            </div>
          </div>

          <div className="filter-group">
            <select
              value={filters.category}
              onChange={(e) => updateFilter('category', e.target.value)}
            >
              <option value="">Todas las categorías</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <select
              value={filters.status}
              onChange={(e) => updateFilter('status', e.target.value)}
            >
              <option value="">Todos los estados</option>
              <option value="Disponible">Disponible</option>
              <option value="Agotado">Agotado</option>
              <option value="Descontinuado">Descontinuado</option>
            </select>
          </div>

          <div className="filter-group">
            <select
              value={filters.priceRange}
              onChange={(e) => updateFilter('priceRange', e.target.value)}
            >
              <option value="">Todos los precios</option>
              <option value="0-20">$0 - $20</option>
              <option value="20-40">$20 - $40</option>
              <option value="40-60">$40 - $60</option>
              <option value="60+">$60+</option>
            </select>
          </div>

          <div className="filter-group">
            <button className="btn btn-outline" onClick={resetFilters}>
              Limpiar Filtros
            </button>
          </div>
        </div>
      </div>

      <div className="filters-footer">
        <div className="export-buttons">
          <button className="btn btn-outline" onClick={exportToCSV}>
            <i className="icon-download"></i>
            Exportar CSV
          </button>
          <button className="btn btn-outline" onClick={exportToPDF}>
            <i className="icon-download"></i>
            Exportar PDF
          </button>
        </div>
        <button className="btn btn-primary" onClick={openCreateModal}>
          <i className="icon-plus"></i>
          Nuevo Producto
        </button>
      </div>
    </div>
  );
};

export default ProductFilters;