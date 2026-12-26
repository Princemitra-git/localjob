
import React, { useState } from "react";
import "./Login.css";

function Login({
  onLoginSuccess,
  onGoHome,
  onGoSignUp,
  onForgotPassword,
  loginRole = "user"
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password) {
      alert("Please enter username and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username: username.trim(),
            password: password,
            expectedRole: loginRole
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        if (data.code === "USER_NOT_FOUND") {
          alert("User not found. Please sign up.");
        } else if (data.code === "INVALID_PASSWORD") {
          alert("Password is incorrect.");
        } else if (data.code === "INVALID_USERNAME") {
          alert("Username can't match.");
        } else {
          alert(data.message || "Login failed.");
        }
        return;
      }

      alert("Login successful!");
      onLoginSuccess(data.user, data.token);

    } catch (error) {
      alert("Server can't connect. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-left">
        <button className="login-back" onClick={onGoHome}>
          ← Back to Home
        </button>

        <div className="login-brand">
          <h1>LocalJobs</h1>
          <h2>Find Your Dream Job</h2>
          <p>
            Connect with local companies and discover
            opportunities near you.
          </p>

          <div className="login-benefits">
            <p>✓ Find jobs near your location</p>
            <p>✓ Apply to trusted companies</p>
            <p>✓ Track your applications</p>
          </div>
        </div>
      </div>

      <div className="login-right">
        <form className="login-card" onSubmit={handleLogin}>

          <h2>
            {loginRole === "admin"
              ? "Admin Login"
              : loginRole === "employer"
                ? "Employer Login"
                : "User Login"}
          </h2>
          <p className="login-subtitle">
            Login to continue to your account.
          </p>

          <label>Username / Email</label>
          <input
            type="text"
            placeholder="Enter your username or email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label>Password</label>
          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <div className="login-options">
            <label className="remember-label">
              <input type="checkbox" />
              Remember Me
            </label>


            <span onClick={onForgotPassword}>
              Forgot Password?
            </span>
          </div>

          <button
            className="login-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="signup-text">
            Don't have an account?
            <span onClick={onGoSignUp}> Sign Up</span>
            {/* <span onClick={onGoSignUp}>Sign Up</span> */}
          </p>

        </form>
      </div>

    </div>
  );
}

export default Login;
