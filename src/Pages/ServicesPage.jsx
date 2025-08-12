// src/pages/ServicesPage.jsx
import React from 'react';
import './ServicesPage.css';

const ServicesPage = () => {
  return (
    <div className="services-page-container">
      {/* Hero Section */}
      <section className="services-hero-section">
        <div className="hero-content">
          <h1>Connecting Farmers, Empowering Buyers</h1>
          <p>Discover the seamless way to buy and sell fresh, high-quality produce directly from local farmers.</p>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="services-grid-section">
        <h2>Our Core Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <h3>Crop Listing & Discovery</h3>
            <p>Farmers can easily list their crops with real-time availability. Buyers can search and filter for fresh produce based on location, type, and price.</p>
          </div>
          <div className="service-card">
            <h3>Market Price Analytics</h3>
            <p>Access real-time market data and price trends to make informed decisions. We provide valuable insights for both farmers and buyers.</p>
          </div>
          <div className="service-card">
            <h3>Secure Payment Gateway</h3>
            <p>Our integrated payment system ensures all transactions are safe, secure, and hassle-free, giving you peace of mind with every purchase.</p>
          </div>
          <div className="service-card">
            <h3>Direct Communication</h3>
            <p>Communicate directly with farmers and buyers. Ask questions, negotiate prices, and build trust within the community.</p>
          </div>
        </div>
      </section>
      
      {/* Testimonials or CTA Section */}
      <section className="services-cta-section">
          <h2>Ready to get started?</h2>
          <button className="cta-button">Join FarmConnect Today</button>
      </section>
    </div>
  );
};

export default ServicesPage;