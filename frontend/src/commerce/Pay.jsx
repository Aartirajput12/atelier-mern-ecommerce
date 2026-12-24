// 
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { apiRequest } from "./api";

export default function Pay({ cartItems = [], setCartItems }) {
  const [paymentMethod, setPaymentMethod] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // Get checkout data from Form.jsx
  const customerDetails = location.state?.customerDetails;

  // Use products received from Form.jsx.
  // Fallback to cartItems if navigation state doesn't contain them.
  const checkoutItems = location.state?.cartItems || cartItems;

  // Calculate total price of checkout products
  const totalPrice = checkoutItems.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity || 1),
    0
  );

  const handleSubmit = async () => {
    if (!customerDetails) {
      setErrorMessage(
        "Checkout details are missing. Please go back and enter your delivery details."
      );
      return;
    }

    if (!checkoutItems.length) {
      setErrorMessage("Your cart is empty.");
      return;
    }

    if (!paymentMethod) {
      setErrorMessage("Please select a payment method.");
      return;
    }

    setPlacingOrder(true);

    try {
      const data = await apiRequest("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          items: checkoutItems,
          paymentMethod,
          customerDetails
        })
      });

      // Clear the main cart only after successful order placement
      setCartItems([]);

      navigate("/Success", {
        replace: true,
        state: {
          order: data.order
        }
      });

    } catch (error) {
      setErrorMessage(
        error.message || "Could not place your order. Please try again."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <main className="payment-page">
      <style>{`
        .payment-page{
          min-height:calc(100vh - 76px);
          background:#f7f4f0;
          display:grid;
          place-items:center;
          padding:35px 16px
        }
        .payment-card{
          width:min(470px,100%);
          background:#fff;
          border-radius:18px;
          padding:35px;
          box-shadow:0 18px 55px rgba(44,32,24,.09)
        }
        .payment-card h1{
          font:600 32px Georgia,serif;
          margin:0 0 8px
        }
        .payment-card>p{
          color:#81766e;
          margin:0 0 25px
        }
        .payment-option{
          display:flex;
          align-items:center;
          gap:12px;
          padding:16px;
          border:1px solid #e5ded7;
          border-radius:10px;
          margin:12px 0;
          cursor:pointer
        }
        .payment-option:has(input:checked){
          border-color:#a66c4d;
          background:#fbf6f2
        }
        .payment-option input{
          accent-color:#9b6449
        }
        .payment-total{
          display:flex;
          justify-content:space-between;
          padding:17px 0;
          margin-top:16px;
          border-top:1px solid #eee
        }
        .payment-submit{
          width:100%;
          padding:14px;
          border:0;
          border-radius:9px;
          background:#29231f;
          color:white;
          font-weight:700;
          cursor:pointer
        }
        .payment-submit:disabled{
          opacity:.6;
          cursor:not-allowed
        }
      `}</style>

      <section className="payment-card">
        <h1>Payment</h1>
        <p>Choose how you would like to pay.</p>

        {["Cash on Delivery", "UPI / Google Pay", "Credit / Debit Card", "Net Banking"].map((method) => (
          <label className="payment-option" key={method}>
            <input
              type="radio"
              name="payment"
              value={method}
              checked={paymentMethod === method}
              onChange={(event) => {
                setPaymentMethod(event.target.value);
                setErrorMessage("");
              }}
            />
            <span>{method}</span>
          </label>
        ))}

        <div className="payment-total">
          <span>Order total</span>
          <strong>₹{totalPrice.toLocaleString("en-IN")}</strong>
        </div>

        {errorMessage && (
          <p style={{ color: "#b42318", fontSize: 13 }}>
            {errorMessage}
          </p>
        )}

        <button
          className="payment-submit"
          onClick={handleSubmit}
          disabled={placingOrder}
        >
          {placingOrder ? "Confirming..." : "Place order"}
        </button>

        <p style={{ fontSize: 11, marginTop: 14 }}>
          Demo checkout: this saves your order in your account.
          No real card or UPI payment is processed.
        </p>
      </section>
    </main>
  );
}
