
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Toast from "./Toast";
import "./History.css";

function History() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // TOAST STATE
  const [toast, setToast] = useState({
    message: "",
    type: "success"
  });

  // Fetch Order History
  useEffect(() => {

    const fetchOrders = async () => {

      try {

        const response = await API.get("/orders/my");

        const ordersWithItems = await Promise.all(
          response.data.map(async (order) => {

            try {

              const itemResponse = await API.get(
                `/orders/${order.id}/items`
              );

              return {
                ...order,
                items: itemResponse.data
              };

            } catch (error) {

              console.error("Error fetching order items:", error);

              return {
                ...order,
                items: []
              };

            }

          })
        );

        setOrders(ordersWithItems);

      } catch (error) {

        console.error("Order History Error:", error);
        console.log("Status:", error.response?.status);
        console.log("Response:", error.response?.data);
        console.log("URL:", error.config?.url);

        setError("Unable to load your order history.");

      } finally {

        setLoading(false);

      }

    };

    fetchOrders();

  }, []);

  // Navigate to Order Details Page
  const handleViewDetails = (order) => {

    navigate(`/order-details/${order.id}`, {
      state: { order: order }
    });

  };

  // Cancel Order
  const handleCancelOrder = async (orderId) => {

    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) {
      return;
    }

    try {

      await API.put(`/orders/${orderId}/cancel`);

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order.id === orderId
            ? { ...order, orderStatus: "CANCELLED" }
            : order
        )
      );

      setToast({
        message: "Your order has been cancelled successfully!",
        type: "success"
      });

    } catch (error) {

      console.error("Order Cancellation Error:", error);

      setToast({
        message:
          error.response?.data?.message ||
          "Unable to cancel this order. Please try again.",
        type: "error"
      });

    }

  };

  // Format Order Date
  const formatDate = (date) => {

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric"
      }
    );

  };

  // Get Order Status Class
  const getStatusClass = (status) => {

    return status ? status.toLowerCase() : "";

  };

  return (

    <div className="history-page">

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "success" })}
      />

      {/* HISTORY HERO */}

      <section className="history-hero">

        <div className="history-hero-content">

          <p>YOUR FOOD JOURNEY</p>

          <h1>
            Your Order <span>History.</span>
          </h1>

          <span>
            Every order has a story. Revisit your favourite
            flavours and enjoy them again.
          </span>

        </div>

      </section>

      {/* ORDER HISTORY */}

      <section className="history-section">

        <div className="history-heading">

          <div>

            <p>MY ACCOUNT</p>

            <h2>Recent Orders</h2>

            <span>
              Track and manage your previous orders
            </span>

          </div>

          <div className="order-count">

            <h3>{orders.length}</h3>

            <span>Total Orders</span>

          </div>

        </div>

        <div className="orders-container">

          {loading ? (

            <p>Loading your orders...</p>

          ) : error ? (

            <p>{error}</p>

          ) : orders.length === 0 ? (

            <p>
              No orders found. Start ordering your favourite food!
            </p>

          ) : (

            orders.map((order) => (

              <div className="order-card" key={order.id}>

                <div className="order-top">

                  <div>

                    <span className="order-label">
                      ORDER ID
                    </span>

                    <h3>#IND{order.id}</h3>

                  </div>

                  <span
                    className={`order-status ${getStatusClass(
                      order.orderStatus
                    )}`}
                  >
                    {order.orderStatus}
                  </span>

                </div>

                <div className="order-details">

                  <div className="order-info">

                    <h3>
                      {order.items.length > 0
                        ? order.items
                            .map(item => item.foodName)
                            .join(", ")
                        : "Food items"}
                    </h3>

                    <p>
                      {formatDate(order.orderDate)}
                    </p>

                    <span>
                      {order.items.reduce(
                        (total, item) => total + item.quantity,
                        0
                      )} Items
                    </span>

                    <p>
                      Payment: {order.paymentMethod}
                    </p>

                    <p>
                      Payment Status: {order.paymentStatus}
                    </p>

                  </div>

                  <div className="order-price">

                    <span>TOTAL AMOUNT</span>

                    <h3>₹{order.totalAmount}</h3>

                  </div>

                </div>

                <div className="order-bottom">

                  <button
                    className="view-order-btn"
                    onClick={() => handleViewDetails(order)}
                  >
                    View Details →
                  </button>

                  {order.orderStatus === "PLACED" && (

                    <button
                      className="cancel-order-btn"
                      onClick={() => handleCancelOrder(order.id)}
                    >
                      Cancel Order
                    </button>

                  )}

                  {order.orderStatus === "DELIVERED" && (

                    <button className="reorder-btn">
                      Reorder +
                    </button>

                  )}

                </div>

              </div>

            ))

          )}

        </div>

        <div className="history-bottom">

          <p>
            Thank you for choosing Indus Restaurant!
          </p>

          <span>
            Good Food. Great Moments.
          </span>

        </div>

      </section>

    </div>

  );

}

export default History;
