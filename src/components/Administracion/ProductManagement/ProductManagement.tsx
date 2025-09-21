// components/ProductManagement/ProductManagement.tsx
import React from 'react';
import { useStore } from '@nanostores/react';
import { ProductFilters } from '../ProductFilters/ProductFilters';
import { ProductTable } from '../ProductTable/ProductTable';
import { ProductModal } from '../ProductModal/ProductModal';
import { $filteredProducts, } from '../../../stores/productos/productStore';
import { $currentModal, $selectedProduct } from '../../../stores/ui/uiStore';
import { Layout } from '../Layout/Layout';
import './ProductManagement.css';

export const ProductManagement: React.FC = () => {
  const products = useStore($filteredProducts);
  const currentModal = useStore($currentModal);
  const selectedProduct = useStore($selectedProduct);

  return (
    <Layout title="Gestión de Productos">
      <div className="content-header">
        <div className="container">
          <div className="content-header-row">
            <div className="content-title">
              <h1>Gestión de Productos</h1>
            </div>
            <div className="breadcrumb">
              <span>Home</span>
              <span>Productos</span>
              <span className="active">Lista de productos</span>
            </div>
          </div>
        </div>
      </div>

      <div className="content-body">
        <div className="container">
          <ProductFilters />
          <ProductTable products={products} />
        </div>
      </div>

      <ProductModal
        isOpen={currentModal !== null}
        mode={currentModal || 'view'}
        product={selectedProduct}
      />
    </Layout>
  );
};
