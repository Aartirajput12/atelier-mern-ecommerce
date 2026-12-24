


import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      style={{
        marginTop: "50px",
        padding: "50px 60px 20px",
        color: "white",
        backgroundImage: `
          linear-gradient(rgba(103, 75, 66, 0.82), rgba(31, 8, 1, 0.88)),
          url("https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D")
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "30px"
      }}>

        {/* ABOUT */}
        <div style={{ maxWidth: "250px" }}>
          <h3 style={{ color: "#D8A68C" }}>atelier.</h3>
          <p style={{ color: "#eeeeee", lineHeight: "1.7" }}>
            Discover the latest fashion trends and shop
            beautiful women's clothing for every occasion.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4>Quick Links</h4>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/Product1" style={linkStyle}>Tops</Link>
          <Link to="/Product2" style={linkStyle}>Dresses</Link>
          <Link to="/Product3" style={linkStyle}>Lehenga</Link>
          <Link to="/Product55" style={linkStyle}>Cord Sets</Link>
          <Link to="/Addcart" style={linkStyle}>My Cart</Link>
          <Link to="/WinterCollection" style={linkStyle}>Winter Collection</Link>
        </div>

        {/* CUSTOMER SERVICE */}
        <div>
          <h4>Customer Service</h4>
          <Link to="/Contact" style={linkStyle}>Contact Us</Link>
          <Link to="/About" style={linkStyle}>About Us</Link>
          <Link to="/Services" style={linkStyle}>Our Services</Link>
          <Link to="/MyOrders" style={linkStyle}>My Orders</Link>
        </div>

        {/* CONTACT */}
        <div>
          <h4>Contact Us</h4>
          <p style={textStyle}>womenfashion@gmail.com</p>
          <p style={textStyle}>+91 98765 43210</p>
          <p style={textStyle}>India</p>
        </div>

      </div>

      <hr style={{
        borderColor: "rgba(255,255,255,0.3)",
        marginTop: "30px"
      }} />

      <div style={{
        textAlign: "center",
        color: "#eeeeee",
        paddingTop: "10px"
      }}>
        © 2026 Atelier. All Rights Reserved.
      </div>
    </footer>
  );
};

const linkStyle = {
  display: "block",
  color: "#eeeeee",
  textDecoration: "none",
  marginTop: "12px",
  fontSize: "14px"
};

const textStyle = {
  color: "#eeeeee",
  fontSize: "14px",
  marginTop: "12px"
};

export default Footer;
