
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Address.css";
import API from "../services/api";
import Toast from "./Toast";

function Address() {

  const navigate = useNavigate();

  // Temporary user ID for testing
  const userId = 1;

  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [houseNumber, setHouseNumber] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [addressType, setAddressType] = useState("Home");

  // SAVED ADDRESS STATES
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [loading, setLoading] = useState(true);

  // TOAST STATE
  const [toast, setToast] = useState({
    message: "",
    type: "success"
  });

  // FETCH SAVED ADDRESSES
  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {

    try {

      const response = await API.get(
        `/addresses/user/${userId}`
      );

      setSavedAddresses(response.data);

      if (response.data.length > 0) {

        setSelectedAddress(response.data[0].id);
        setShowAddressForm(false);

      } else {

        setShowAddressForm(true);

      }

    } catch (error) {

      console.error("Error fetching addresses:", error);

      setToast({
        message: "Unable to load saved addresses.",
        type: "error"
      });

    } finally {

      setLoading(false);

    }

  };

  // SAVE NEW ADDRESS
  const handleAddress = async (e) => {

    e.preventDefault();

    if (!/^[0-9]{10}$/.test(mobileNumber)) {

      setToast({
        message: "Enter a valid 10-digit mobile number.",
        type: "error"
      });

      return;
    }

    if (!/^[0-9]{6}$/.test(pincode)) {

      setToast({
        message: "Enter a valid 6-digit pincode.",
        type: "error"
      });

      return;
    }

    const addressData = {
      userId,
      fullName,
      mobileNumber,
      houseNumber,
      street,
      city,
      state,
      pincode,
      addressType
    };

    try {

      const response = await API.post(
        "/addresses",
        addressData
      );

      const newAddress = response.data;

      console.log("Saved Address:", newAddress);

      // ADD NEW ADDRESS TO UI
      setSavedAddresses((previous) => [
        ...previous,
        newAddress
      ]);

      // SELECT NEW ADDRESS
      setSelectedAddress(newAddress.id);

      // HIDE FORM
      setShowAddressForm(false);

      setToast({
        message: "Address saved successfully!",
        type: "success"
      });

      // CLEAR FORM
      setFullName("");
      setMobileNumber("");
      setHouseNumber("");
      setStreet("");
      setCity("");
      setState("");
      setPincode("");
      setAddressType("Home");

    } catch (error) {

      console.error("Address Error:", error);

      if (error.response) {

        setToast({
          message: "Failed to save address: " + error.response.status,
          type: "error"
        });

      } else {

        setToast({
          message: "Unable to connect to server. Please try again.",
          type: "error"
        });

      }

    }

  };

  // CONTINUE TO PAYMENT
  const continueToPayment = () => {

    if (!selectedAddress) {

      setToast({
        message: "Please select a delivery address.",
        type: "error"
      });

      return;

    }

    const address = savedAddresses.find(
      (item) => item.id === selectedAddress
    );

    if (!address) {

      setToast({
        message: "Selected address not found.",
        type: "error"
      });

      return;
    }

    navigate("/payment", {
      state: {
        address: address,
        addressId: address.id
      }
    });

  };

  return (

    <div className="address-page">

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "success" })}
      />

      <div className="address-container">

        {/* IMAGE SECTION */}

        <div className="address-image-section">

          <div className="address-image-overlay">

            <span>YOUR DELIVERY ADDRESS</span>

            <h1>
              Happiness<br />
              Delivered to<br />
              Your Door.
            </h1>

            <p>
              Let us know where to deliver your favourite
              food. Freshly prepared and delivered with care.
            </p>

          </div>

        </div>

        {/* ADDRESS FORM SECTION */}

        <div className="address-form-section">

          <div className="address-form-wrapper">

            <div className="address-brand">
              INDUS<span>.</span>
            </div>

            <p className="address-tagline">
              DELIVERY INFORMATION
            </p>

            {loading ? (

              <h2>Loading saved addresses...</h2>

            ) : (

              <>

                {/* SAVED ADDRESS SECTION */}

                {!showAddressForm && savedAddresses.length > 0 && (

                  <>

                    <h2>Select Delivery Address</h2>

                    <p className="address-description">
                      Choose where you want your delicious food delivered.
                    </p>

                    {savedAddresses.map((address) => (

                      <div
                        key={address.id}
                        className="address-input-group"
                        style={{
                          border: selectedAddress === address.id
                            ? "2px solid #D96A2B"
                            : "1px solid #ddd",
                          padding: "15px",
                          borderRadius: "10px",
                          marginBottom: "15px"
                        }}
                      >

                        <label
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            cursor: "pointer"
                          }}
                        >

                          <input
                            type="radio"
                            name="selectedAddress"
                            checked={
                              selectedAddress === address.id
                            }
                            onChange={() =>
                              setSelectedAddress(address.id)
                            }
                          />

                          <strong>{address.addressType}</strong>

                        </label>

                        <p>{address.fullName}</p>

                        <p>
                          {address.houseNumber}, {address.street}
                        </p>

                        <p>
                          {address.city}, {address.state} - {address.pincode}
                        </p>

                        <p>
                          Mobile: {address.mobileNumber}
                        </p>

                      </div>

                    ))}

                    {/* ADD ONE MORE ADDRESS */}

                    <button
                      type="button"
                      className="address-submit-btn"
                      onClick={() => setShowAddressForm(true)}
                      style={{ marginBottom: "15px" }}
                    >
                      + Add One More Address
                    </button>

                    {/* CONTINUE TO PAYMENT */}

                    <button
                      type="button"
                      className="address-submit-btn"
                      onClick={continueToPayment}
                    >
                      Continue to Payment →
                    </button>

                  </>

                )}

                {/* ADD NEW ADDRESS FORM */}

                {showAddressForm && (

                  <>

                    <h2>Add Delivery Address</h2>

                    <p className="address-description">
                      Enter your details to receive your delicious food.
                    </p>

                    <form onSubmit={handleAddress}>

                      <div className="address-input-group">

                        <label>Full Name</label>

                        <input
                          type="text"
                          placeholder="Enter receiver name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          minLength="3"
                          required
                        />

                      </div>

                      <div className="address-input-group">

                        <label>Mobile Number</label>

                        <input
                          type="tel"
                          placeholder="Enter 10-digit mobile number"
                          value={mobileNumber}
                          onChange={(e) =>
                            setMobileNumber(
                              e.target.value.replace(/[^0-9]/g, "").slice(0, 10)
                            )
                          }
                          maxLength="10"
                          required
                        />

                      </div>

                      <div className="address-input-group">

                        <label>House / Flat Number</label>

                        <input
                          type="text"
                          placeholder="Enter house number"
                          value={houseNumber}
                          onChange={(e) => setHouseNumber(e.target.value)}
                          required
                        />

                      </div>

                      <div className="address-input-group">

                        <label>Street / Area</label>

                        <input
                          type="text"
                          placeholder="Enter street or area"
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                          required
                        />

                      </div>

                      <div className="address-input-group">

                        <label>City</label>

                        <input
                          type="text"
                          placeholder="Enter your city"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          required
                        />

                      </div>

                      <div className="address-input-group">

                        <label>State</label>

                        <input
                          type="text"
                          placeholder="Enter your state"
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          required
                        />

                      </div>

                      <div className="address-input-group">

                        <label>Pincode</label>

                        <input
                          type="text"
                          placeholder="Enter 6-digit pincode"
                          value={pincode}
                          onChange={(e) =>
                            setPincode(
                              e.target.value.replace(/[^0-9]/g, "").slice(0, 6)
                            )
                          }
                          maxLength="6"
                          required
                        />

                      </div>

                      <div className="address-input-group">

                        <label>Address Type</label>

                        <select
                          value={addressType}
                          onChange={(e) => setAddressType(e.target.value)}
                          required
                        >
                          <option value="Home">Home</option>
                          <option value="Work">Work</option>
                          <option value="Other">Other</option>
                        </select>

                      </div>

                      <button
                        type="submit"
                        className="address-submit-btn"
                      >
                        Save Address →
                      </button>

                    </form>

                    {/* BACK TO SAVED ADDRESSES */}

                    {savedAddresses.length > 0 && (

                      <button
                        type="button"
                        className="address-submit-btn"
                        onClick={() => setShowAddressForm(false)}
                        style={{ marginTop: "12px" }}
                      >
                        ← Back to Saved Addresses
                      </button>

                    )}

                  </>

                )}

              </>

            )}

            <p className="address-back-link">
              <Link to="/cart">← Back to Cart</Link>
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Address;
