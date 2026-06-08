// src/components/CartItem.js
import React from 'react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleIncrement = () => updateQuantity(item.id, item.quantity + 1);
  const handleDecrement = () => updateQuantity(item.id, item.quantity - 1);
  const handleRemove = () => removeFromCart(item.id);

  return (
    <div style={styles.cartItem}>
      <div style={styles.imageArea}>
        <img src={item.image} alt={item.name} style={styles.thumbnail} />
      </div>
      <div style={styles.details}>
        <h4 style={styles.itemName}>{item.name}</h4>
        <p style={styles.itemPrice}>${item.price.toFixed(2)}</p>
        <div style={styles.quantityControl}>
          <button onClick={handleDecrement} style={styles.qtyBtn}>−</button>
          <span style={styles.qtyNum}>{item.quantity}</span>
          <button onClick={handleIncrement} style={styles.qtyBtn}>+</button>
          <button onClick={handleRemove} style={styles.removeBtn}>Remove</button>
        </div>
      </div>
      <div style={styles.subtotal}>
        ${(item.price * item.quantity).toFixed(2)}
      </div>
    </div>
  );
};

const styles = {
  cartItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '16px',
    backgroundColor: '#FCFAFE',
    padding: '18px 20px',
    borderRadius: '24px',
    marginBottom: '16px',
    border: '1px solid #ede6f2',
  },
  imageArea: {
    width: '70px',
    height: '70px',
    borderRadius: '14px',
    overflow: 'hidden',
    backgroundColor: '#f5edf9',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  details: {
    flex: '2',
    minWidth: '160px',
  },
  itemName: {
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: '6px',
  },
  itemPrice: {
    color: '#B07DB0',
    fontWeight: '500',
    fontSize: '0.9rem',
    marginBottom: '10px',
  },
  quantityControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  qtyBtn: {
    background: '#F3EEF7',
    border: 'none',
    width: '30px',
    height: '30px',
    borderRadius: '40px',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#5d3e5d',
  },
  qtyNum: {
    fontWeight: '500',
    minWidth: '28px',
    textAlign: 'center',
  },
  removeBtn: {
    background: 'transparent',
    border: 'none',
    color: '#a67c9e',
    textDecoration: 'underline',
    fontSize: '0.8rem',
    marginLeft: '8px',
  },
  subtotal: {
    fontWeight: '700',
    fontSize: '1.1rem',
    color: '#2c2c2c',
    minWidth: '80px',
    textAlign: 'right',
  }
};

export default CartItem;