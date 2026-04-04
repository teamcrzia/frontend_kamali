import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Login.css";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validation
const validate = () => {
  let newErrors = {};

  if (!formData.email) {
    newErrors.email = "Please enter your email";
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = "Enter a valid email address";
  }

  if (!formData.password) {
    newErrors.password = "Please enter your password";
  } else if (formData.password.length < 6) {
    newErrors.password = "Password must be at least 6 characters";
  }

  return newErrors;
};

  // Handle submit
  const handleLogin = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("Login successful"); // later you can navigate
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Sign in</h2>
        <p className="subtitle">
          Welcome back! Please sign in to continue
        </p>

        <button className="google-btn">
          <img
            src="https://developers.google.com/identity/images/g-logo.png"
            alt="google"
          />
          Continue with Google
        </button>

        <div className="divider">
          <span></span>
          <p>or</p>
          <span></span>
        </div>

        {/* FORM START */}
        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={(e) => {
              handleChange(e);
              setErrors({ ...errors, email: "" });
            }}
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={(e) => {
              handleChange(e);
              setErrors({ ...errors, password: "" });
            }}
          />
          {errors.password && <p className="error">{errors.password}</p>}

          <button type="submit" className="continue-btn">
            Continue →
          </button>
        </form>
        {/* FORM END */}

        <p className="signup">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;