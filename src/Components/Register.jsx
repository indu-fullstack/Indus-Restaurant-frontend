
import React, { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Toast from "./Toast";
import "./Register.css";

function Register() {

  const [showPassword, setShowPassword] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [toast, setToast] = useState({
    message: "",
    type: "success"
  });

  // Password match validation
  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  const passwordsDoNotMatch =
    confirmPassword.length > 0 && password !== confirmPassword;

  // Register function
  const handleRegister = async (e) => {
    e.preventDefault();

    // Remove unnecessary spaces
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    // Name validation
    if (trimmedName.length < 3) {
      setToast({
        message: "Name must contain at least 3 characters",
        type: "error"
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      setToast({
        message: "Please enter a valid email address",
        type: "error"
      });
      return;
    }

    // Phone validation
    if (!/^[0-9]{10}$/.test(phone)) {
      setToast({
        message: "Phone number must contain exactly 10 digits",
        type: "error"
      });
      return;
    }

    // Password validation
    if (password.length < 8) {
      setToast({
        message: "Password must contain at least 8 characters",
        type: "error"
      });
      return;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
      return;
    }

    try {

      const response = await API.post("/users/register", {
        name: trimmedName,
        email: normalizedEmail,
        phone,
        password,
        confirmPassword
      });

      setToast({
        message: response.data,
        type: "success"
      });

      // Clear form after successful registration
      setName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setConfirmPassword("");

    } catch (error) {

      setToast({
        message:
          error.response?.data?.message ||
          error.response?.data ||
          "Registration failed. Please try again.",
        type: "error"
      });

    }
  };

  return (
    <div className="register-page">

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "success" })}
      />

      <div className="register-container">

        {/* Image Section */}
        <div className="register-image-section">
          <div className="register-image-overlay">
            <span>JOIN THE INDUS FAMILY</span>
            <h1>Every Meal<br />Tells a Story.</h1>
            <p>
              Create your account and discover delicious
              food and unforgettable moments.
            </p>
          </div>
        </div>

        {/* Registration Form */}
        <div className="register-form-section">
          <div className="register-form-wrapper">

            <div className="register-brand">
              INDUS<span>.</span>
            </div>

            <p className="register-tagline">CREATE YOUR ACCOUNT</p>

            <h2>Join Indus Restaurant</h2>

            <p className="register-description">
              Sign up and enjoy your favourite food.
            </p>

            <form onSubmit={handleRegister}>

              <div className="register-input-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  minLength="3"
                  required
                />
              </div>

              <div className="register-input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="register-input-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/[^0-9]/g, "").slice(0, 10))
                  }
                  pattern="[0-9]{10}"
                  maxLength="10"
                  inputMode="numeric"
                  required
                />
              </div>

              <div className="register-input-group">
                <label>Password</label>

                <div className="register-password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength="8"
                    required
                  />

                  <button
                    type="button"
                    className="register-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="register-input-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  minLength="8"
                  required
                  style={{
                    borderColor: passwordsDoNotMatch
                      ? "#e53935"
                      : passwordsMatch
                      ? "#28a745"
                      : ""
                  }}
                />

                {/* Password Match Message */}
                {passwordsDoNotMatch && (
                  <small style={{
                    color: "#e53935",
                    marginTop: "5px",
                    display: "block"
                  }}>
                    ✕ Passwords do not match
                  </small>
                )}

                {passwordsMatch && (
                  <small style={{
                    color: "#28a745",
                    marginTop: "5px",
                    display: "block"
                  }}>
                    ✓ Passwords match
                  </small>
                )}
              </div>

              <button
                type="submit"
                className="register-submit-btn"
                disabled={!passwordsMatch}
                style={{
                  opacity: passwordsMatch ? 1 : 0.6,
                  cursor: passwordsMatch ? "pointer" : "not-allowed"
                }}
              >
                Create Account →
              </button>

            </form>

            <p className="register-switch">
              Already have an account?
              <Link to="/login"> Login</Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Register;
