import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); // clear old messages

    // Basic frontend validation
    if (!email || !password) {
      setMessage("Email and password are required");
      return;
    }

    try {
      const res = await axios.post('/login', {
        email,
        password,
      });

      if (res.data.success) {
        setMessage("Login successful!");

        // store user details
        localStorage.setItem("user", JSON.stringify(res.data.user));

        // redirect to dashboard
        setTimeout(() => {
          navigate("/dashboard");
        }, 800);
      } else {
        setMessage(res.data.message || "Login failed");
      }
    } catch (err) {
      if (err.response) {
        // Server responded with error status
        setMessage(err.response.data.message || "Invalid Credentials");
      } else if (err.request) {
        // Request was made but no response received
        setMessage("Network error. Please check your connection.");
      } else {
        // Something else happened
        setMessage("An error occurred. Please try again.");
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="icon">🔒</div>
        <h2>Welcome back</h2>
        <p>Sign in to your account</p>

        <form onSubmit={handleSubmit}>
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

          <div className="options">
            <div>
              <input type="checkbox" />
              <span> Remember me</span>
            </div>
            <a href="/">Forgot password?</a>
          </div>

          <button type="submit">Sign in</button>
        </form>

        <p className="signup">
          Don’t have an account? <a href="/signup">Sign up</a>
        </p>

        {message && <p className="msg">{message}</p>}
      </div>
    </div>
  );
}

export default Login;

