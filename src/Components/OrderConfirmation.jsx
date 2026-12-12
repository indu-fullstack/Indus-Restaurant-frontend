
import React, { useState } from "react";
import { useLocation, Link, Navigate } from "react-router-dom";
import Toast from "./Toast";
import "./OrderConfirmation.css";

function OrderConfirmation() {

  const location = useLocation();

  const order = location.state?.order;
  const address = location.state?.address;

  const totalAmount = location.state?.totalAmount;

  const [toast, setToast] = useState({
    message: "Your order has been placed successfully!",
    type: "success"
  });

  // Prevent direct access without order details
  if (!order || !address) {
    return <Navigate to="/items" replace />;
  }

  return (

    <div className="confirmation-page">

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "success" })}
      />

      <div className="confirmation-container">

        {/* SUCCESS SECTION */}

        <div className="success-icon">
          ✓
        </div>

        <h1>Order Placed Successfully!</h1>

        <p className="confirmation-subtitle">
          Thank you for choosing Indus Restaurant.
          Your delicious food is being prepared with care.
        </p>

        {/* ORDER DETAILS */}

        <div className="confirmation-details">

          <h2>Order Details</h2>

          <div className="confirmation-row">
            <span>Order ID</span>
            <strong>#{order.id}</strong>
          </div>

          <div className="confirmation-row">
            <span>Order Status</span>
            <strong>{order.orderStatus}</strong>
          </div>

          <div className="confirmation-row">
            <span>Payment Method</span>
            <strong>{order.paymentMethod}</strong>
          </div>

          <div className="confirmation-row">
            <span>Payment Status</span>
            <strong>{order.paymentStatus}</strong>
          </div>

          <div className="confirmation-row total-row">
            <span>Total Amount</span>
            <strong>₹{totalAmount}</strong>
          </div>

        </div>

        {/* DELIVERY ADDRESS */}

        <div className="confirmation-address">

          <h2>Delivery Address</h2>

          <h3>{address.fullName}</h3>

          <p>
            {address.houseNumber}, {address.street},
            {address.city}, {address.state} - {address.pincode}
          </p>

          <p>Mobile: {address.mobileNumber}</p>

        </div>

        {/* MESSAGE */}

        <div className="delivery-message">
          <span>🍽️</span>
          <p>
            Your order is confirmed!
            We'll deliver happiness to your doorstep.
          </p>
        </div>

        {/* BUTTONS */}

        <div className="confirmation-buttons">

          <Link to="/history" className="history-btn">
            View Order History
          </Link>

          <Link to="/items" className="shopping-btn">
            Continue Shopping →
          </Link>

        </div>

      </div>

    </div>

  );

}

export default OrderConfirmation;
