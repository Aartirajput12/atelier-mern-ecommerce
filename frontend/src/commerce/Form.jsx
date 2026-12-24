// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Form({ cartItems = [] }) {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({ email: "", mobile: "", address: "", state: "" });
//   const [errorMessage, setErrorMessage] = useState("");

//   const totalPrice = cartItems.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity || 1), 0);


//   // This function runs whenever the customer types something into an input field.current represents the previous form data.
//   // This is called the spread operator.It copies all the existing form values.
//   const handleChange = (event) => {
//     setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
//     setErrorMessage("");
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault();
//     if (!cartItems.length) {
//       setErrorMessage("Your cart is empty. Add a product before checkout.");
//       return;
//     }
//     if (!/^[0-9]{10}$/.test(formData.mobile)) {
//       setErrorMessage("Enter a valid 10-digit mobile number.");
//       return;
//     }

//     //But we are also sending some information along with navigation. 1. customerDetails: Customer's email, mobile number, address and state.
// // 2. totalPrice: Total amount calculated from cart items.
//     navigate("/Pay", { state: { customerDetails: formData, totalPrice } });
//   };

//   return (
//     <main className="checkout-page">
//       <style>{`
//         .checkout-page{min-height:calc(100vh - 76px);background:#f7f4f0;padding:45px 18px;display:grid;place-items:center}
//         .checkout-card{width:min(620px,100%);background:#fff;border-radius:18px;padding:clamp(24px,5vw,48px);box-shadow:0 18px 55px rgba(44,32,24,.09)}
//         .checkout-card h1{font:600 34px Georgia,serif;margin:0 0 8px;color:#2c2521}
//         .checkout-muted{color:#81766e;margin:0 0 28px}
//         .checkout-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
//         .checkout-field{display:grid;gap:7px;margin-bottom:16px;font-size:13px;font-weight:700;color:#554a43}
//         .checkout-field.full{grid-column:1/-1}
//         .checkout-field input,.checkout-field select{width:100%;box-sizing:border-box;padding:13px;border:1px solid #e3dcd5;border-radius:8px;font:14px Arial}
//         .checkout-summary{background:#f8f5f1;padding:15px;border-radius:10px;display:flex;justify-content:space-between;margin:12px 0 22px}
//         .checkout-submit{width:100%;border:0;background:#29231f;color:#fff;padding:15px;border-radius:9px;font-weight:700;cursor:pointer}
//         @media(max-width:520px){.checkout-grid{grid-template-columns:1fr}.checkout-field.full{grid-column:auto}}
//       `}</style>
//       <form className="checkout-card" onSubmit={handleSubmit}>
//         <h1>Delivery details</h1>
//         <p className="checkout-muted">Where should we send your order?</p>
//         <div className="checkout-grid">
//           <label className="checkout-field full">Email address
//             <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required />
//           </label>
//           <label className="checkout-field full">Mobile number
//             <input type="tel" name="mobile" inputMode="numeric" maxLength="10" value={formData.mobile} onChange={handleChange} placeholder="10-digit mobile number" required />
//           </label>
//           <label className="checkout-field full">Full delivery address
//             <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="House number, street, city, PIN code" required />
//           </label>
//           <label className="checkout-field full">State
//             <select name="state" value={formData.state} onChange={handleChange} required>
//               <option value="">Choose your state</option>
//               <option value="Chandigarh">Chandigarh</option>
//               <option value="Haryana">Haryana</option>
//               <option value="Punjab">Punjab</option>
//               <option value="Delhi">Delhi</option>
//               <option value="Other">Other</option>
//             </select>
//           </label>
//         </div>
//         <div className="checkout-summary"><span>{cartItems.length} product type(s)</span><strong>₹{totalPrice.toLocaleString("en-IN")}</strong></div>
//         {errorMessage && <p style={{color:"#b42318",fontSize:13}}>{errorMessage}</p>}
//         <button className="checkout-submit" type="submit">Continue to payment</button>
//       </form>
//     </main>
//   );
// }

