import React, { useContext, useState, useEffect } from "react";
import AppContext from "../../context/AppContext";
import { Link, useNavigate } from "react-router-dom";


const Login = () => {
  const { login, user } = useContext(AppContext); //  login & user from context
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { email, password } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      return;
    }

    const result = await login(email, password);
    if (result === "logged-in") {
      setFormData({ email: "", password: "" });
      navigate("/"); // Redirect to home page after login
    }
  };

  // ⬇️ Redirect to register if user is NOT logged in after a few seconds
  useEffect(() => {
    if (!user) {
      const timeout = setTimeout(() => {
        navigate("/register");
      }, 10000); // 10 seconds
      return () => clearTimeout(timeout);
    }
  }, [user, navigate]);

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
        padding: "20px",
      }}
    >
      <div
        className="card shadow p-4"
        style={{
          width: "100%",
          maxWidth: "420px",
          borderRadius: "20px",
          backgroundColor: "#ffffff",
          border: "none",
          marginTop: "60px",
        }}
      >
        <h2 className="text-center mb-4" style={{ color: "#000", fontWeight: "700" }}>
          Login to Your Account
        </h2>

        <form onSubmit={submitHandler}>
          {/* Email */}
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email Address
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-envelope-fill text-muted"></i>
              </span>
              <input
                type="email"
                name="email"
                className="form-control border-start-0 custom-input"
                id="email"
                placeholder="you@example.com"
                value={email}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-lock-fill text-muted"></i>
              </span>
              <input
                type="password"
                name="password"
                className="form-control border-start-0 custom-input"
                id="password"
                placeholder="Enter a secure password"
                value={password}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Remember Me */}
          <div className="form-check mb-4">
            <input className="form-check-input" type="checkbox" id="rememberMe" />
            <label className="form-check-label" htmlFor="rememberMe">
              Remember me
            </label>
          </div>

          {/* Login Button */}
          <button type="submit" className="btn w-100 fw-bold custom-btn">
            Login
          </button>

          {/* Register Link */}
          <p className="text-center mt-4 mb-0" style={{ fontSize: "0.9rem" }}>
            Don’t have an account?{" "}
            <Link to="/register" className="text-decoration-none" style={{ color: "#000", fontWeight: "500" }}>
              Register here
            </Link>
          </p>
        </form>
      </div>

      {/* Styling */}
      <style>{`
        .custom-input:focus {
          box-shadow: none;
          border-color: #000;
        }

        .custom-input:hover {
          border-color: #000;
        }

        .custom-btn {
          background-color: #000;
          color: #fff;
          border-radius: 10px;
          transition: all 0.3s ease;
        }

        .custom-btn:hover {
          background-color: #333;
          color: #fff;
        }

        .input-group-text {
          border-right: none;
        }

        .form-control:focus {
          box-shadow: none;
        }
      `}</style>
    </div>
  );
};

export default Login;
