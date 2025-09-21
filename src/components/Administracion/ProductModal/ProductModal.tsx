// components/ProductModal/ProductModal.tsx
import React, { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react';
import { $categories, productAPI } from '../../../stores/productos/productStore';
import { $currentModal, $selectedProduct,} from '../../../stores/ui/uiStore';
import { notificationAPI } from '../../../stores/notificaciones/notificationStore';
import type { Product } from '../../../types/index';

interface ProductModalProps {
  isOpen: boolean;
  mode: 'create' | 'edit' | 'view' | 'delete';
  product?: Product | null;
}

export const ProductModal: React.FC<ProductModalProps> = ({ isOpen, mode, product }) => {
  const categories = useStore($categories);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: 0,
    stock: 0,
    status: 'Disponible' as Product['status'],
    description: '',
    featured: false,
    image: 'placeholder.jpg'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product && (mode === 'edit' || mode === 'view')) {
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price,
        stock: product.stock,
        status: product.status,
        description: product.description || '',
        featured: product.featured,
        image: product.image
      });
    } else if (mode === 'create') {
      setFormData({
        name: '',
        category: '',
        price: 0,
        stock: 0,
        status: 'Disponible',
        description: '',
        featured: false,
        image: 'placeholder.jpg'
      });
    }
  }, [product, mode]);

  const closeModal = () => {
    $currentModal.set(null);
    $selectedProduct.set(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
              type === 'number' ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (mode === 'create') {
        await productAPI.createProduct({
          ...formData,
          created: new Date().toISOString().split('T')[0]
        });
        notificationAPI.show('Producto creado exitosamente', 'success');
      } else if (mode === 'edit' && product) {
        await productAPI.updateProduct({
          ...formData,
          id: product.id,
          created: product.created
        });
        notificationAPI.show('Producto actualizado exitosamente', 'success');
      }
      closeModal();
    } catch (error) {
      notificationAPI.show('Error al guardar producto', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!product) return;
    
    setLoading(true);
    try {
      await productAPI.deleteProduct(product.id);
      notificationAPI.show('Producto eliminado exitosamente', 'success');
      closeModal();
    } catch (error) {
      notificationAPI.show('Error al eliminar producto', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const getModalTitle = () => {
    switch (mode) {
      case 'create': return 'Crear Nuevo Producto';
      case 'edit': return 'Editar Producto';
      case 'view': return 'Detalles del Producto';
      case 'delete': return 'Confirmar Eliminación';
      default: return 'Producto';
    }
  };

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className={`modal ${mode === 'delete' ? 'modal-delete' : ''}`} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{getModalTitle()}</h2>
          <button className="modal-close" onClick={closeModal}>×</button>
        </div>

        {mode === 'delete' ? (
          <>
            <div className="modal-body">
              <p>¿Está seguro que desea eliminar el producto <strong>{product?.name}</strong>?</p>
              <div className="delete-warning">
                <span className="delete-warning-icon">⚠️</span>
                Esta acción no se puede deshacer.
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={closeModal} disabled={loading}>
                Cancelar
              </button>
              <button className="btn btn-danger" onClick={handleDelete} disabled={loading}>
                {loading ? 'Eliminando...' : 'Eliminar'}
              </button>
            </div>
          </>
        ) : mode === 'view' ? (
          <>
            <div className="modal-body">
              <div className="form-row">
                <div style={{ gridColumn: '1 / -1' }}>
                  <div className="image-preview">
                    <img 
                      src={`/assets/img/products/${product?.image || 'placeholder.jpg'}`} 
                      alt={product?.name} 
                    />
                  </div>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Nombre:</label>
                  <p><strong>{product?.name}</strong></p>
                </div>
                <div className="form-group">
                  <label className="form-label">Categoría:</label>
                  <p>{product?.category}</p>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Precio:</label>
                  <p><strong>${product?.price?.toFixed(2)}</strong></p>
                </div>
                <div className="form-group">
                  <label className="form-label">Stock:</label>
                  <p>{product?.stock} unidades</p>
                </div>
              </div>
              
              <div className="form-group">
                <label className="form-label">Descripción:</label>
                <p>{product?.description || 'Sin descripción disponible'}</p>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={closeModal}>Cerrar</button>
              <button className="btn btn-warning" onClick={() => $currentModal.set('edit')}>
                Editar
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label required">Nombre del producto</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Ingrese nombre del producto"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label required">Categoría</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Seleccionar categoría</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label required">Estado</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Disponible">Disponible</option>
                    <option value="Agotado">Agotado</option>
                    <option value="Descontinuado">Descontinuado</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label required">Precio</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    step="0.01"
                    min="0"
                    required
                    placeholder="0.00"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label required">Stock</label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    min="0"
                    required
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Descripción</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Descripción del producto"
                />
              </div>

              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="featured"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleInputChange}
                />
                <label htmlFor="featured">Producto destacado</label>
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-outline" onClick={closeModal} disabled={loading}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-success" disabled={loading}>
                {loading ? 'Guardando...' : mode === 'create' ? 'Crear' : 'Actualizar'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};