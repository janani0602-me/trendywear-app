// src/pages/Products.js
import React from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Products = () => {
  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '70px' }}>
      <h1 style={styles.pageTitle}>All Fashion Styles</h1>
      <p style={styles.subhead}>Discover your next favorite piece</p>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

const styles = {
  pageTitle: {
    fontSize: '2.4rem',
    fontWeight: '600',
    marginBottom: '8px',
    color: '#2c2c2c',
  },
  subhead: {
    color: '#6f5e74',
    marginBottom: '32px',
    fontSize: '1rem',
    borderBottom: '1px solid #E6E0ED',
    display: 'inline-block',
    paddingBottom: '6px',
  }
};

export default Products;