
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Toast from "./Toast";

import "./Cart.css";

function Cart() {

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [toast, setToast] = useState({
    message: "",
    type: "success"
  });

  // FETCH CART ITEMS FROM BACKEND

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {

      const response = await API.get("/cart/my-cart");

      console.log(
        "CART DATA JSON:",
        JSON.stringify(response.data, null, 2)
      );

      setCartItems(response.data);

    } catch (error) {

      console.error("Error fetching cart:", error);
      console.log("CART ERROR STATUS:", error.response?.status);
      console.log("CART ERROR DATA:", error.response?.data);

      setError("Unable to load cart items.");

    } finally {

      setLoading(false);

    }
  };

  // INCREASE QUANTITY

  const increaseQuantity = async (id) => {

    const item = cartItems.find((item) => item.id === id);

    try {

      const response = await API.put(
        `/cart/update/${id}?quantity=${item.quantity + 1}`
      );

      setCartItems((items) =>
        items.map((item) =>
          item.id === id
            ? { ...item, quantity: response.data.quantity }
            : item
        )
      );

    } catch (error) {

      console.error("Error increasing quantity:", error);

      setToast({
        message: "Unable to update quantity.",
        type: "error"
      });

    }
  };

  // DECREASE QUANTITY

  const decreaseQuantity = async (id) => {

    const item = cartItems.find((item) => item.id === id);

    if (item.quantity <= 1) return;

    try {

      const response = await API.put(
        `/cart/update/${id}?quantity=${item.quantity - 1}`
      );

      setCartItems((items) =>
        items.map((item) =>
          item.id === id
            ? { ...item, quantity: response.data.quantity }
            : item
        )
      );

    } catch (error) {

      console.error("Error decreasing quantity:", error);

      setToast({
        message: "Unable to update quantity.",
        type: "error"
      });

    }
  };

  // REMOVE ITEM

  const removeItem = async (id) => {

    try {

      await API.delete(`/cart/remove/${id}`);

      setCartItems((items) =>
        items.filter((item) => item.id !== id)
      );

      setToast({
        message: "Item removed from cart successfully!",
        type: "success"
      });

    } catch (error) {

      console.error("Error removing cart item:", error);

      setToast({
        message: "Unable to remove item. Please try again.",
        type: "error"
      });

    }
  };

  // CALCULATE TOTAL

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = cartItems.length === 0
    ? 0
    : subtotal >= 499 ? 0 : 40;

  const grandTotal = subtotal + deliveryFee;

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (

    <div className="cart-page">

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "success" })}
      />

      {/* CART HERO */}

      <section className="cart-hero">

        <div>
          <p>YOUR FAVOURITE FOOD</p>

          <h1>
            Your Shopping <span>Cart.</span>
          </h1>

          <span>
            Good food is just a step away.
            Review your items and get ready to enjoy!
          </span>
        </div>

      </section>

      {/* CART SECTION */}

      <section className="cart-section">

        <div className="cart-heading">
          <div>
            <p>MY SELECTION</p>
            <h2>Shopping Cart</h2>
            <span>
              {totalItems} items in your cart
            </span>
          </div>
        </div>

        {loading ? (

          <div className="empty-cart">
            <h2>Loading cart...</h2>
          </div>

        ) : error ? (

          <div className="empty-cart">
            <h2>{error}</h2>
          </div>

        ) : cartItems.length === 0 ? (

          <div className="empty-cart">

            <div className="empty-cart-icon">🛒</div>

            <h2>Your Cart is Empty!</h2>

            <p>
              Looks like you haven't added anything
              to your cart yet.
            </p>

            <Link to="/items" className="continue-btn">
              Explore Menu →
            </Link>

          </div>

        ) : (

          <div className="cart-layout">

            {/* CART ITEMS */}

            <div className="cart-items-container">

              {cartItems.map((item) => (

                <div className="cart-item" key={item.id}>

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-item-info">

                    <h3>{item.name}</h3>

                    <p>{item.description}</p>

                    <h4>₹{item.price}</h4>

                    <div className="quantity-control">

                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        disabled={item.quantity === 1}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                      >
                        +
                      </button>

                    </div>

                  </div>

                  <div className="cart-item-right">

                    <h3>
                      ₹{item.price * item.quantity}
                    </h3>

                    <button
                      className="remove-btn"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove ×
                    </button>

                  </div>

                </div>

              ))}

              <Link to="/items" className="continue-shopping">
                ← Continue Shopping
              </Link>

            </div>

            {/* ORDER SUMMARY */}

            <div className="cart-summary">

              <h2>Order Summary</h2>

              <p className="summary-subtitle">
                Your delicious order details
              </p>

              <div className="summary-row">
                <span>Items ({totalItems})</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>
                  {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                </span>
              </div>

              {subtotal < 499 && (
                <div className="delivery-message">
                  Add ₹{499 - subtotal} more to get FREE delivery!
                </div>
              )}

              {subtotal >= 499 && (
                <div className="free-delivery-message">
                  You unlocked FREE delivery!
                </div>
              )}

              <div className="summary-divider"></div>

              <div className="summary-total">
                <span>Grand Total</span>
                <h2>₹{grandTotal}</h2>
              </div>

              <Link to="/address" className="checkout-btn">
                Proceed to Checkout →
              </Link>

              <div className="secure-message">
                <span>✓</span> Freshly prepared with care
              </div>

            </div>

          </div>

        )}

      </section>

    </div>

  );
}

export default Cart;
