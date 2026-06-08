// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const featuredProducts = products.slice(0, 4); // first 4 items as featured

  return (
    <>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div className="container" style={styles.heroContainer}>
          <div style={styles.heroContent}>
            <h1 style={styles.brandTitle}>TrendyWear</h1>
            <p style={styles.tagline}>Where elegance meets everyday style</p>
            <Link to="/products">
              <button className="btn-primary" style={styles.shopBtn}>Shop Now →</button>
            </Link>
          </div>
          <div style={styles.heroImagePlaceholder}>
            <div style={styles.abstractShape}></div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
        <h2 style={styles.sectionTitle}>Featured Collection</h2>
        <div className="product-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
};

const styles = {
  hero: {
    background: 'linear-gradient(120deg, #F9F6FF 0%, #F0EAF8 100%)',
    padding: '60px 0 40px',
    marginBottom: '20px',
  },
  heroContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '30px',
  },
  heroContent: {
    flex: 1,
    minWidth: '260px',
  },
  brandTitle: {
    fontSize: '3.5rem',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #B794C6, #9072a3)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    marginBottom: '16px',
    letterSpacing: '-0.02em',
  },
  tagline: {
    fontSize: '1.2rem',
    color: '#4f3e55',
    marginBottom: '32px',
    maxWidth: '400px',
  },
  shopBtn: {
    fontSize: '1rem',
  },
  heroImagePlaceholder: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
  },
  abstractShape: {
    width: '280px',
    height: '280px',
    background: 'radial-gradient(circle at 30% 20%, #E6D3F0, #CBB2DC)',
    borderRadius: '42% 58% 70% 30% / 44% 40% 60% 56%',
    boxShadow: '0 20px 35px -12px rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    fontSize: '1.9rem',
    fontWeight: '600',
    marginBottom: '28px',
    color: '#2e2a33',
    borderLeft: '5px solid #C8A2C8',
    paddingLeft: '20px',
  }
};

export default Home;