import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Form({ cartItems = [] }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
    mobile: "",
    address: "",
    state: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  // Check whether customer clicked Buy Now or Add to Cart
  const checkoutItems = location.state?.buyNowItems || cartItems;

  // Calculate total price
  const totalPrice = checkoutItems.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity || 1),
    0
  );

  // Handle input changes
  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));

    setErrorMessage("");
  };

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!checkoutItems.length) {
      setErrorMessage(
        "Your cart is empty. Add a product before checkout."
      );
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.mobile)) {
      setErrorMessage("Enter a valid 10-digit mobile number.");
      return;
    }

    // Send products and customer details to Pay page
    navigate("/Pay", {
      state: {
        cartItems: checkoutItems,
        customerDetails: formData,
        totalPrice: totalPrice,
      },
    });
  };

  return (
    <main className="checkout-page">
      <style>{`
        .checkout-page {
          min-height: calc(100vh - 76px);
          background: #f7f4f0;
          padding: 45px 18px;
          display: grid;
          place-items: center;
        }

        .checkout-card {
          width: min(620px, 100%);
          background: #fff;
          border-radius: 18px;
          padding: clamp(24px, 5vw, 48px);
          box-shadow: 0 18px 55px rgba(44,32,24,.09);
        }

        .checkout-card h1 {
          font: 600 34px Georgia, serif;
          margin: 0 0 8px;
          color: #2c2521;
        }

        .checkout-muted {
          color: #81766e;
          margin: 0 0 28px;
        }

        .checkout-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .checkout-field {
          display: grid;
          gap: 7px;
          margin-bottom: 16px;
          font-size: 13px;
          font-weight: 700;
          color: #554a43;
        }

        .checkout-field.full {
          grid-column: 1/-1;
        }

        .checkout-field input,
        .checkout-field select {
          width: 100%;
          box-sizing: border-box;
          padding: 13px;
          border: 1px solid #e3dcd5;
          border-radius: 8px;
          font: 14px Arial;
        }

        .checkout-products {
          background: #f8f5f1;
          padding: 15px;
          border-radius: 10px;
          margin: 15px 0;
        }

        .checkout-product {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .checkout-product img {
          width: 65px;
          height: 75px;
          object-fit: cover;
          border-radius: 7px;
        }

        .checkout-product-info {
          flex: 1;
          font-size: 14px;
          color: #554a43;
        }

        .checkout-summary {
          background: #f8f5f1;
          padding: 15px;
          border-radius: 10px;
          display: flex;
          justify-content: space-between;
          margin: 12px 0 22px;
        }

        .checkout-submit {
          width: 100%;
          border: 0;
          background: #29231f;
          color: #fff;
          padding: 15px;
          border-radius: 9px;
          font-weight: 700;
          cursor: pointer;
        }

        @media(max-width:520px) {
          .checkout-grid {
            grid-template-columns: 1fr;
          }

          .checkout-field.full {
            grid-column: auto;
          }
        }
      `}</style>

      <form className="checkout-card" onSubmit={handleSubmit}>
        <h1>Delivery details</h1>

        <p className="checkout-muted">
          Where should we send your order?
        </p>

        {/* Customer details */}
        <div className="checkout-grid">
          <label className="checkout-field full">
            Email address

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="checkout-field full">
            Mobile number

            <input
              type="tel"
              name="mobile"
              inputMode="numeric"
              maxLength="10"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="10-digit mobile number"
              required
            />
          </label>

          <label className="checkout-field full">
            Full delivery address

            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="House number, street, city, PIN code"
              required
            />
          </label>

          <label className="checkout-field full">
            State

            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
            >
              <option value="">Choose your state</option>
              <option value="Chandigarh">Chandigarh</option>
              <option value="Haryana">Haryana</option>
              <option value="Punjab">Punjab</option>
              <option value="Delhi">Delhi</option>
              <option value="Other">Other</option>
            </select>
          </label>
        </div>

        {/* Selected products */}
        <h5>Order Summary</h5>

        <div className="checkout-products">
          {checkoutItems.map((item) => (
            <div className="checkout-product" key={item.id}>
              <img src={item.image} alt={item.name || "Product"} />

              <div className="checkout-product-info">
                <strong>{item.name || "Fashion Product"}</strong>

                <p>
                  Price: ₹{Number(item.price).toLocaleString("en-IN")}
                </p>

                <p>
                  Quantity: {item.quantity || 1}
                </p>
              </div>

              <strong>
                ₹
                {(
                  Number(item.price) * Number(item.quantity || 1)
                ).toLocaleString("en-IN")}
              </strong>
            </div>
          ))}
        </div>

        {/* Total price */}
        <div className="checkout-summary">
          <span>{checkoutItems.length} product type(s)</span>

          <strong>
            ₹{totalPrice.toLocaleString("en-IN")}
          </strong>
        </div>

        {/* Validation message */}
        {errorMessage && (
          <p style={{ color: "#b42318", fontSize: 13 }}>
            {errorMessage}
          </p>
        )}

        <button className="checkout-submit" type="submit">
          Continue to payment
        </button>
      </form>
    </main>
  );
}
