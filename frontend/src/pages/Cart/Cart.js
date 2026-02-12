import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { placeOrder } from '../../api';
import './Cart.css';
import { FaArrowLeft } from 'react-icons/fa';

export default function Cart({ cart, updateQty, clearCart }) {
  const navigate = useNavigate();
  const total = useMemo(() => cart.reduce((sum, i) => sum + i.price * i.qty, 0), [cart]);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const username = user?.username || '';

  async function checkout() {
    if (!cart.length) return setMessage('Cart is empty');
    setLoading(true);
    const payload = {
      items: cart.map(c => ({ productId: c._id, name: c.name, qty: c.qty, price: c.price })),
      total,
      customerName: username || name || 'Guest',
      address
    };
    const res = await placeOrder(payload);
    if (res._id) {
      setMessage(`Order placed! ID: ${res._id}`);
      clearCart();
      setName('');
      setAddress('');
    } else setMessage('Failed to place order.');
    setLoading(false);
  }

  return (
    <div className="page cart-page">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/home')}>
          <FaArrowLeft /> Back to Home
        </button>
        <h2>Your Shopping Cart</h2>
      </div>
      {cart.length > 0 ? (
        <div className="cart-container">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item._id} className="cart-item">
                <div className="item-info">
                  <h3>{item.name}</h3>
                  <p className="price">${item.price}</p>
                </div>
                <div className="item-qty">
                  <button onClick={() => updateQty(item._id, item.qty - 1)}>-</button>
                  <input type="number" value={item.qty} readOnly />
                  <button onClick={() => updateQty(item._id, item.qty + 1)}>+</button>
                </div>
                <div className="item-total">
                  ${(item.price * item.qty).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery:</span>
              <span>Free</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={e => setName(e.target.value)}
            />
            <textarea
              placeholder="Delivery Address"
              value={address}
              onChange={e => setAddress(e.target.value)}
            />
            <button 
              onClick={checkout}
              disabled={loading}
              className="checkout-btn"
            >
              {loading ? 'Processing...' : 'Place Order'}
            </button>
            <button onClick={clearCart} className="clear-btn">Clear Cart</button>
          </div>
        </div>
      ) : (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <a href="/">Continue Shopping</a>
        </div>
      )}
      {message && <p className="cart-message">{message}</p>}
    </div>
  );
}
