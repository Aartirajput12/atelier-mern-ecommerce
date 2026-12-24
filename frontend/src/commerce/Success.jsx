import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Success() {
  const { state } = useLocation();

// state: Contains information sent from the previous page.
// order: Contains the actual order details.
// ?.: Optional chaining.

  const order = state?.order;

  return (
    <main style={{minHeight:"70vh",background:"#f7f4f0",display:"grid",placeItems:"center",padding:24}}>
      <section style={{background:"#fff",padding:"45px 30px",borderRadius:18,textAlign:"center",maxWidth:520,width:"100%",boxShadow:"0 18px 55px rgba(44,32,24,.09)"}}>
        <div style={{fontSize:48,color:"#39845b"}}>✓</div>
        <h1 style={{font:"600 34px Georgia,serif",color:"#2c2521"}}>Order confirmed!</h1>
        <p style={{color:"#81766e"}}>Thank you for shopping with atelier.</p>

        {/* If order information exists, display the order details. */}
        {order && <>
          <p><strong>Order ID:</strong> {order.orderId}</p>
          <p><strong>Total:</strong> ₹{Number(order.totalPrice).toLocaleString("en-IN")}</p>
          <p><strong>Payment:</strong> {order.paymentMethod}</p>
        </>}
        <div style={{display:"flex",justifyContent:"center",gap:10,flexWrap:"wrap",marginTop:18}}><Link to="/MyOrders" style={{display:"inline-block",background:"#a66c4d",color:"#fff",padding:"13px 22px",borderRadius:8,textDecoration:"none"}}>View my orders</Link><Link to="/" style={{display:"inline-block",background:"#29231f",color:"#fff",padding:"13px 22px",borderRadius:8,textDecoration:"none"}}>Continue shopping</Link></div>
      </section>
    </main>
  );
}
