
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import Toast from "./Toast";
import "./OrderDetails.css";

function OrderDetails() {

  const { orderId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Get selected order data from History page
  const order = location.state?.order;

  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [toast, setToast] = useState({
    message: "",
    type: "success"
  });

  useEffect(() => {

    const fetchAddress = async () => {

      if (!order) {
        setError("Order details are not available. Please open this page from Order History.");
        setLoading(false);
        return;
      }

      try {

        const response = await API.get(
          `/addresses/${order.addressId}`
        );

        setAddress(response.data);

      } catch (error) {

        console.error("Address Fetch Error:", error);
        setError("Unable to load delivery address.");

        setToast({
          message: "Unable to load delivery address.",
          type: "error"
        });

      } finally {

        setLoading(false);

      }

    };

    fetchAddress();

  }, [order]);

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

  if (!order) {

    return (

      <div className="order-details-page">

        <h2>Order details are not available.</h2>

        <button
          className="back-history-btn"
          onClick={() => navigate("/history")}
        >
          Back to Order History
        </button>

      </div>

    );

  }

  return (

    <div className="order-details-page">

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "success" })}
      />

      <div className="order-details-header">

        <p>INDUS RESTAURANT</p>

        <h1>Order Details</h1>

        <span>
          Complete information about your order
        </span>

      </div>

      <div className="order-details-content">

        <div className="details-top">

          <div>
            <span>ORDER ID</span>
            <h2>#IND{orderId}</h2>
          </div>

          <span className="details-status">
            {order.orderStatus}
          </span>

        </div>

        {/* ORDER INFORMATION */}

        <div className="details-section">

          <h3>Order Information</h3>

          <p>
            <strong>Order Date:</strong> {formatDate(order.orderDate)}
          </p>

          <p>
            <strong>Order Status:</strong> {order.orderStatus}
          </p>

          <p>
            <strong>Payment Method:</strong> {order.paymentMethod}
          </p>

          <p>
            <strong>Payment Status:</strong> {order.paymentStatus}
          </p>

        </div>

        {/* ORDERED ITEMS */}

        <div className="details-section">

          <h3>Ordered Items</h3>

          {order.items && order.items.length > 0 ? (

            order.items.map((item) => (

              <div className="details-item" key={item.id}>

                <div>
                  <h4>{item.foodName}</h4>
                  <p>Quantity: {item.quantity}</p>
                </div>

                <span>₹{item.price}</span>

              </div>

            ))

          ) : (

            <p>No order items available.</p>

          )}

        </div>

        {/* DELIVERY ADDRESS */}

        <div className="details-section">

          <h3>Delivery Address</h3>

          {loading ? (

            <p>Loading delivery address...</p>

          ) : error ? (

            <p>{error}</p>

          ) : address ? (

            <div className="delivery-address">

              <p>{address.fullName}</p>

              <p>{address.mobileNumber}</p>

              <p>{address.houseNumber}</p>

              <p>{address.street}</p>

              <p>
                {address.city}, {address.state}
              </p>

              <p>
                Pincode: {address.pincode}
              </p>

            </div>

          ) : (

            <p>Delivery address unavailable.</p>

          )}

        </div>

        {/* TOTAL */}

        <div className="details-total">

          <span>Total Amount</span>

          <h2>₹{order.totalAmount}</h2>

        </div>

        <button
          className="back-history-btn"
          onClick={() => navigate("/history")}
        >
          ← Back to Order History
        </button>

      </div>

    </div>

  );

}

export default OrderDetails;
