// src/components/admin/products/ProductTable.tsx

import { useState, useMemo, useCallback } from 'react';
import type { Product } from '../../../data/admin/productos/productsData';

interface ProductTableProps {
  products: Product[];
  onView: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  isLoading: boolean;
  styles: any;
}

type SortField = 'id' | 'name' | 'category' | 'price' | 'stock' | 'status' | 'created';
type SortDirection = 'asc' | 'desc';

export default function ProductTable({
  products,
  onView,
  onEdit,
  onDelete,
  isLoading,
  styles
}: ProductTableProps) {
  const [sortField, setSortField] = useState<SortField>('id');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  // Memoizar la función de ordenamiento para evitar re-cálculos innecesarios
  const getSortedProducts = useMemo(() => {
    return [...products].sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortField) {
        case 'id':
          aValue = a.id;
          bValue = b.id;
          break;
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'category':
          aValue = a.category.toLowerCase();
          bValue = b.category.toLowerCase();
          break;
        case 'price':
          aValue = a.price;
          bValue = b.price;
          break;
        case 'stock':
          aValue = a.stock;
          bValue = b.stock;
          break;
        case 'status':
          aValue = a.status.toLowerCase();
          bValue = b.status.toLowerCase();
          break;
        case 'created':
          aValue = new Date(a.created);
          bValue = new Date(b.created);
          break;
        default:
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
      }

      if (aValue < bValue) {
        return sortDirection === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortDirection === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [products, sortField, sortDirection]);

  // Memoizar el handler de sort
  const handleSort = useCallback((field: SortField) => {
    setSortField(prevField => {
      if (prevField === field) {
        setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
        return field;
      } else {
        setSortDirection('asc');
        return field;
      }
    });
  }, []);

  // Memoizar funciones auxiliares
  const formatPrice = useCallback((price: number) => {
    return `$${price.toFixed(2)}`;
  }, []);

  const getStatusBadgeClass = useCallback((status: string) => {
    switch (status) {
      case 'Disponible':
        return styles.badgeSuccess;
      case 'Agotado':
        return styles.badgeDanger;
      case 'Descontinuado':
        return styles.badgeSecondary;
      case 'En reposición':
        return styles.badgeWarning;
      default:
        return styles.badgeSecondary;
    }
  }, [styles]);

  // Componente memoizado para el ícono de ordenamiento
  const SortIcon = useMemo(() => {
    return ({ field }: { field: SortField }) => {
      if (sortField !== field) {
        return <i className={`bi bi-arrow-down-up ${styles.sortIconNeutral}`}></i>;
      }
      
      return (
        <i className={`bi bi-sort-${sortDirection === 'asc' ? 'down' : 'up'} ${styles.sortIconActive}`}></i>
      );
    };
  }, [sortField, sortDirection, styles]);

  // Handler para errores de imagen memoizado
  const handleImageError = useCallback((e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget as HTMLImageElement;
    target.src = '/assets/img/products/placeholder.jpg';
  }, []);

  if (isLoading) {
    return (
      <div className={styles.cardBody}>
        <div className={styles.loadingContainer}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando productos...</span>
          </div>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className={styles.cardBody}>
        <div className={styles.emptyState}>
          <i className={`bi bi-box ${styles.emptyStateIcon}`}></i>
          <h4>No hay productos disponibles</h4>
          <p>No se encontraron productos con los criterios seleccionados.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cardBody}>
      <div className={styles.tableResponsive}>
        <table className={styles.table}>
          <thead className={styles.tableHead}>
            <tr>
              <th 
                className={styles.tableHeader} 
                onClick={() => handleSort('id')}
                style={{ cursor: 'pointer' }}
              >
                ID
                <SortIcon field="id" />
              </th>
              <th className={styles.tableHeader}>Imagen</th>
              <th 
                className={styles.tableHeader} 
                onClick={() => handleSort('name')}
                style={{ cursor: 'pointer' }}
              >
                Nombre
                <SortIcon field="name" />
              </th>
              <th 
                className={styles.tableHeader} 
                onClick={() => handleSort('category')}
                style={{ cursor: 'pointer' }}
              >
                Categoría
                <SortIcon field="category" />
              </th>
              <th 
                className={styles.tableHeader} 
                onClick={() => handleSort('price')}
                style={{ cursor: 'pointer' }}
              >
                Precio
                <SortIcon field="price" />
              </th>
              <th 
                className={styles.tableHeader} 
                onClick={() => handleSort('stock')}
                style={{ cursor: 'pointer' }}
              >
                Stock
                <SortIcon field="stock" />
              </th>
              <th 
                className={styles.tableHeader} 
                onClick={() => handleSort('status')}
                style={{ cursor: 'pointer' }}
              >
                Estado
                <SortIcon field="status" />
              </th>
              <th 
                className={styles.tableHeader} 
                onClick={() => handleSort('created')}
                style={{ cursor: 'pointer' }}
              >
                Fecha
                <SortIcon field="created" />
              </th>
              <th className={styles.tableHeader}>Acciones</th>
            </tr>
          </thead>
          <tbody className={styles.tableBody}>
            {getSortedProducts.map((product) => (
              <tr key={product.id} className={styles.tableRow}>
                <td className={styles.tableCell}>{product.id}</td>
                <td className={styles.tableCell}>
                  <img
                    src={`/assets/img/products/${product.image}`}
                    alt={product.name}
                    className={styles.productThumbnail}
                    onError={handleImageError}
                  />
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.productNameCell}>
                    <span className={styles.productName}>{product.name}</span>
                    {product.featured && (
                      <i className={`bi bi-star-fill ${styles.featuredIcon}`}></i>
                    )}
                  </div>
                </td>
                <td className={styles.tableCell}>{product.category}</td>
                <td className={styles.tableCell}>
                  <span className={styles.price}>{formatPrice(product.price)}</span>
                </td>
                <td className={styles.tableCell}>
                  <span className={`${styles.stock} ${product.stock === 0 ? styles.stockEmpty : ''}`}>
                    {product.stock}
                  </span>
                </td>
                <td className={styles.tableCell}>
                  <span className={`${styles.badge} ${getStatusBadgeClass(product.status)}`}>
                    {product.status}
                  </span>
                </td>
                <td className={styles.tableCell}>{product.created}</td>
                <td className={styles.tableCell}>
                  <div className={styles.actionButtons}>
                    <button
                      type="button"
                      className={`${styles.actionBtn} ${styles.actionBtnInfo}`}
                      onClick={() => onView(product)}
                      title="Ver detalles"
                    >
                      <i className="bi bi-eye"></i>
                    </button>
                    <button
                      type="button"
                      className={`${styles.actionBtn} ${styles.actionBtnWarning}`}
                      onClick={() => onEdit(product)}
                      title="Editar producto"
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button
                      type="button"
                      className={`${styles.actionBtn} ${styles.actionBtnDanger}`}
                      onClick={() => onDelete(product)}
                      title="Eliminar producto"
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}