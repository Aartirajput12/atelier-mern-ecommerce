import React from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";

export default function Nav5({ count = 0 }) {
  const navigate = useNavigate();
  useLocation(); // Re-render the account links after login/logout navigation.
  const user = JSON.parse(localStorage.getItem("loggedInUser") || "null");
  const isLoggedIn = Boolean(localStorage.getItem("authToken"));
  const isAdmin = user?.role === "admin";

  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("login");
    navigate("/", { replace: true });
  };

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#a66c4d" : "#39332f",
    textDecoration: "none",
    fontWeight: isActive ? 700 : 500
  });

  return (
    <header className="store-header">
      <style>{`
        .store-header{position:sticky;top:0;z-index:100;background:rgba(255,255,255,.96);backdrop-filter:blur(12px);border-bottom:1px solid #eee7e1}
        .store-nav{max-width:1280px;min-height:76px;margin:auto;padding:0 28px;display:flex;align-items:center;gap:30px}
        .store-logo{font:600 30px Georgia,serif;letter-spacing:-1px;color:#28211d;text-decoration:none;margin-right:auto}
        .store-logo span{color:#b77a58}
        .store-links{display:flex;align-items:center;gap:20px}
        .store-actions{display:flex;align-items:center;gap:15px}
        .store-action{border:0;background:none;color:#39332f;text-decoration:none;font:600 13px Arial;cursor:pointer}
        .store-pill{border:1px solid #d8c7bb;border-radius:30px;padding:10px 15px}
        .store-cart{position:relative;color:#28211d;text-decoration:none;font-size:21px;padding:6px}
        .store-cart-count{position:absolute;top:-4px;right:-7px;background:#a66c4d;color:white;border-radius:50%;min-width:19px;height:19px;padding:0 4px;display:grid;place-items:center;font:700 11px Arial}
        @media(max-width:700px){.store-nav{padding:12px 15px;min-height:unset;flex-wrap:wrap;gap:12px}.store-logo{font-size:26px}.store-links{order:3;width:100%;justify-content:center;gap:14px;flex-wrap:wrap}.store-links a{font-size:12px}.store-actions{gap:9px}.store-action{font-size:12px}.store-pill{padding:8px 11px}}
      `}</style>
      <nav className="store-nav">
        <NavLink className="store-logo" to="/">atelier<span>.</span></NavLink>
        <div className="store-links">
          <NavLink to="/" style={linkStyle}>Home</NavLink>
          {/* <NavLink to="/Addcart" style={linkStyle}>Cart</NavLink> */}
          <NavLink className="store-action" to="/WinterCollection">Winter Collection</NavLink>
          {isLoggedIn && <NavLink to="/MyOrders" style={linkStyle}>My Orders</NavLink>}
          {isLoggedIn && isAdmin && <NavLink to="/AdminDashboard" style={linkStyle}>Admin</NavLink>}
        </div>
        <div className="store-actions">
          {isLoggedIn ? (
            <>
              <span className="store-action">Hi, {user?.name || "Shopper"}</span>
              <button className="store-action store-pill" onClick={logout}>Log out</button>
            </>
          ) : (
            <>
              <NavLink className="store-action" to="/Log">Log in</NavLink>
              <NavLink className="store-action store-pill" to="/Sign">Create account</NavLink>
            </>
          )}
          <NavLink className="store-cart" to="/Addcart" aria-label="Shopping cart">
            ♡
            {count > 0 && <span className="store-cart-count">{count}</span>}
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
