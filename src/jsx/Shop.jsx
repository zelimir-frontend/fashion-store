import React, { useState, useEffect, useContext, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { apiRequest } from '../api/apiClient';
import { CartContext } from '../context/CartContext';
import { getProductImage, handleImageFallback } from '../utils/productImages';
import '../css/Shop.css';

const FILTER_CATEGORIES = [
  { label: 'Dresses', keywords: ['dress', 'blazer', 'women', 'skirt'] },
  { label: 'Jackets', keywords: ['jacket', 'coat', 'blazer', 'men'] },
  { label: 'Sweaters', keywords: ['sweater', 'knit', 'hoodie', 'kids'] },
  { label: 'T-Shirts', keywords: ['shirt', 't-shirt', 'tee', 'blouse', 'top'] }
];

const getProductTitle = (product) =>
  product.title || product.name || product.productName || `Product #${product.id}`;

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState([]);

  const [queryParameters] = useSearchParams();
  const selectedCategory = queryParameters.get('category');
  const isSaleOnly = queryParameters.get('sale') === 'true';
  const searchQuery = (queryParameters.get('search') || '').trim().toLowerCase();

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apiRequest('/products');
        const list = Array.isArray(data) ? data : data.products || [];
        if (isMounted) {
          setProducts(list);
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

    fetchProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  const toggleFilter = (label) => {
    setSelectedFilters((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product, index) => {
      const cat = (product.category || '').toLowerCase();
      const title = getProductTitle(product);
      const text = `${cat} ${title} ${product.description || ''}`.toLowerCase();

      if (searchQuery && !text.includes(searchQuery)) return false;

      if (selectedCategory) {
        const target = selectedCategory.toLowerCase();
        const matchesUrl =
          cat === target ||
          text.includes(target) ||
          (target === 'women' && (text.includes('blazer') || text.includes('blouse') || text.includes('dress'))) ||
          (target === 'men' && (text.includes('jean') || text.includes('jacket') || text.includes('shirt'))) ||
          (target === 'kids' && (text.includes('sweater') || text.includes('hoodie')));
        if (!matchesUrl) return false;
      }

      if (isSaleOnly) {
        const onSale = Boolean(product.onSale || product.discount || index % 2 === 0);
        if (!onSale) return false;
      }

      if (selectedFilters.length > 0) {
        const matchesCheckbox = selectedFilters.some((label) => {
          const group = FILTER_CATEGORIES.find((g) => g.label === label);
          const keywords = group ? group.keywords : [label.toLowerCase()];
          return keywords.some((kw) => text.includes(kw));
        });
        if (!matchesCheckbox) return false;
      }

      return true;
    });
  }, [products, selectedCategory, isSaleOnly, selectedFilters, searchQuery]);

  if (loading) return <div className="loading-text">Loading…</div>;
  if (error) return <div className="error-text">Something went wrong.</div>;

  const headingText = searchQuery
    ? `Search: "${queryParameters.get('search')}"`
    : isSaleOnly
      ? 'SALE PRODUCTS'
      : selectedCategory
        ? `${selectedCategory.toUpperCase()} PRODUCTS`
        : 'View All Products';

  return (
    <div className="shop-page">
      <h2 className="shop-title">{headingText}</h2>

      <div className="shop-container">
        <aside className="filters-sidebar">
          <h3>Filters</h3>
          <div className="filter-group">
            <h4>Categories</h4>
            {FILTER_CATEGORIES.map(({ label }) => (
              <label key={label}>
                <input
                  type="checkbox"
                  checked={selectedFilters.includes(label)}
                  onChange={() => toggleFilter(label)}
                />{' '}
                {label}
              </label>
            ))}
          </div>
          {selectedFilters.length > 0 && (
            <button
              type="button"
              className="clear-filters-btn"
              onClick={() => setSelectedFilters([])}
            >
              Clear Filters
            </button>
          )}
        </aside>

        <div className="products-grid">
          {filteredProducts.length === 0 ? (
            <p className="empty-state">No products match the selected filters.</p>
          ) : (
            filteredProducts.map((product) => {
              const title = getProductTitle(product);
              return (
                <div key={product.id} className="product-card">
                  <Link to={`/products/${product.id}`}>
                    <img
                      src={getProductImage(product)}
                      alt={title}
                      onError={handleImageFallback}
                    />
                  </Link>
                  <h4>{title}</h4>
                  <p>${product.price}</p>
                  <button
                    type="button"
                    className="add-to-cart-btn"
                    onClick={() => addToCart({ ...product, name: title })}
                  >
                    Add to Cart
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;