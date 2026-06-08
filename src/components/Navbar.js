// src/components/Navbar.js
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { getCartCount } = useCart();
  const itemCount = getCartCount();

  return (
    <nav style={styles.navbar}>
      <div className="container" style={styles.container}>
        <Link to="/" style={styles.logo}>
          TrendyWear
        </Link>
        <div style={styles.navLinks}>
          <NavLink to="/" style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.activeLink : {}) })}>
            Home
          </NavLink>
          <NavLink to="/products" style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.activeLink : {}) })}>
            Products
          </NavLink>
          <NavLink to="/cart" style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.activeLink : {}) })}>
            Cart
            {itemCount > 0 && <span style={styles.badge}>{itemCount}</span>}
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    position: 'sticky',
    top: 0,
    backgroundColor: 'white',
    boxShadow: '0 4px 12px rgba(0,0,0,0.03), 0 1px 2px rgba(0,0,0,0.05)',
    zIndex: 100,
    backdropFilter: 'blur(0px)',
    borderBottom: '1px solid #f0eef2',
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 24px',
    maxWidth: '1280px',
    margin: '0 auto',
  },
  logo: {
    fontSize: '1.6rem',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #A281B5, #C8A2C8)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    textDecoration: 'none',
    letterSpacing: '-0.3px',
  },
  navLinks: {
    display: 'flex',
    gap: '28px',
    alignItems: 'center',
  },
  link: {
    textDecoration: 'none',
    color: '#3a2e3a',
    fontWeight: '500',
    fontSize: '1rem',
    transition: 'color 0.2s',
    position: 'relative',
    padding: '4px 0',
  },
  activeLink: {
    color: '#B07DB0',
    fontWeight: '600',
    borderBottom: '2px solid #C8A2C8',
  },
  badge: {
    backgroundColor: '#C8A2C8',
    color: '#2d2d2d',
    borderRadius: '30px',
    padding: '2px 8px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    marginLeft: '8px',
    display: 'inline-block',
  }
};

export default Navbar;