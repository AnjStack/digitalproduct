import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import React, { useEffect, useState } from "react";
import AppContext from "./AppContext";
import axios from "axios";

const AppState = (props) => {
  const url = "http://localhost:1000/api";

  const [products, setProducts] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(
    localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))
      : null
  );
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [isAuthenticated, setAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

  useEffect(() => {
    if (isAuthenticated) {
      getCart();
    }
  }, [isAuthenticated]);

  // ✅ Register
  const register = async (name, email, password) => {
    try {
      const response = await axios.post(
        `${url}/user/register`,
        { name, email, password },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      toast.success(response.data.message || "Registered successfully!", {
        position: "top-left",
        autoClose: 5000,
        theme: "dark",
        transition: Bounce,
      });

      if (response.data.user) {
        setUser(response.data.user);
        localStorage.setItem("user", JSON.stringify(response.data.user));
      }

      if (response.data.token) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        setAuthenticated(true);
      }

      console.log("✅ Registered:", response.data);
    } catch (error) {
      const msg = error.response?.data?.message || "Registration failed!";
      console.error("❌ Registration error", error);
      toast.error(msg, {
        position: "top-left",
        theme: "dark",
        transition: Bounce,
      });
      throw error;
    }
  };

  // ✅ Login
  const login = async (email, password) => {
    try {
      const response = await axios.post(
        `${url}/user/login`,
        { email, password },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      toast.success(response.data.message || "Logged in successfully!", {
        position: "top-left",
        autoClose: 5000,
        theme: "dark",
        transition: Bounce,
      });

      if (response.data.user) {
        setUser(response.data.user);
        localStorage.setItem("user", JSON.stringify(response.data.user));
      }

      if (response.data.token) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        setAuthenticated(true);
      }

      console.log("🟢 Login success:", response.data);
      return "logged-in";
    } catch (error) {
      console.error("❌ Login error", error);
      toast.error("Login failed. Please check your credentials.", {
        position: "top-left",
        theme: "dark",
        transition: Bounce,
      });
      return "login-failed";
    }
  };

  // ✅ Logout
  const logout = () => {
    setUser(null);
    setToken(null);
    setAuthenticated(false);
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    toast.info("Logged out successfully", {
      position: "top-left",
      theme: "dark",
      transition: Bounce,
    });
  };

  // ✅ Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${url}/product/all`, {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        });

        setProducts(response.data.products);
        setFilterData(response.data.products);
      } catch (err) {
        console.error("🚨 Axios Error:", err);
      }
    };

    fetchProducts();
    userProfile();
    // eslint-disable-next-line
  }, [token]);

  //user profile
  const userProfile = async () => {
    try {
      const api = await axios.get(`${url}/user/profile`, {
        headers: {
          "Content-Type": "application/json",
          Auth: token,
        },
        withCredentials: true,
      });
      if (api.data.user) {
        setUser(api.data.user);
        setAuthenticated(true);
        localStorage.setItem("user", JSON.stringify(api.data.user));
      }
    } catch (err) {
      setUser(null);
      setAuthenticated(false);
      localStorage.removeItem("user");
      console.error("User profile fetch error:", err);
    }
  };

  //add to cart
  const addToCart = async (productId, tittle, price, imgSrc, qty) => {
    try {
      if (!token) return toast.error("Please login first!");

      const res = await axios.post(
        `${url}/cart/add`,
        { productId, tittle, price, imgSrc, qty },
        {
          headers: {
            "Content-Type": "application/json",
            Auth: token,
          },
          withCredentials: true,
        }
      );

      toast.success("Item added to cart");
      getCart(); // Refresh cart
    } catch (err) {
      console.error("Add to Cart Error:", err);
      toast.error("Failed to add item");
    }
  };

  // ✅ Get user cart
  const getCart = async () => {
    try {
      if (!token) return;

      const res = await axios.get(`${url}/cart/user`, {
        headers: {
          "Content-Type": "application/json",
          Auth: token,
        },
        withCredentials: true,
      });

      setCart(res.data.cart?.items || []);
    } catch (err) {
      console.error("Cart fetch error:", err);
      toast.error("Could not fetch cart");
    }
  };

  // ✅ Remove product from cart
  const removeFromCart = async (productId) => {
    try {
      if (!token) return;

      await axios.delete(`${url}/cart/remove/${productId}`, {
        headers: {
          "Content-Type": "application/json",
          Auth: token,
        },
        withCredentials: true,
      });

      toast.info("Item removed from cart");
      getCart();
    } catch (err) {
      console.error("Remove error:", err);
      toast.error("Could not remove item");
    }
  };

  // ✅ Clear Cart
  const clearCart = async () => {
    try {
      if (!token) return;

      await axios.delete(`${url}/cart/clear`, {
        headers: {
          "Content-Type": "application/json",
          Auth: token,
        },
        withCredentials: true,
      });

      toast.success("Cart cleared");
      getCart();
    } catch (err) {
      console.error("Clear cart error:", err);
      toast.error("Failed to clear cart");
    }
  };

  // ✅ Decrease quantity
  const decreaseFromCart = async (
    productId,
    qty,
    price,
    tittle,
    imgSrc,
    category = "default"
  ) => {
    try {
      if (!token) return;

      const res = await axios.post(
        `${url}/cart/low`,
        { productId, qty, price, tittle, imgSrc, category },
        {
          headers: {
            "Content-Type": "application/json",
            Auth: token,
          },
          withCredentials: true,
        }
      );

      toast.info("Cart updated");
      getCart();
    } catch (err) {
      console.error("Decrease error:", err);
      toast.error("Failed to update item");
    }
  };

  //  getUserId 
  const getUserId = async () => {
    try {
      if (!token) return null;
      const res = await axios.get(`${url}/user/profile`, {
        headers: {
          "Content-Type": "application/json",
          Auth: token,
        },
        withCredentials: true,
      });
      return res.data.user?._id || null;
    } catch (err) {
      return null;
    }
  };

 //address
