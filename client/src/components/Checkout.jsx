import React, { useContext, useEffect, useState } from "react";
import AppContext from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cart, getCart, getUserAddress } = useContext(AppContext);
  const [address, setAddress] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    getCart();
    fetchAddress();
  }, []);

  const fetchAddress = async () => {
    try {
      const res = await getUserAddress();
      if (res) {
        setAddress(res);
      }
    } catch (err) {
      console.error("Error fetching address:", err);
    }
  };

  const totalAmount = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const placeOrder = () => {
    alert("Order placed successfully!");
    navigate("/");
  };

  return (
    <div style={{ padding: "30px", backgroundColor: "#f9f9f9", minHeight: "100vh" }}>
      <h2 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "30px", marginTop:"100px"}} >Checkout</h2>

      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
        {/* Left: Address + Products */}
        <div style={{ flex: 2, display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Address */}
          <div
            style={{
              backgroundColor: "#fff",
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
            }}
          >
            <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>Shipping Address</h3>
            {address ? (
              <>
                <p><strong>Name:</strong> {address.fullName}</p>
                <p><strong>Phone:</strong> {address.phoneNumber}</p>
                <p>
                  <strong>Address:</strong> {address.address}, {address.city}, {address.state},{" "}
                  {address.pincode}, {address.country}
                </p>
              </>
            ) : (
              <p>No address found</p>
            )}
          </div>

          {/* Product List */}
          <div
            style={{
              backgroundColor: "#fff",
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
            }}
          >
            <h3>Your Products</h3>
            {cart.map((item) => (
              <div
                key={item._id}
                style={{
                  borderBottom: "1px solid #eee",
                  marginBottom: "10px",
                  paddingBottom: "10px",
                  display: "flex",
                  justifyContent: "space-between"
                }}
              >
                <div>
                  <p><strong>{item.tittle}</strong></p>
                  <p>₹{item.price} × {item.qty} = ₹{item.price * item.qty}</p>
                </div>
                <img
                  src={item.imgSrc}
                  alt={item.tittle}
                  style={{ width: "60px", height: "60px", objectFit: "contain" }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Total Summary */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            height: "fit-content"
          }}
        >
          <h3 style={{ marginBottom: "20px" }}>Price Details</h3>
          <p>Items: {cart.length}</p>
          <p>Total: ₹{totalAmount}</p>
          <p>
            Delivery: <strong style={{ color: "green" }}>Free</strong>
          </p>
          <hr style={{ margin: "10px 0" }} />
          <h4>Total Amount: ₹{totalAmount}</h4>
          <button
            onClick={placeOrder}
            disabled={!address}
            style={{
              marginTop: "20px",
              backgroundColor: "#1f3b45",
              color: "white",
              padding: "12px",
              width: "100%",
              border: "none",
              borderRadius: "5px",
              cursor: address ? "pointer" : "not-allowed"
            }}
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
