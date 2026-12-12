
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Items from "./Components/Items";
import About from "./Components/About";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Home from "./Components/Home";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import History from "./Components/History";
import Cart from "./Components/Cart";
import Address from "./Components/Address";
import Payment from "./Components/Payment";
import OrderConfirmation from "./Components/OrderConfirmation";
import OrderDetails from "./Components/OrderDetails";
import MockPayment from "./Components/MockPayment";
import ProtectedRoute from "./Components/ProtectedRoute";


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/items" element={<Items />} />
<Route path="/items/:category" element={<Items />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
      

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/history" element={<History />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/address" element={<Address />} />
          <Route path="/mock-payment" element={<MockPayment />} />
          <Route path="/payment" element={<Payment />} />
          <Route
            path="/order-details/:orderId"
            element={<OrderDetails />}
          />
          <Route
            path="/order-confirmation"
            element={<OrderConfirmation />}
          />
        </Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