const shippingAddress = async (fullName, address, city, state, country, pincode, phoneNumber) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      console.error("⚠️ Token missing. User not logged in.");
      return;
    }

    const res = await axios.post(
      "http://localhost:1000/api/address/add",
      {
        fullName,
        address,
        city,
        state,
        country,
        pincode,
        phoneNumber,
      },
      {
        headers: {
          "Content-Type": "application/json",
          // ✅ Tumhare backend ke hisaab se ye header sahi hai:
          Auth: token,
        },
        withCredentials: true,
      }
    );

    console.log("✅ Address Saved:", res.data);
    return res.data;
  } catch (err) {
    console.error("❌ Save shipping address error:", err.response?.data || err.message);
    throw err;
  }
};
//get user address
const getUserAddress = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      console.warn("⚠️ Token missing. User not logged in.");
      return null;
    }

    const res = await axios.get("http://localhost:1000/api/address/get", {
      headers: {
        "Content-Type": "application/json",
        Auth: token, 
      },
      withCredentials: true,
    });

    console.log(" Address fetched:", res.data.userAddress);
    return res.data.userAddress;
  } catch (err) {
    console.error("❌ Error fetching address:", err.response?.data || err.message);
    return null;
  }
};




  return (
    <AppContext.Provider
      value={{
        products,
        register,
        login,
        logout,
        clearCart,
        getCart,
        removeFromCart,
        decreaseFromCart,
        setAuthenticated,
        user,
        token,
        getUserId,
        addToCart,
        getUserAddress,
        url,
        cart,
        filterData,
        shippingAddress ,
        setFilterData,
        isAuthenticated,
      }}
    >
      {props.children}
      <ToastContainer />
    </AppContext.Provider>
  );
};

export default AppState;