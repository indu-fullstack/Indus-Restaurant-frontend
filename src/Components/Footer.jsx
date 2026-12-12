
import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Footer.css";

function Footer() {

  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">
          <h2>INDUS<span>.</span></h2>
          <p className="footer-tagline">
            Good Food. Great Moments.
          </p>
          <p>
            Serving delicious food made with love, quality
            ingredients, and care. Every meal is a moment
            worth enjoying.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/items">Our Menu</Link>
          <Link to="/login">Login</Link>
        </div>

        {/* Food Categories */}
        <div className="footer-links">
          <h3>Our Categories</h3>
          <Link to="/items/tiffins">Breakfast & Tiffins</Link>
          <Link to="/items/snacks">Snacks</Link>
          <Link to="/items/meals">Lunch & Meals</Link>
          <Link to="/items/dinner">Dinner</Link>
        </div>

        {/* Contact Section */}
        <div className="footer-contact">
          <h3>Get In Touch</h3>
          <p>📍 Guntur, Andhra Pradesh</p>
          <p>📞 +91 1330133055</p>
          <p>✉️ indusrestaurant@gmail.com</p>

          
        </div>

      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Indus Restaurant.
          All Rights Reserved.
        </p>
        <p>Made with ❤️ for food lovers</p>
      </div>
    </footer>
  );
}

export default Footer;
