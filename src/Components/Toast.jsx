
import React, { useEffect } from "react";
import "./Toast.css";

function Toast({ message, type = "success", onClose }) {

  useEffect(() => {

    if (!message) return;

    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);

  }, [message, onClose]);

  if (!message) return null;

  const icons = {
    success: "✓",
    error: "✕",
    info: "i"
  };

  return (

    <div className={`toast toast-${type}`}>

      <div className="toast-icon">
        {icons[type] || "i"}
      </div>

      <div className="toast-content">

        <h4>Indus Restaurant</h4>

        <p>{message}</p>

      </div>

      <button
        className="toast-close"
        onClick={onClose}
      >
        ×
      </button>

    </div>

  );
}

export default Toast;
