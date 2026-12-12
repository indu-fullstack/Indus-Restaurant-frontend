import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import API from "../services/api";
import "./Navbar.css";
import logos from "../assets/logos.png";

function Navbar() {
  const [isZoomed, setIsZoomed] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("token"))
  );
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  const fetchCartCount = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setCartCount(0);
      return;
    }

    try {
      const response = await API.get("/cart/my-cart");
      const total = response.data.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
      setCartCount(total);
    } catch (error) {
      setCartCount(0);
    }
  };

  useEffect(() => {
    setIsLoggedIn(Boolean(localStorage.getItem("token")));
    fetchCartCount();
  }, [location]);

  useEffect(() => {
    window.addEventListener("cartUpdated", fetchCartCount);
    return () => window.removeEventListener("cartUpdated", fetchCartCount);
  }, []);

  const handleLogout = () => {
    // Remove JWT token
    localStorage.removeItem("token");

    // Clear login information
    localStorage.removeItem("user");

    setIsLoggedIn(false);
    setCartCount(0);

    // Navigate to Login page
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar">

      <div className="logo">
        <a href="#home" onClick={(e) => e.preventDefault()}>
          <img
            src={logos}
            alt="Indus Restaurant Logo"
            className={isZoomed ? "logo-zoomed" : ""}
            onClick={() => setIsZoomed(!isZoomed)}
          />
        </a>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><a href="/items">Items</a></li>
        <li><a href="/history">History</a></li>
      </ul>

      <div className="nav-actions">

        {isLoggedIn ? (
          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          <Link to="/login" className="login-btn">
            Login / Register
          </Link>
        )}

        <Link to="/cart" className="cart-btn">
          🛒
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;