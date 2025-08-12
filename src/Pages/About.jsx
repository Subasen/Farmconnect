import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-hero">
        <h1 className="fade-in-top">🌱 About FarmConnect</h1>
        <p className="fade-in-delay">
          Connecting farmers and buyers directly for a sustainable future.
        </p>
      </div>

      <div className="about-section fade-in-left">
        <h2>🚜 Our Mission</h2>
        <p>
          FarmConnect aims to empower farmers by providing a platform to showcase
          and sell their produce directly to consumers and businesses. We believe
          in fair trade, transparency, and innovation in agriculture.
        </p>
      </div>

      <div className="about-section fade-in-right">
        <h2>🌾 What We Offer</h2>
        <ul>
          <li>✅ Direct Crop Listings by Farmers</li>
          <li>✅ Real-time Chat between Buyers and Farmers</li>
          <li>✅ Smart Crop Showcase with Photos & Description</li>
          <li>✅ Location-based Search and Delivery Info</li>
        </ul>
      </div>

      <div className="about-section fade-in-bottom">
        <h2>🤝 Join the Movement</h2>
        <p>
          Whether you're a farmer looking to expand your reach or a buyer
          searching for fresh, locally grown produce – FarmConnect is your bridge
          to a greener, better-connected world.
        </p>
      </div>
    </div>
  );
};

export default About;
