import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { apiRequest } from '../api/apiClient';
import '../css/Checkout.css';

const Checkout = () => {
  const { cart, totalAmount, clearCart } = useContext(CartContext);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipcode: ''
  });
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    try {
      // Slanje korpe na API endpoint
      await apiRequest("/carts", {
        method: "POST",
        body: {
          items: cart,
          total: totalAmount,
          shipping: formData
        }
      });

      clearCart();
      setSuccessMsg("Order placed successfully!");
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (err) {
      alert("Checkout failed. Please try again.");
    }
  };

  return (
    <div className="checkout-page">
      <h2 className="checkout-title">Checkout</h2>

      {successMsg && <p className="success-msg">{successMsg}</p>}

      <div className="checkout-grid">
        <form onSubmit={handlePayment} className="checkout-section">
          <h3>Shipping Information</h3>
          <div className="form-row">
            <div>
              <label>First Name</label>
              <input type="text" name="firstName" onChange={handleChange} required />
            </div>
            <div>
              <label>Last Name</label>
              <input type="text" name="lastName" onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group-full">
            <label>Address</label>
            <input type="text" name="address" onChange={handleChange} required />
          </div>

          <div className="form-row">
            <div>
              <label>City</label>
              <input type="text" name="city" onChange={handleChange} required />
            </div>
            <div>
              <label>Zipcode</label>
              <input type="text" name="zipcode" onChange={handleChange} required />
            </div>
          </div>

          <h3>Payment Information</h3>
          <div className="form-group-full">
            <label>Cardholder Name</label>
            <input type="text" required />
          </div>
          <div className="form-group-full">
            <label>Card Number</label>
            <input type="text" placeholder="1234 5678 1234 5678" required />
          </div>

          <button type="submit" className="pay-btn">Pay (${totalAmount})</button>
        </form>

        <div className="checkout-section">
          <h3>Review your Cart</h3>
          {cart.map((item) => (
            <div key={`${item.id}-${item.size || 'S'}`} className="summary-row">
              <span>{item.name} (x{item.quantity})</span>
              <span>${item.price * item.quantity}</span>
            </div>
          ))}
          <div className="summary-row total">
            <span>Total</span>
            <span>${totalAmount}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;