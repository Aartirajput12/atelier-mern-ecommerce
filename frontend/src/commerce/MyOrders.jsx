// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { apiRequest } from "./api";
// import "./AccountPages.css";

// const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;
// const dateText = (value) => new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

// export default function MyOrders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let active = true;
//     apiRequest("/api/orders/my")
//       .then((data) => { if (active) setOrders(data.orders || []); })
//       .catch((err) => { if (active) setError(err.message); })
//       .finally(() => { if (active) setLoading(false); });
//     return () => { active = false; };
//   }, []);

//   return <main className="account-page">
//     <div className="account-wrap">
//     <header className="account-heading">
//       <div>
//       <span className="account-eyebrow">YOUR ACCOUNT</span>
//       <h1>My Orders</h1>
//       <p>Track your purchases and revisit your order details.</p>
//       </div>

//       <Link className="account-btn" to="/">Continue shopping</Link></header>

//     {loading && <div className="account-panel">Loading your orders...</div>}
//     {error && <p className="account-error">{error}</p>}
//     {!loading && !error && orders.length === 0 && <section className="account-panel account-empty">
      
//       <h2 style={{fontFamily:"Georgia,serif"}}>No orders yet</h2>
//       <p className="account-muted">Your confirmed purchases will appear here.</p>
//       <Link className="account-btn" to="/">Explore the collection</Link></section>}
//     {!loading && orders.map((order) => <section className="account-panel" key={order._id}>
//       <div style={{display:"flex",justifyContent:"space-between",gap:15,flexWrap:"wrap",marginBottom:16}}><div>
//         <strong>Order #{order.orderId}</strong>
//         <p className="account-muted" style={{margin:"6px 0 0",fontSize:12}}>Placed on {dateText(order.createdAt)}</p>
//         </div>


//         <span className={`account-status ${String(order.status).toLowerCase()}`}>{order.status}</span></div>
//       <div className="order-items">{order.items.map((item, index) => <div className="order-item" key={`${order._id}-${index}`}>{item.image && 
//         <img src={item.image} alt={item.name} />}<div>
//         <strong style={{fontSize:13}}>{item.name}</strong>
//         <small>{item.quantity} × {money(item.price)}</small>
//         </div>
//         </div>)}
//         </div>


//       <div style={{borderTop:"1px solid #eee8e2",marginTop:17,paddingTop:14,display:"flex",justifyContent:"space-between",gap:10,flexWrap:"wrap",fontSize:13}}>
//         <span className="account-muted">{order.paymentMethod} · {order.paymentStatus}</span>
//         <strong>Total: {money(order.totalPrice)}</strong>
//         </div>
//       <p className="account-muted" style={{fontSize:12,marginBottom:0}}>Deliver to: {order.customerDetails?.address}, {order.customerDetails?.state}</p>
//     </section>)}
//   </div>
  
//   </main>;
// }

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "./api";
import "./AccountPages.css";

export default function MyOrders() {

  // Store all orders
  const [orders, setOrders] = useState([]);

  // Check loading status
  const [loading, setLoading] = useState(true);

  // Store error message
  const [error, setError] = useState("");

  // Fetch orders when page loads
  useEffect(() => {

    apiRequest("/api/orders/my")

    // .then() runs when the API request succeeds.
      .then((data) => {

   //saves the orders into the orders state If data.orders is available, use it. Otherwise, use an empty array. 
        setOrders(data.orders || []);
      })
      .catch((err) => {
        setError(err.message);
      })

      // The purpose of .finally() is to execute code after the API request finishes, whether the request is successful or fails.
      .finally(() => {
        setLoading(false);
      });

  }, []);

  // Convert price into Indian currency
  const money = (price) => {
    return "₹" + Number(price || 0).toLocaleString("en-IN");
  };

  // Convert date into readable format
  const dateText = (date) => {
    return new Date(date).toLocaleDateString("en-IN");
  };

  return (
    <main className="account-page">

      <div className="account-wrap">

        {/* Page Heading */}
        <header className="account-heading">

          <div>
            <span className="account-eyebrow">YOUR ACCOUNT</span>

            <h1>My Orders</h1>

            <p>
              Track your purchases and revisit your order details.
            </p>
          </div>

          <Link className="account-btn" to="/">
            Continue shopping
          </Link>

        </header>


        {/* Loading Message */}
        {loading && (
          <div className="account-panel">
            Loading your orders...
          </div>
        )}


        {/* Error Message */}
        {error && (
          <p className="account-error">
            {error}
          </p>
        )}


        {/* If No Orders Found */}
        {!loading && !error && orders.length === 0 && (

          <section className="account-panel account-empty">

            <h2 style={{ fontFamily: "Georgia, serif" }}>
              No orders yet
            </h2>

            <p className="account-muted">
              Your confirmed purchases will appear here.
            </p>

            <Link className="account-btn" to="/">
              Explore the collection
            </Link>

          </section>

        )}


        {/* Display All Orders */}
        {!loading && !error && orders.map((order) => (

          <section className="account-panel" key={order._id}>

            {/* Order Information */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 15,
                flexWrap: "wrap",
                marginBottom: 16
              }}
            >

              <div>

                <strong>Order #{order.orderId}</strong>

                <p className="account-muted" style={{ margin: "6px 0 0", fontSize: 12 }}>
                  Placed on {dateText(order.createdAt)}
                </p>

              </div>


{/* ?. is called optional chaining. It prevents an error if the status is missing. */}
              <span className={`account-status ${order.status?.toLowerCase()}`}>
                {order.status}
              </span>

            </div>


            {/* Products Inside Order */}
            <div className="order-items">

              {order.items.map((item, index) => (

                <div className="order-item" key={index}>

                  {item.image && (
                    <img src={item.image} alt={item.name} />
                  )}

                  <div>

                    <strong style={{ fontSize: 13 }}>
                      {item.name}
                    </strong>

                    <small>
                      {item.quantity} × {money(item.price)}
                    </small>

                  </div>

                </div>

              ))}

            </div>


            {/* Payment and Total */}
            <div
              style={{
                borderTop: "1px solid #eee8e2",
                marginTop: 17,
                paddingTop: 14,
                display: "flex",
                justifyContent: "space-between",
                gap: 10,
                flexWrap: "wrap",
                fontSize: 13
              }}
            >

              <span className="account-muted">
                {order.paymentMethod} · {order.paymentStatus}
              </span>

              <strong>
                Total: {money(order.totalPrice)}
              </strong>

            </div>


            {/* Delivery Address */}
            <p className="account-muted" style={{ fontSize: 12, marginBottom: 0 }}>
              Deliver to: {order.customerDetails?.address},{" "}
              {order.customerDetails?.state}
            </p>

          </section>

        ))}

      </div>

    </main>
  );
}
