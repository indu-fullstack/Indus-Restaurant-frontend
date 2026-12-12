
import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import Toast from "./Toast";
import "./Payment.css";

function Payment() {

  const location = useLocation();
  const navigate = useNavigate();

  const address = location.state?.address;
  const addressId = location.state?.addressId;

  // Temporary user ID for testing
  const userId = 1;

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);

  const [toast, setToast] = useState({
    message: "",
    type: "success"
  });

  const handlePayment = async () => {

    if (!address || !addressId) {
      setToast({
        message: "Please select your delivery address first.",
        type: "error"
      });
      navigate("/address");
      return;
    }

    if (paymentMethod === "ONLINE") {

  // STEP 1: Fetch cart items
  try {

    setLoading(true);

    const cartResponse = await API.get("/cart/my-cart");
    const cartItems = cartResponse.data;

    if (!cartItems || cartItems.length === 0) {
      setToast({
        message: "Your cart is empty!",
        type: "error"
      });
      navigate("/cart");
      return;
    }

    // STEP 2: Calculate total
    const subtotal = cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const deliveryFee = subtotal >= 499 ? 0 : 40;
    const grandTotal = subtotal + deliveryFee;

    // STEP 3: Prepare order data
    const orderData = {
      userId: userId,
      addressId: addressId,
      totalAmount: grandTotal,
      paymentMethod: "ONLINE",

      items: cartItems.map((item) => ({
        foodItemId: item.foodItemId,
        foodName: item.name,
        quantity: item.quantity,
        price: item.price
      }))
    };

    // STEP 4: Navigate to Mock Payment
    navigate("/mock-payment", {
      state: {
        orderData: orderData,
        address: address,
        totalAmount: grandTotal
      }
    });

  } catch (error) {

    console.error("Cart Error:", error);
    setToast({
      message: "Unable to fetch cart items. Please try again.",
      type: "error"
    });

  } finally {
    setLoading(false);
  }

  return;
}
    try {

      setLoading(true);

      // STEP 1: FETCH CART ITEMS
      const cartResponse = await API.get("/cart/my-cart");

      const cartItems = cartResponse.data;

      if (!cartItems || cartItems.length === 0) {
        setToast({
          message: "Your cart is empty!",
          type: "error"
        });
        navigate("/cart");
        return;
      }

      // STEP 2: CALCULATE TOTAL
      const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      );

      const deliveryFee = subtotal >= 499 ? 0 : 40;

      const grandTotal = subtotal + deliveryFee;

      // STEP 3: PREPARE ORDER DATA
      const orderData = {

        userId: userId,

        addressId: addressId,

        totalAmount: grandTotal,

        paymentMethod: "COD",

        items: cartItems.map((item) => ({

          foodItemId: item.foodItemId,

          foodName: item.name,

          quantity: item.quantity,

          price: item.price

        }))

      };

      console.log("ORDER DATA:", orderData);

      // STEP 4: SAVE ORDER IN MYSQL
      const response = await API.post(
        "/orders",
        orderData
      );

      console.log("ORDER SUCCESS:", response.data);

      // STEP 5: NAVIGATE TO CONFIRMATION
      setToast({
        message: "Order placed successfully!",
        type: "success"
      });

      navigate("/order-confirmation", {

        state: {

          order: response.data,

          address: address,

          totalAmount: grandTotal,

          paymentMethod: "COD"

        }

      });

    } catch (error) {

      console.error("Order Error:", error);

      if (error.response) {

        setToast({
          message:
            "Order failed: " +
            (error.response.data?.message || error.response.status),
          type: "error"
        });

      } else {

        setToast({
          message: "Unable to connect to server. Please try again.",
          type: "error"
        });

      }

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="payment-page">

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "success" })}
      />

      <div className="payment-container">

        <h2>Choose Payment Method</h2>

        <p className="payment-subtitle">
          Select how you would like to pay for your order.
        </p>

        {address && (

          <div className="payment-address">

            <h3>Delivery Address</h3>

            <p>
              <strong>{address.fullName}</strong>
            </p>

            <p>
              {address.houseNumber}, {address.street},
              {address.city}, {address.state} - {address.pincode}
            </p>

            <p>Mobile: {address.mobileNumber}</p>

            <Link to="/address" state={{ address }}>
              Change Address
            </Link>

          </div>

        )}

        <div className="payment-options">

          <label className={`payment-option ${
            paymentMethod === "COD" ? "selected" : ""
          }`}>

            <input
              type="radio"
              name="payment"
              value="COD"
              checked={paymentMethod === "COD"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />

            <div>
              <h3>Cash on Delivery</h3>
              <p>Pay when your order arrives at your doorstep.</p>
            </div>
          </label>

          <label className={`payment-option ${
            paymentMethod === "ONLINE" ? "selected" : ""
          }`}>

            <input
              type="radio"
              name="payment"
              value="ONLINE"
              checked={paymentMethod === "ONLINE"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />

            <div>
              <h3>Online Payment</h3>
              <p>Pay securely using UPI, Cards or Net Banking.</p>
            </div>

          </label>

        </div>

        <button
          className="confirm-payment-btn"
          onClick={handlePayment}
          disabled={loading}
        >

          {loading
            ? "Placing Order..."
            : paymentMethod === "COD"
              ? "Place Order"
              : "Proceed to Pay"
          }

        </button>

        <Link to="/cart" className="back-to-cart">
          ← Back to Cart
        </Link>

      </div>

    </div>

  );

}

export default Payment;
