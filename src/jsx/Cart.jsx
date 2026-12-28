import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import '../css/Cart.css';

const Cart = () => {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart, totalAmount } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h2 className="cart-title">Your Cart</h2>
        <p className="empty-cart">Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2 className="cart-title">Your Cart</h2>

      <div className="cart-layout">
        <div className="cart-items-list">
          {cart.map((item) => {
            const itemSize = item.size || 'S';
            return (
              <div key={`${item.id}-${itemSize}`} className="cart-item-row">
                <img
                  src={`../images/${item.id}.png`}
                  alt={item.name}
                  className="cart-item-img"
                  onError={(e) => { e.target.src = item.image || "../images/placeholder.png"; }}
                />

                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p>Color: {item.color || "Default"}</p>
                  <p>Size: {itemSize}</p>

                  <div className="cart-qty-controls">
                    <button
                      className="cart-qty-btn"
                      onClick={() => decreaseQuantity(item.id, itemSize)}
                    >-</button>
                    <span className="cart-qty-val">{item.quantity}</span>
                    <button
                      className="cart-qty-btn"
                      onClick={() => increaseQuantity(item.id, itemSize)}
                    >+</button>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <span className="cart-item-price">${item.price * item.quantity}</span>
                  <button
                    className="remove-item-btn"
                    onClick={() => removeFromCart(item.id, itemSize)}
                  >Remove</button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${totalAmount}</span>
          </div>
          <div className="summary-row">
            <span>Discount</span>
            <span>$0</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${totalAmount}</span>
          </div>

          <Link to="/checkout" className="checkout-btn">Go To Checkout</Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;