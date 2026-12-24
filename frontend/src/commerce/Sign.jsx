import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

// backend URL
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";                     

export default function Sign() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    age: "",
    mobile: "",
    password: "",
    cpass: ""
  });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(true);
//   This tracks whether the signup request is running. When the request starts(true):When it finishes(false):
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    // current:It copies the previous form data and updates only the changed field.
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    if (Number(form.age) < 18) 
      return 
    setMessage("You must be at least 18 years old.");
    if (!/^[0-9]{10}$/.test(form.mobile))
       return setMessage("Enter a valid 10-digit mobile number.");
    if (form.password.length < 8) 
      return 
    setMessage("Password must contain at least 8 characters.");
    if (form.password !== form.cpass)
       return 
      setMessage("Passwords do not match.");


      // frontend communicates with Express backend.
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          age: Number(form.age),
          mobile: form.mobile,
          password: form.password,
          cpass: form.cpass
        })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "Could not create your account.");
      setIsError(false);
      setMessage(data.message || "Account created. Please log in.");
      setTimeout(() => navigate("/Log", { state: { signupMessage: data.message || "Account created. Please log in.", mobile: form.mobile } }), 700);
    } catch (error) {
      setIsError(true);
      setMessage(error.message || "Cannot connect to the server. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-panel">
        <div className="auth-art">
          <span className="auth-eyebrow">YOUR STYLE, YOUR STORY</span>
          <h1>Find your<br /><em>everyday</em> favourite.</h1>
          <p>Create an account to save your cart and enjoy a smoother shopping experience.</p>
          <div className="auth-art-tag">NEW SEASON · NEW YOU</div>
        </div>


        <div className="auth-form-wrap">
          <Link className="auth-brand" to="/">atelier<span>.</span></Link>
          <h2>Create account</h2>
          <p className="auth-subtitle">Join us. It only takes a minute.</p>
          <form onSubmit={handleSubmit} className="auth-form">
            <label>
              Full name
              <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" autoComplete="name" minLength="2" maxLength="60" required />
              </label>

            <div className="auth-two-col">
              <label>
                Age
                <input name="age" type="number" min="18" value={form.age} onChange={handleChange} placeholder="18+" required />
                </label>


              <label>
                Mobile number
                <input name="mobile" type="tel" inputMode="numeric" maxLength="10" value={form.mobile} onChange={handleChange} placeholder="10-digit number" autoComplete="tel" required />
                </label>
            </div>


            <label>
              Password
              <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="At least 8 characters" autoComplete="new-password" minLength="8" required />
              </label>


            <label>
              Confirm password
              <input name="cpass" type="password" value={form.cpass} onChange={handleChange} placeholder="Enter password again" autoComplete="new-password" required />
              </label>

            {message && <p className={isError ? "auth-message error" : "auth-message success"} role="status">{message}</p>}
            <button className="auth-submit" type="submit" disabled={loading}>{loading ? "Creating account..." : "Create account"}</button>
          </form>
          <p className="auth-switch">Already have an account? <Link to="/Log">Log in</Link></p>
          <Link className="auth-back" to="/">← Back to shopping</Link>
        </div>
      </section>
    </main>
  );
}
