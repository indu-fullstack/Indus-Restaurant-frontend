
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import Toast from "./Toast";
import "./MockPayment.css";

function MockPayment() {

  const location = useLocation();
  const navigate = useNavigate();

  // Receive order details from Payment page
  const { orderData, address, totalAmount } = location.state || {};

  const [paymentStatus, setPaymentStatus] = useState("PENDING");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [toast, setToast] = useState({
    message: "",
    type: "success"
  });

  // Simulate successful payment
  const handleSuccess = async () => {

    try {

      setLoading(true);
      setError("");

      // Send successful payment order to Spring Boot
      const response = await API.post("/orders", orderData);

      console.log("ORDER SAVED:", response.data);

      setPaymentStatus("SUCCESS");

      setToast({
        message: "Payment successful!",
        type: "success"
      });

      // Navigate to Order Confirmation
      navigate("/order-confirmation", {
        state: {
          order: response.data,
          address: address,
          totalAmount: totalAmount,
          paymentMethod: "ONLINE"
        }
      });

    } catch (error) {

      console.error("Payment Error:", error);

      setError(
        error.response?.data?.message ||
        "Unable to process payment. Please try again."
      );

      setToast({
        message: error.response?.data?.message ||
          "Unable to process payment. Please try again.",
        type: "error"
      });

    } finally {

      setLoading(false);

    }

  };

  // Simulate failed payment
  const handleFailure = () => {

    setPaymentStatus("FAILED");
    setError("");

    setToast({
      message: "Demo payment failed.",
      type: "error"
    });

  };

  // If page is opened directly without order details
  if (!orderData || !address || totalAmount == null) {

    return (
      <div className="mock-payment-page">
        <div className="mock-payment-card">
          <h2>Payment Details Not Found</h2>
          <p>Please go back and select your delivery address.</p>

          <button
            className="mock-back-btn"
            onClick={() => navigate("/payment")}
          >
            Back to Payment
          </button>

        </div>
      </div>
    );

  }

  return (

    <div className="mock-payment-page">

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "success" })}
      />

      <div className="mock-payment-card">

        <div className="mock-payment-icon">
          <span>💳</span>
        </div>

        <h2>Online Payment</h2>

        <p className="mock-subtitle">
          Indus Restaurant Secure Payment Demo
        </p>

        <div className="mock-test-label">
          TEST MODE – NO REAL MONEY
        </div>

        <div className="mock-amount-section">
          <p>Total Amount</p>
          <h1>₹{Number(totalAmount).toFixed(2)}</h1>
        </div>

        <div className="mock-order-info">

          <p>
            <span>Payment Method</span>
            <strong>Mock Online Payment</strong>
          </p>

          <p>
            <span>Customer</span>
            <strong>{address.fullName}</strong>
          </p>

          <p>
            <span>Payment Status</span>
            <strong className={`mock-status ${paymentStatus.toLowerCase()}`}>
              {paymentStatus}
            </strong>
          </p>

        </div>

        {error && (
          <p className="mock-error">
            {error}
          </p>
        )}

        {paymentStatus === "PENDING" && (

          <div className="mock-actions">

            <button
              className="mock-success-btn"
              onClick={handleSuccess}
              disabled={loading}
            >
              {loading ? "Processing..." : "✓ Simulate Payment Success"}
            </button>

            <button
              className="mock-failure-btn"
              onClick={handleFailure}
              disabled={loading}
            >
              ✕ Simulate Payment Failure
            </button>

          </div>

        )}

        {paymentStatus === "SUCCESS" && (

          <div className="mock-result success-result">

            <h3>✓ Payment Successful!</h3>

            <p>
              Your demo payment was successful.
              No actual money was deducted.
            </p>

          </div>

        )}

        {paymentStatus === "FAILED" && (

          <div className="mock-result failure-result">

            <h3>✕ Payment Failed!</h3>

            <p>
              Your demo payment failed.
              No money was deducted.
            </p>

            <button
              className="mock-retry-btn"
              onClick={() => setPaymentStatus("PENDING")}
            >
              Try Again
            </button>

          </div>

        )}

        <button
          className="mock-cancel-btn"
          onClick={() => navigate("/payment", {
            state: {
              address,
              addressId: orderData.addressId
            }
          })}
          disabled={loading}
        >
          ← Back to Payment Methods
        </button>

      </div>

    </div>

  );

}

export default MockPayment;
