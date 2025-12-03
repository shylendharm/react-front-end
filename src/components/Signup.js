import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./login.css";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); // clear old messages

    // Basic frontend validation
    if (!name || !email || !password) {
      setMessage("Name, email, and password are required");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters long");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("Please enter a valid email address");
      return;
    }

    try {
      const res = await axios.post('/signup', {
        name,
        email,
        password,
      });

      if (res.data.success) {
        setMessage("Signup successful! You can now login.");

        // redirect to login after successful signup
        setTimeout(() => {
          navigate("/login");
        }, 1500);
      } else {
        setMessage(res.data.message || "Signup failed");
      }
    } catch (err) {
      if (err.response) {
        // Server responded with error status
        setMessage(err.response.data.message || "Signup failed");
      } else if (err.request) {
        // Request was made but no response received
        setMessage("Network error. Please check your connection.");
      } else {
        // Something else happened
        setMessage("An error occurred during signup");
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="icon">📝</div>
        <h2>Create Account</h2>
        <p>Sign up for a new account</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Sign up</button>
        </form>

        <p className="signup">
          Already have an account? <a href="/login">Sign in</a>
        </p>

        {message && <p className="msg">{message}</p>}
      </div>
    </div>
  );
}

export default Signup;