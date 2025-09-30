import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import PaymentForm from '../components/PaymentForm';
import FallbackImage from '../components/FallbackImage';
import './Cart.css';

const Cart = () => {
  const { items, total, removeFromCart, clearCart } = useCart();
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  const handlePlaceOrder = () => {
    setShowPaymentForm(true);
  };

  const handlePaymentSuccess = (details) => {
    setOrderDetails(details);
    setOrderComplete(true);
    setShowPaymentForm(false);
    clearCart();
  };

  const handlePaymentCancel = () => {
    setShowPaymentForm(false);
  };

  const handleNewOrder = () => {
    setOrderComplete(false);
    setOrderDetails(null);
  };

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="cart-empty">
        <div className="container">
          <div className="cart-empty-content">
            <h2>🛒 Cart is empty</h2>
            <p>Add dishes from restaurants to place an order</p>
            <Link to="/" className="btn btn-primary">Choose Restaurant</Link>
          </div>
        </div>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="order-success">
        <div className="container">
          <div className="order-success-content">
            <div className="success-icon">✅</div>
            <h2>Order Placed Successfully!</h2>
            <p>Thank you for your order. We'll start preparing your food right away.</p>
            
            {orderDetails && (
              <div className="order-details">
                <h3>Order Details</h3>
                <div className="detail-row">
                  <span>Order ID:</span>
                  <span>{orderDetails.orderId}</span>
                </div>
                <div className="detail-row">
                  <span>Total Amount:</span>
                  <span>${orderDetails.amount.toFixed(2)}</span>
                </div>
                <div className="detail-row">
                  <span>Email:</span>
                  <span>{orderDetails.email}</span>
                </div>
                <div className="detail-row">
                  <span>Phone:</span>
                  <span>{orderDetails.phone}</span>
                </div>
                <div className="detail-row">
                  <span>Delivery Address:</span>
                  <span>{orderDetails.address}</span>
                </div>
              </div>
            )}
            
            <div className="order-actions">
              <button className="btn btn-primary" onClick={handleNewOrder}>
                Place New Order
              </button>
              <Link to="/" className="btn btn-secondary">
                Back to Restaurants
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="container">
        <div className="cart-header">
          <h1>Cart</h1>
          <button className="btn btn-secondary" onClick={clearCart}>
            Clear Cart
          </button>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {items.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <FallbackImage 
                    src={item.image} 
                    alt={item.name}
                    placeholder='https://via.placeholder.com/100x100/cccccc/666666?text=Food+Image'
                  />
                </div>
                <div className="cart-item-info">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">${item.price}</p>
                </div>
                <div className="cart-item-controls">
                  <button 
                    className="quantity-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    -
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button 
                    className="quantity-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-card">
              <h3>Total</h3>
              <div className="summary-row">
                <span>Food cost:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery:</span>
                <span>$1.50</span>
              </div>
              <div className="summary-row total">
                <span>To pay:</span>
                <span>${(total + 1.50).toFixed(2)}</span>
              </div>
              <button className="btn btn-primary checkout-btn" onClick={handlePlaceOrder}>
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {showPaymentForm && (
        <PaymentForm
          total={total + 1.50}
          onPaymentSuccess={handlePaymentSuccess}
          onCancel={handlePaymentCancel}
        />
      )}
    </div>
  );
};

export default Cart;
