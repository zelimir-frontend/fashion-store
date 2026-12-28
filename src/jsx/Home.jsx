import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORY_IMAGES, handleImageFallback } from '../utils/productImages';
import '../css/Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Discover Brands</h1>
          <p>
            Discover a collection that blends style and comfort. Browse our carefully
            selected pieces of modern clothing that follow the latest trends while
            staying true to your unique style.
          </p>
          <div className="brand-logos">
            <span>Bershka</span>
            <span>H&amp;M</span>
            <span>ZARA</span>
            <span>KOTON</span>
          </div>
        </div>
      </section>

      <section className="new-arrivals">
        <h2>New Arrivals</h2>
        <div className="categories-grid">
          <div className="category-card">
            <img
              src={CATEGORY_IMAGES.women}
              alt="Women"
              onError={handleImageFallback}
            />
            <Link to="/products?category=women" className="cat-btn">Women</Link>
          </div>
          <div className="category-card">
            <img
              src={CATEGORY_IMAGES.kids}
              alt="Kids"
              onError={handleImageFallback}
            />
            <Link to="/products?category=kids" className="cat-btn">Kids</Link>
          </div>
          <div className="category-card">
            <img
              src={CATEGORY_IMAGES.men}
              alt="Men"
              onError={handleImageFallback}
            />
            <Link to="/products?category=men" className="cat-btn">Men</Link>
          </div>
        </div>
      </section>

      {/* Promo / Sale sekcija */}
      <section className="promo-section">
        <div className="promo-banner">
          <img
            src={CATEGORY_IMAGES.promo}
            alt="Seasonal Sale"
            className="promo-image"
            onError={handleImageFallback}
          />
          <h3>Enjoy 20% Off This Season’s Styles</h3>
          <Link to="/products?sale=true" className="promo-btn">Show All</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;