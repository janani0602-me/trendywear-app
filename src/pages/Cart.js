// src/pages/Cart.js
import React from 'react';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const total = getCartTotal();

  if (cartItems.length === 0) {
    return (
      <div className="container" style={styles.emptyContainer}>
        <div style={styles.emptyCart}>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any items yet.</p>
          <Link to="/products">
            <button className="btn-primary" style={styles.startBtn}>Start Shopping</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 0 70px' }}>
      <h1 style={styles.cartTitle}>Your Cart</h1>
      <div style={styles.cartWrapper}>
        <div style={styles.itemsList}>
          {cartItems.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        <div style={styles.summary}>
          <h3 style={styles.summaryTitle}>Order Summary</h3>
          <div style={styles.summaryRow}>
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div style={styles.summaryRow}>
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div style={{ ...styles.summaryRow, fontWeight: '700', fontSize: '1.2rem', marginTop: '16px' }}>
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="btn-primary" style={styles.checkoutBtn} onClick={() => alert('Checkout demo! (no backend)')}>
            Proceed to Checkout
          </button>
          <button onClick={clearCart} style={styles.clearBtn}>Clear Cart</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  cartTitle: {
    fontSize: '2rem',
    fontWeight: '600',
    marginBottom: '32px',
    color: '#2e2a33',
  },
  cartWrapper: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '40px',
  },
  itemsList: {
    flex: '2',
    minWidth: '260px',
  },
  summary: {
    flex: '1',
    backgroundColor: '#FCFAFE',
    borderRadius: '28px',
    padding: '28px 24px',
    height: 'fit-content',
    border: '1px solid #EFE9F4',
    boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
  },
  summaryTitle: {
    fontSize: '1.4rem',
    marginBottom: '24px',
    fontWeight: '600',
    borderBottom: '2px solid #E6DDF0',
    paddingBottom: '12px',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '16px',
    color: '#3f3844',
  },
  checkoutBtn: {
    width: '100%',
    marginTop: '24px',
    marginBottom: '12px',
    padding: '14px 0',
    fontSize: '1rem',
  },
  clearBtn: {
    background: 'none',
    border: 'none',
    color: '#ac8cac',
    textDecoration: 'underline',
    width: '100%',
    marginTop: '8px',
    fontSize: '0.8rem',
  },
  emptyContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '60vh',
  },
  emptyCart: {
    textAlign: 'center',
    background: '#FCF9FE',
    padding: '50px 35px',
    borderRadius: '48px',
    maxWidth: '480px',
    margin: '0 auto',
  },
  startBtn: {
    marginTop: '20px',
    display: 'inline-block',
  }
};

export default Cart;