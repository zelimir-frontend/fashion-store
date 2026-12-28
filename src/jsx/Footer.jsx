import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-column">
          <h4>SHOP</h4>
          <ul>
            <li><Link to="/products">Dresses</Link></li>
            <li><Link to="/products">Jackets</Link></li>
            <li><Link to="/products">Skirts</Link></li>
            <li><Link to="/products">Shoes & Bags</Link></li>
            <li><Link to="/products">Gift Cards</Link></li>
            <li><Link to="/products">Sales & Offers</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>INFORMATION</h4>
          <ul>
            <li><Link to="/aboutUs">About</Link></li>
            <li><Link to="/terms">Terms and Conditions</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/delivery">Delivery and Return</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>CUSTOMER SUPPORT</h4>
          <ul>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/help">Help</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Designed and developed by: ITAcademy</p>
        <div className="social-icons">
          <span>📘</span> <span>📸</span> <span>🎵</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;