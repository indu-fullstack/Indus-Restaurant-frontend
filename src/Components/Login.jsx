
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import Toast from "./Toast";
import "./Login.css";

function Login() {

  const [showPassword, setShowPassword] = useState(false);

  // Login form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  // Additional states
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Toast state
  const [toast, setToast] = useState({
    message: "",
    type: "success"
  });

  const navigate = useNavigate();

  // Login function
  const handleLogin = async (e) => {
    e.preventDefault();

    setErrorMessage("");

    const normalizedEmail = email.trim().toLowerCase();

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      setErrorMessage("Please enter a valid email address");
      return;
    }

    // Password validation
    if (!password.trim()) {
      setErrorMessage("Please enter your password");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/users/login", {
        email: normalizedEmail,
        password: password
      });

      console.log("Backend response:", response.data);

      if (response.data.success === true) {

        // Store JWT token
        localStorage.setItem("token", response.data.token);

        setToast({
          message: response.data.message,
          type: "success"
        });

        navigate("/");

      } else {
        setErrorMessage(response.data.message);
      }

    } catch (error) {

      console.log("Login error:", error.response?.data);

      setErrorMessage(
        error.response?.data?.message || "Login failed"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "success" })}
      />

      <div className="auth-container">

        {/* Left Image Section */}
        <div className="auth-image-section">
          <div className="auth-image-overlay">
            <span>WELCOME TO INDUS</span>
            <h1>Good Food.<br />Great Moments.</h1>
            <p>
              Delicious flavours and memorable experiences
              are just one step away.
            </p>
          </div>
        </div>

        {/* Login Form */}
        <div className="auth-form-section">
          <div className="auth-form-wrapper">

            <div className="auth-brand">
              INDUS<span>.</span>
            </div>

            <p className="auth-tagline">WELCOME BACK</p>

            <h2>Login to your account</h2>

            <p className="auth-description">
              Enter your details to continue your food journey.
            </p>

            <form onSubmit={handleLogin}>

              <div className="auth-input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrorMessage("");
                  }}
                  required
                />
              </div>

              <div className="auth-input-group">
                <label>Password</label>

                <div className="password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrorMessage("");
                    }}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="auth-options">
                <label className="remember-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  Remember me
                </label>

                <Link to="/forgot-password">
                  Forgot Password?
                </Link>
              </div>

              {/* Error Message */}
              {errorMessage && (
                <p style={{
                  color: "#e53935",
                  fontSize: "13px",
                  marginTop: "10px",
                  marginBottom: "10px"
                }}>
                  ✕ {errorMessage}
                </p>
              )}

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
                style={{
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? "not-allowed" : "pointer"
                }}
              >
                {loading ? "Logging in..." : "Login →"}
              </button>

            </form>

            <p className="auth-switch">
              Don't have an account?
              <Link to="/register"> Create Account</Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
