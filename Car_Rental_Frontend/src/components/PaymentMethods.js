import React from "react";
import { SiMastercard, SiVisa, SiPaypal } from "react-icons/si";
import '../styles/PaymentMethods.css';



const PaymentMethods = () => {
  return (
    <div className="payment-methods">
      <h3>Choose Payment Method</h3>
      <div className="payment-buttons">
        <button className="payment-btn mastercard">
          <SiMastercard size={24} style={{ marginRight: "8px" }} />
          Mastercard
        </button>
        <button className="payment-btn visa">
          <SiVisa size={24} style={{ marginRight: "8px" }} />
          Visa
        </button>
        <button className="payment-btn paypal">
          <SiPaypal size={24} style={{ marginRight: "8px" }} />
          Paypal
        </button>
      </div>
    </div>
  );
};

export default PaymentMethods;
