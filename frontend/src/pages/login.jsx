import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 const handleLogin = async (e) => {
  e.preventDefault();

  setError("");

  if (!email.trim() || !password.trim()) {
    setError("Please enter email and password.");
    return;
  }

  setLoading(true);

  try {
    const response = await fetch("http://localhost:8000/api-login/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
  email: email,
  password: password,
}),
    });

    const data = await response.json();

    if (response.ok) {
      navigate("/dashboard");
    } else {
      setError(data.error || "Invalid email or password.");
    }
  } catch (error) {
    console.error(error);
    setError("Unable to connect to the server.");
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="login-container">
      <div className="login-card">

        <h1 className="logo">TaskSphere</h1>

        <p className="subtitle">
          Welcome back! Sign in to continue.
        </p>

        <form onSubmit={handleLogin}>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>

           <input
  id="email"
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>
          </div>


          <div className="form-group">
           <label htmlFor="password">Password</label>

            <div className="password-wrapper">

              <input
              id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>
          </div>


          <div className="options">

            <label className="remember">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
              />

              Remember me
            </label>


            <a href="#" className="forgot">
              Forgot Password?
            </a>

          </div>


          {error && (
            <p className="error-message">
              {error}
            </p>
          )}


          <button
            className="login-btn"
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Sign In"}
          </button>


        </form>


        <div className="divider"></div>


        <p className="register">
          Don't have an account?
          <Link to="/register"> Create Account</Link>
        </p>


      </div>
    </div>
  );
}

export default Login;