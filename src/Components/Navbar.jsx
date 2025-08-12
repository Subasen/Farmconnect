// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Components/Navbar.css";

const Navbar = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <nav className="main-navbar">
        <div className="logo">
          🌾 <span className="farm">Farm</span>
          <span className="connect">Connect</span>
        </div>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/explore">Explore</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/login">Login/Register</Link></li>
        </ul>

        <button className="contact-btn" onClick={() => setShowModal(true)}>
          Get In Touch
        </button>
      </nav>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div
            className="modal-content slide-down"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>📬 Contact Us</h2>
            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                alert("✅ Message sent successfully!");
                setShowModal(false);
              }}
            >
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Your Message..." required></textarea>
              <button type="submit">Send Message</button>
            </form>

            <button className="close-btn" onClick={() => setShowModal(false)}>
              ❌
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
