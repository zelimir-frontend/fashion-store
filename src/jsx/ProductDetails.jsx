import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { apiRequest } from '../api/apiClient';
import { CartContext } from '../context/CartContext';
import { getProductImage, handleImageFallback } from '../utils/productImages';
import '../css/ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedSize, setSelectedSize] = useState('S');
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    let isMounted = true;

    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apiRequest(`/products/${id}`);
        if (isMounted) {
          setProduct(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Something went wrong.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProductDetails();
    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart({
        ...product,
        size: selectedSize,
        quantity
      });
      alert('Product added to cart!');
    }
  };

  if (loading) return <div className="loading-text">Loading…</div>;
  if (error) return <div className="error-text">Something went wrong.</div>;
  if (!product) return <div className="error-text">Product not found.</div>;

  return (
    <div className="product-details-page">
      <div className="product-details-container">
        <div className="product-image-section">
          <img
            src={getProductImage(product)}
            alt={product.name}
            onError={handleImageFallback}
          />
        </div>

        <div className="product-info-section">
          <h2>{product.name}</h2>
          <p className="product-price">${product.price}</p>
          <p className="product-description">
            {product.description || 'Soft cotton crew neck t-shirt with modern fit.'}
          </p>

          <div className="size-selection">
            <label>Select Size</label>
            <div className="size-buttons">
              {['S', 'M', 'L', 'XL'].map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="qty-and-cart">
            <div className="quantity-selector">
              <button
                type="button"
                className="qty-btn-detail"
                onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
              >
                -
              </button>
              <span className="qty-display">{quantity}</span>
              <button
                type="button"
                className="qty-btn-detail"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="add-to-cart-large"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;