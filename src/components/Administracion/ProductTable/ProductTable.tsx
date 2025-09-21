
// components/ProductTable/ProductTable.tsx
import React from 'react';
import { $currentModal, $selectedProduct } from '../../../stores/ui/uiStore';
import type { Product } from '../../../types';
import './ProductTable.css';

interface ProductTableProps {
  products: Product[];
}

export const ProductTable: React.FC<ProductTableProps> = ({ products }) => {
  const handleAction = (action: 'view' | 'edit' | 'delete', product: Product) => {
    $selectedProduct.set(product);
    $currentModal.set(action);
  };

  const getStockClass = (stock: number) => {
    if (stock === 0) return 'stock-low';
    if (stock < 20) return 'stock-medium';
    return 'stock-high';
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Disponible': return 'badge-success';
      case 'Agotado': return 'badge-danger';
      case 'Descontinuado': return 'badge-warning';
      default: return 'badge-info';
    }
  };

  if (products.length === 0) {
    return (
      <div className="products-table-card">
        <div className="empty-state">
          <div className="empty-state-icon">📦</div>
          <h3>No hay productos disponibles</h3>
          <p>No se encontraron productos que coincidan con los filtros seleccionados.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="products-table-card">
      <div className="table-container">
        <table className="products-table">
          <thead>
            <tr>
              <th className="col-id">ID</th>
              <th className="col-image">Imagen</th>
              <th className="col-name">Nombre</th>
              <th className="col-category">Categoría</th>
              <th className="col-price">Precio</th>
              <th className="col-stock">Stock</th>
              <th className="col-status">Estado</th>
              <th className="col-date">Fecha</th>
              <th className="col-actions">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td className="col-id">{product.id}</td>
                <td className="col-image">
                  <img
                    src={`/assets/img/products/${product.image}`}
                    alt={product.name}
                    className="product-image"
                  />
                </td>
                <td className="col-name">
                  <div className="product-name">{product.name}</div>
                  {product.description && (
                    <div className="product-description">{product.description}</div>
                  )}
                </td>
                <td className="col-category">{product.category}</td>
                <td className="col-price">
                  <div className="product-price">${product.price.toFixed(2)}</div>
                </td>
                <td className="col-stock">
                  <span className={`stock-value ${getStockClass(product.stock)}`}>
                    {product.stock}
                  </span>
                </td>
                <td className="col-status">
                  <span className={`badge ${getStatusBadgeClass(product.status)}`}>
                    {product.status}
                  </span>
                </td>
                <td className="col-date">{product.created}</td>
                <td className="col-actions">
                  <div className="action-buttons">
                    <button
                      className="action-btn action-btn-view"
                      onClick={() => handleAction('view', product)}
                      title="Ver producto"
                    >
                      👁
                    </button>
                    <button
                      className="action-btn action-btn-edit"
                      onClick={() => handleAction('edit', product)}
                      title="Editar producto"
                    >
                      ✏
                    </button>
                    <button
                      className="action-btn action-btn-delete"
                      onClick={() => handleAction('delete', product)}
                      title="Eliminar producto"
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="table-footer">
        <div className="pagination-info">
          Mostrando {products.length} productos
        </div>
        <nav className="pagination">
          <div className="pagination-item disabled">
            <span className="pagination-link">‹</span>
          </div>
          <div className="pagination-item active">
            <span className="pagination-link">1</span>
          </div>
          <div className="pagination-item">
            <span className="pagination-link">2</span>
          </div>
          <div className="pagination-item">
            <span className="pagination-link">3</span>
          </div>
          <div className="pagination-item">
            <span className="pagination-link">›</span>
          </div>
        </nav>
      </div>
    </div>
  );
};
