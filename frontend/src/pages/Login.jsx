import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.email) newErrors.email = "Please enter your email";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Enter a valid email address";

    if (!formData.password) newErrors.password = "Please enter your password";
    else if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";

    return newErrors;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // Store auth state
      localStorage.setItem("isLoggedIn", "true");
      // Extract name from email (before @) as display name
      const displayName = formData.email.split("@")[0];
      localStorage.setItem("userName", displayName);
      navigate("/");
    }
  };

  const handleGoogleSignIn = () => {
    setGoogleLoading(true);
    // Simulate OAuth network request
    setTimeout(() => {
      setGoogleLoading(false);
      // Store auth state
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", "Google User");
      navigate("/");
    }, 1500);
  };

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ margin: "auto" }}>
        <h2>Welcome Back</h2>
        <p className="auth-subtitle">Log in to unleash your SmartAI.</p>

        <button 
          className={`google-btn ${googleLoading ? "loading" : ""}`} 
          onClick={handleGoogleSignIn}
          disabled={googleLoading}
        >
          {googleLoading ? (
            <div className="spinner"></div>
          ) : (
            <>
              <img src="https://developers.google.com/identity/images/g-logo.png" alt="Google" />
              Continue with Google
            </>
          )}
        </button>

        <div className="auth-divider">
          <span></span>
          <p>or</p>
          <span></span>
        </div>

        <form onSubmit={handleLogin}>
          <div className={`input-group ${errors.email ? "error" : ""}`}>
            <label>Email Address</label>
            <input
              className="auth-input"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="auth-error">{errors.email}</p>}
          </div>

          <div className={`input-group ${errors.password ? "error" : ""}`}>
            <label>Password</label>
            <input
              className="auth-input"
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <p className="auth-error">{errors.password}</p>}
          </div>

          <button type="submit" className="auth-submit-btn">
            Sign In
          </button>
        </form>

        <p className="auth-footer">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;