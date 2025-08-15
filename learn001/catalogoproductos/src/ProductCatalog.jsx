import React from 'react';
import {ProductCard} from './ProductCard.jsx';
import styles from './ProductCatalog.module.css'; // Importa los estilos CSS Module

export function ProductCatalog({ products }){

  //  console.log(products)
  return (
    <>
    <div className={styles.catalogGrid}>
      { products && products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
    </>
  );
};

// export default ProductCatalog;