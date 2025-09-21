// src/components/admin/products/ProductModal.tsx

import { useState, useEffect, useRef } from 'react';
import type { Product, ProductFormData } from '../../../data/admin/productos/productsData';

interface ProductModalProps {
  type: 'create' | 'edit' | 'view' | 'delete';
  product?: Product;
  categories?: string[];
  statuses?: string[];
  onSave?: (data: ProductFormData) => void;
  onConfirm?: () => void;
  onEdit?: () => void;
  onCancel: () => void;
  styles: any;
}

export default function ProductModal({
  type,
  product,
  categories = [],
  statuses = [],
  onSave,
  onConfirm,
  onEdit,
  onCancel,
  styles
}: ProductModalProps) {
  const [formData, setFormData] = useState<ProductFormData>({
    name: product?.name || '',
    category: product?.category || '',
    price: product?.price || 0,
    stock: product?.stock || 0,
    status: product?.status || 'Disponible',
    description: product?.description || '',
    featured: product?.featured || false,
    image: product?.image || ''
  });

  const [imagePreview, setImagePreview] = useState<string>('');
  const [keepCurrentImage, setKeepCurrentImage] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (product?.image) {
      setImagePreview(`/assets/img/products/${product.image}`);
    } else {
      setImagePreview('/assets/img/products/placeholder.jpg');
    }
  }, [product]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setFormData(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }

    // Auto-update status based on stock
    if (name === 'stock') {
      const stockValue = parseInt(value);
      if (stockValue === 0 && formData.status !== 'Agotado') {
        setFormData(prev => ({ ...prev, status: 'Agotado' }));
      } else if (stockValue > 0 && formData.status === 'Agotado') {
        setFormData(prev => ({ ...prev, status: 'Disponible' }));
      }
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setKeepCurrentImage(false);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleKeepCurrentImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setKeepCurrentImage(checked);
    
    if (checked) {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      if (product?.image) {
        setImagePreview(`/assets/img/products/${product.image}`);
      }
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es obligatorio';
    }

    if (!formData.category) {
      newErrors.category = 'La categoría es obligatoria';
    }

    if (formData.price < 0) {
      newErrors.price = 'El precio no puede ser negativo';
    }

    if (formData.stock < 0) {
      newErrors.stock = 'El stock no puede ser negativo';
    }

    if (!formData.status) {
      newErrors.status = 'El estado es obligatorio';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (type === 'delete') {
      onConfirm?.();
      return;
    }

    if (!validateForm()) {
      return;
    }

    // Handle image logic
    let finalFormData = { ...formData };
    if (type === 'edit') {
      if (keepCurrentImage) {
        finalFormData.image = product?.image;
      } else if (fileInputRef.current?.files?.[0]) {
        // In a real app, you'd upload the file and get the filename
        finalFormData.image = 'new_image.jpg';
      }
    } else if (type === 'create') {
      if (fileInputRef.current?.files?.[0]) {
        finalFormData.image = 'new_image.jpg';
      } else {
        finalFormData.image = 'placeholder.jpg';
      }
    }

    onSave?.(finalFormData);
  };

  const getModalTitle = () => {
    switch (type) {
      case 'create': return 'Crear Nuevo Producto';
      case 'edit': return 'Editar Producto';
      case 'view': return 'Detalles del Producto';
      case 'delete': return 'Confirmar Eliminación';
      default: return '';
    }
  };

  const formatPrice = (price: number) => {
    return `$${price.toFixed(2)}`;
  };

  return (
    <div className={styles.modalOverlay} onClick={onCancel}>
      <div 
        className={`${styles.modal} ${type === 'delete' ? styles.modalSmall : styles.modalLarge}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`${styles.modalHeader} ${type === 'delete' ? styles.modalHeaderDanger : ''}`}>
          <h5 className={styles.modalTitle}>{getModalTitle()}</h5>
          <button type="button" className={styles.modalClose} onClick={onCancel}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <div className={styles.modalBody}>
          {type === 'view' ? (
            // View Mode
            <div className={styles.productView}>
              <div className={styles.productViewImage}>
                <img 
                  src={imagePreview} 
                  alt={product?.name}
                  className={styles.productImage}
                  onError={(e) => {
                    e.currentTarget.src = '/assets/img/products/placeholder.jpg';
                  }}
                />
                <div className={styles.productStatus}>
                  <span className={`${styles.badge} ${styles[`badge${product?.status === 'Disponible' ? 'Success' : product?.status === 'Agotado' ? 'Danger' : 'Secondary'}`]}`}>
                    {product?.status}
                  </span>
                </div>
              </div>
              
              <div className={styles.productViewInfo}>
                <h3 className={styles.productName}>{product?.name}</h3>
                <p className={styles.productCategory}>Categoría: {product?.category}</p>
                
                <div className={styles.productPriceStock}>
                  <div className={styles.productPrice}>
                    <h4>{formatPrice(product?.price || 0)}</h4>
                  </div>
                  <div className={styles.productStock}>
                    <span>Stock: {product?.stock} unidades</span>
                  </div>
                </div>

                {product?.description && (
                  <div className={styles.productDescription}>
                    <h5>Descripción:</h5>
                    <p>{product.description}</p>
                  </div>
                )}

                <div className={styles.productMeta}>
                  <p>Creado: {product?.created}</p>
                  <p>ID: {product?.id}</p>
                  {product?.featured && (
                    <p><i className="bi bi-star-fill text-warning"></i> Producto destacado</p>
                  )}
                </div>
              </div>
            </div>
          ) : type === 'delete' ? (
            // Delete Mode
            <div className={styles.deleteConfirmation}>
              <div className={styles.deleteIcon}>
                <i className="bi bi-exclamation-triangle-fill text-danger"></i>
              </div>
              <p>¿Está seguro que desea eliminar el producto <strong>{product?.name}</strong>?</p>
              <p className={styles.deleteWarning}>Esta acción no se puede deshacer.</p>
            </div>
          ) : (
            // Create/Edit Form
            <form onSubmit={handleSubmit} className={styles.productForm}>
              <div className={styles.formRow}>
                <div className={styles.formLeft}>
                  {/* Product Name */}
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Nombre del producto</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`${styles.formControl} ${errors.name ? styles.formControlError : ''}`}
                      placeholder="Ingrese nombre del producto"
                      required
                    />
                    {errors.name && <div className={styles.errorMessage}>{errors.name}</div>}
                  </div>

                  {/* Category and Status Row */}
                  <div className={styles.formRow}>
                    <div className={styles.formCol}>
                      <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Categoría</label>
                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          className={`${styles.formControl} ${errors.category ? styles.formControlError : ''}`}
                          required
                        >
                          <option value="">Seleccionar categoría</option>
                          {categories.map(category => (
                            <option key={category} value={category}>{category}</option>
                          ))}
                        </select>
                        {errors.category && <div className={styles.errorMessage}>{errors.category}</div>}
                      </div>
                    </div>
                    
                    <div className={styles.formCol}>
                      <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Estado</label>
                        <select
                          name="status"
                          value={formData.status}
                          onChange={handleInputChange}
                          className={`${styles.formControl} ${errors.status ? styles.formControlError : ''}`}
                          required
                        >
                          {statuses.map(status => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                        {errors.status && <div className={styles.errorMessage}>{errors.status}</div>}
                      </div>
                    </div>
                  </div>

                  {/* Price and Stock Row */}
                  <div className={styles.formRow}>
                    <div className={styles.formCol}>
                      <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Precio</label>
                        <div className={styles.inputGroup}>
                          <span className={styles.inputGroupText}>$</span>
                          <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleInputChange}
                            className={`${styles.formControl} ${errors.price ? styles.formControlError : ''}`}
                            placeholder="0.00"
                            step="0.01"
                            min="0"
                            required
                          />
                        </div>
                        {errors.price && <div className={styles.errorMessage}>{errors.price}</div>}
                      </div>
                    </div>
                    
                    <div className={styles.formCol}>
                      <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Stock</label>
                        <input
                          type="number"
                          name="stock"
                          value={formData.stock}
                          onChange={handleInputChange}
                          className={`${styles.formControl} ${errors.stock ? styles.formControlError : ''}`}
                          placeholder="0"
                          min="0"
                          required
                        />
                        {errors.stock && <div className={styles.errorMessage}>{errors.stock}</div>}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Descripción</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      className={styles.formControl}
                      rows={3}
                      placeholder="Descripción del producto"
                    />
                  </div>
                </div>

                <div className={styles.formRight}>
                  {/* Image Upload */}
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Imagen del producto</label>
                    <div className={styles.imagePreviewContainer}>
                      <img
                        src={imagePreview}
                        alt="Vista previa"
                        className={styles.imagePreview}
                        onError={(e) => {
                          e.currentTarget.src = '/assets/img/products/placeholder.jpg';
                        }}
                      />
                    </div>
                    
                    <input
                      ref={fileInputRef}
                      type="file"
                      className={styles.formControl}
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                    
                    <div className={styles.formText}>
                      Formatos permitidos: JPG, PNG. Máx: 2MB
                    </div>

                    {type === 'edit' && (
                      <div className={styles.checkboxGroup}>
                        <input
                          type="checkbox"
                          id="keepCurrentImage"
                          checked={keepCurrentImage}
                          onChange={handleKeepCurrentImageChange}
                          className={styles.checkbox}
                        />
                        <label htmlFor="keepCurrentImage" className={styles.checkboxLabel}>
                          Mantener imagen actual
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Featured Product */}
                  <div className={styles.switchGroup}>
                    <input
                      type="checkbox"
                      id="productFeatured"
                      name="featured"
                      checked={formData.featured}
                      onChange={handleInputChange}
                      className={styles.switch}
                    />
                    <label htmlFor="productFeatured" className={styles.switchLabel}>
                      Producto destacado
                    </label>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>

        <div className={styles.modalFooter}>
          {type === 'view' ? (
            <>
              <button type="button" className={styles.btnSecondary} onClick={onCancel}>
                Cerrar
              </button>
              <button type="button" className={styles.btnWarning} onClick={onEdit}>
                Editar
              </button>
            </>
          ) : type === 'delete' ? (
            <>
              <button type="button" className={styles.btnSecondary} onClick={onCancel}>
                Cancelar
              </button>
              <button type="button" className={styles.btnDanger} onClick={handleSubmit}>
                Eliminar
              </button>
            </>
          ) : (
            <>
              <button type="button" className={styles.btnSecondary} onClick={onCancel}>
                Cancelar
              </button>
              <button type="submit" className={styles.btnPrimary} onClick={handleSubmit}>
                {type === 'create' ? 'Guardar' : 'Actualizar'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}