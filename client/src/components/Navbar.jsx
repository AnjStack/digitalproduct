import React, { useContext, useState } from "react";
import { Link, useNavigate,useLocation } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import AppContext from "../context/AppContext";
import {
  FaShoppingCart,
  FaUser,
  FaSignInAlt,
  FaUserPlus,
  FaSignOutAlt,
} from "react-icons/fa";
import SubFilterBar from "./SubFilter_bar";
import CartIcon from "./CartIcon";

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { setFilterData, products, user, logout, isAuthenticated,cart } =
    useContext(AppContext);
    // console.log("user cart = ",cart)

  const submitHandler = (e) => {
    e.preventDefault();

    const input = searchTerm.trim().toLowerCase();

    const filtered = products.filter((product) => {
      return (
        product.title?.toLowerCase().includes(input) ||
        product.description?.toLowerCase().includes(input) ||
        product.category?.toLowerCase().includes(input) ||
        product.company?.toLowerCase().includes(input)
      );
    });

    setFilterData(filtered);

    navigate(`/product/search/${searchTerm}`);
    setSearchTerm("");
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow">
        <div className="container-fluid">
          <Link to="/" className="navbar-brand fw-bold">
            🛒 E-COMMERCE
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
            aria-controls="navbarContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navbarContent">
            <form
              className="d-flex mx-auto my-2"
              onSubmit={submitHandler}
              role="search"
              style={{ maxWidth: "400px", width: "100%" }}
            >
              <input
                className="form-control me-2"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                aria-label="Search"
              />
              <button
                type="submit"
                className="btn d-flex align-items-center justify-content-center"
                style={{
                  backgroundColor: "#ffc107",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  color: "#fff",
                  transition: "all 0.3s ease",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                }}
              >
                <FiSearch size={20} style={{ marginRight: "5px" }} />
                <span style={{ fontWeight: "bold", fontSize: "15px" }}>
                  Search
                </span>
              </button>
            </form>

            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-2 text-center">
    <CartIcon itemCount={3} />


              {isAuthenticated ? (
                <>
                  <li className="nav-item">
                    <Link to="/profile" className="btn btn-outline-light w-100">
                      <FaUser className="me-1" /> {user?.name || "Profile"}
                    </Link>
                  </li>
                  <li className="nav-item">
                    <button
                      className="btn btn-outline-danger w-100"
                      onClick={logout}
                    >
                      <FaSignOutAlt className="me-1" /> Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <Link
                      to={"/login"}
                      className="btn btn-outline-success w-100"
                    >
                      <FaSignInAlt className="me-1" /> Login
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      to={"/register"}
                      className="btn btn-outline-primary w-100"
                    >
                      <FaUserPlus className="me-1" /> Sign Up
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
   

     
      
      <SubFilterBar />
     
    </>
  );
};

export default Navbar;
