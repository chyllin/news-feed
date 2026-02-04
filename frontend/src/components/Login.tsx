import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Get stored user from localStorage
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      setError("No user found. Please sign up first.");
      return;
    }

    const parsedUser = JSON.parse(storedUser);

    // Check credentials
    if (parsedUser.email === email && parsedUser.password === password) {
      // Save logged-in user
      localStorage.setItem("loggedInUser", JSON.stringify(parsedUser));

      // Redirect based on role
      if (parsedUser.isAdmin) {
        navigate("/admin");      // Admin page
      } else {
        navigate("/dashboard");  // Normal user
      }
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">Login</button>
        </form>

        <p>
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
