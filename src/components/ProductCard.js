// src/components/ProductCard.js
import React from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  return (
    <div style={styles.card}>
      <div style={styles.imageWrapper}>
        <img src={product.image} alt={product.name} style={styles.image} loading="lazy" />
      </div>
      <div style={styles.content}>
        <h3 style={styles.title}>{product.name}</h3>
        <p style={styles.description}>{product.description.substring(0, 70)}...</p>
        <div style={styles.priceRow}>
          <span style={styles.price}>${product.price.toFixed(2)}</span>
          <button onClick={handleAddToCart} style={styles.addBtn}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 8px 20px rgba(0,0,0,0.02), 0 2px 6px rgba(0,0,0,0.05)',
    transition: 'transform 0.25s ease, box-shadow 0.3s',
    border: '1px solid #f3edf7',
  },
  imageWrapper: {
    height: '280px',
    overflow: 'hidden',
    backgroundColor: '#FAF8FF',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease',
  },
  content: {
    padding: '20px 16px 22px',
  },
  title: {
    fontSize: '1.2rem',
    fontWeight: '600',
    marginBottom: '8px',
    color: '#2c2c2c',
  },
  description: {
    fontSize: '0.85rem',
    color: '#6b5b6e',
    marginBottom: '16px',
    lineHeight: '1.4',
  },
  priceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '6px',
  },
  price: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: '#B07DB0',
  },
  addBtn: {
    background: 'linear-gradient(100deg, #E6E6FA, #DAC0E0)',
    border: 'none',
    padding: '8px 18px',
    borderRadius: '40px',
    fontWeight: '500',
    fontSize: '0.85rem',
    color: '#2c2c2c',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
  }
};

// hover effect via CSS-in-JS not dynamic, but we inject global style in index.css for hover on .product-card
export default ProductCard;