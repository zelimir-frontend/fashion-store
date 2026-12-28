import React from 'react';

const CartItem = ({ product, onIncrease, onDecrease, onRemove }) => {
  return (
    <div className="cart-item">
      <img 
        src={require(`../images/${product.id}.png`)} 
        alt={product.name} 
        className="product-image"
        onError={(e) => {
          e.target.src = product.image || "../images/placeholder.png";
        }}
      />

      <div className="product-details">
        <h3 className="product-name">{product.name}</h3>
        
        <div className="quantity-controls">
          <button className="qty-btn" onClick={() => onDecrease(product.id)}>-</button>
          <span className="qty-value">{product.quantity}</span>
          <button className="qty-btn" onClick={() => onIncrease(product.id)}>+</button>
        </div>
      </div>

      <div className="product-actions">
        <span className="product-price">${product.price}</span>
        <button className="remove-btn" onClick={() => onRemove(product.id)}>Remove</button>
      </div>
    </div>
  );
};

export default CartItem;