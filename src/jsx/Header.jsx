import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import '../css/Header.css';

const Header = () => {
  const { cart } = useContext(CartContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const navigate = useNavigate();

  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.body.style.backgroundColor = '#121212';
      document.body.style.color = '#f1f1f1';
    } else {
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#1a1a1a';
    }
  }, [theme]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (!trimmed) {
      navigate('/products');
      return;
    }
    navigate(`/products?search=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="site-header">
      <div className="header-container">
        <div className="logo">
          <Link to="/">IT</Link>
        </div>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/aboutUs">About</Link>
          <Link to="/aboutUs#contact">Contact</Link>
          <Link to="/products?sale=true" className="sale-link">Sale!</Link>
        </nav>

        <div className="header-actions">
          <form onSubmit={handleSearchSubmit} className="search-form">
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </form>

          <button
            type="button"
            onClick={() => setTheme('light')}
            title="Day mode"
            style={{
              background: theme === 'light' ? '#e5e7eb' : 'transparent',
              border: '1px solid #6b7280',
              borderRadius: '4px',
              padding: '2px 6px',
              cursor: 'pointer'
            }}
          >
            ☀️
          </button>
          <button
            type="button"
            onClick={() => setTheme('dark')}
            title="Night mode"
            style={{
              background: theme === 'dark' ? '#374151' : 'transparent',
              border: '1px solid #6b7280',
              borderRadius: '4px',
              padding: '2px 6px',
              cursor: 'pointer'
            }}
          >
            🌙
          </button>

          <Link to="/cart" className="icon-link">
            🛒{totalItems > 0 ? ` (${totalItems})` : ''}
          </Link>
          <Link to="/login" className="icon-link">👤</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;