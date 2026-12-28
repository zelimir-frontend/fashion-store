import React, { useState } from 'react';
import Team from './Team';
import { CATEGORY_IMAGES, handleImageFallback } from '../utils/productImages';
import '../css/AboutUs.css';

const AboutUs = () => {
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="about-text">
          <h2>So, who are we?</h2>
          <p>
            Since our founding in 2015, our mission has always been to bring quality and convenience to our customers.
            We believe in transparency, sustainability, and delivering value in every product we offer.
          </p>
          <p>
            Over the years, we&apos;ve grown from a small local shop to a trusted e-commerce brand serving thousands of satisfied customers.
            Every product is carefully selected and tested to ensure it meets our high standards.
          </p>
          <p>
            Our team is passionate about innovation and constantly works on improving the shopping experience, offering new products,
            and listening to our community&apos;s feedback.
          </p>
          <p>
            We are committed to giving back to the community and supporting local initiatives, because we believe a business
            should make a positive impact beyond its sales.
          </p>
          <button
            type="button"
            className="touch-btn"
            onClick={() => setShowContact((prev) => !prev)}
          >
            Get in Touch
          </button>

          {showContact && (
            <div className="contact-box">
              <h3>Contact Information</h3>
              <p>Email: support@fashion-store.example</p>
              <p>Phone: +381 11 000 0000</p>
              <p>Hours: Mon–Fri, 09:00–17:00</p>
            </div>
          )}
        </div>
        <div className="about-image">
          <img
            src={CATEGORY_IMAGES.women}
            alt="Our Team"
            onError={handleImageFallback}
          />
        </div>
      </div>

      <Team />
    </div>
  );
};

export default AboutUs;