import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Auth.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function Log() {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({
    mobile: location.state?.mobile || "",
    password: ""
  });
  const [message, setMessage] = useState(location.state?.signupMessage || "");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    if (!/^[0-9]{10}$/.test(form.mobile)) return setMessage("Enter your registered 10-digit mobile number.");

    setLoading(true);
    // This sends the mobile number and password to your Express backend.
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: form.mobile, password: form.password })
      });


      // Converts the backend response into a JavaScript object.If the login fails, an error is thrown and handled by catch.
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "Login failed.");

      localStorage.setItem("authToken", data.token);
      localStorage.setItem("loggedInUser", JSON.stringify(data.user));


      // Existing product components use this flag to check whether a user is signed in.
      localStorage.setItem("login", "true");
      

      // If role is admin, navigate to Admin Dashboard.Otherwise, navigate to the home page.

      navigate(data.user?.role === "admin" ? "/AdminDashboard" : "/", { replace: true });
    } catch (error) {
      setMessage(error.message || "Cannot connect to the server. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-panel">
        <div className="auth-art login-art">
          <span className="auth-eyebrow">WELCOME BACK</span>
          <h1>Good style<br />is always <em>in.</em></h1>
          <p>Log in to pick up where you left off and get back to the pieces you love.</p>
          <div className="auth-art-tag">A LITTLE SOMETHING FOR YOU</div>
        </div>
        <div className="auth-form-wrap">
          <Link className="auth-brand" to="/">atelier<span>.</span></Link>
          <h2>Welcome back</h2>
          <p className="auth-subtitle">Enter your details to access your account.</p>
          <form onSubmit={handleSubmit} className="auth-form">
            <label>Mobile number<input name="mobile" type="tel" inputMode="numeric" maxLength="10" value={form.mobile} onChange={handleChange} placeholder="Registered mobile number" autoComplete="username" required /></label>
            <label>Password<input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Your password" autoComplete="current-password" required /></label>
            {message && <p className="auth-message error" role="status">{message}</p>}
            <button className="auth-submit" type="submit" disabled={loading}>{loading ? "Signing in..." : "Log in"}</button>
          </form>
          <p className="auth-switch">New here? <Link to="/Sign">Create an account</Link></p>
          <Link className="auth-back" to="/">← Back to shopping</Link>
        </div>
      </section>
    </main>
  );
}
