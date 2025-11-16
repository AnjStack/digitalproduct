import React, { useContext, useState } from "react";
import AppContext from "../../context/AppContext";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const { register } = useContext(AppContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { name, email, password } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      return;
    }

    try {
      const result = await register(name, email, password);

      if (result === "user-exists") {
        navigate("/login");
      } else if (result === "registered") {
        setFormData({ name: "", email: "", password: "" });
      }
    } catch (err) {
      console.error("Registration failed:", err);
    }
  };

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
          Create Your Account
        </h2>

        <form onSubmit={submitHandler}>
          {/* Name */}
          <div className="mb-3">
            <label htmlFor="name" className="form-label fw-semibold">
              Full Name
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-person-fill text-muted"></i>
              </span>
              <input
                type="text"
                name="name"
                className="form-control border-start-0 custom-input"
                id="name"
                placeholder="Enter your full name"
                value={name}
                onChange={handleChange}
              />
            </div>
          </div>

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

          {/* Register Button */}
          <button type="submit" className="btn w-100 fw-bold custom-btn">
            Register
          </button>

          {/* Login Link */}
          <p className="text-center mt-4 mb-0" style={{ fontSize: "0.9rem" }}>
            Already have an account?{" "}
            <Link to="/login" className="text-decoration-none" style={{ color: "#000", fontWeight: "500" }}>
              Log in here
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

export default Register;
