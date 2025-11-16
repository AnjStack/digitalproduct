import React, { useContext, useEffect } from "react";
import AppContext from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { MinusCircle, PlusCircle, Trash2 } from "lucide-react";

const Cart = () => {
  const navigate = useNavigate();
  const {
    cart,
    getCart,
    addToCart,
    removeFromCart,
    decreaseFromCart,
    clearCart, // <-- yahan add kiya
  } = useContext(AppContext);

  useEffect(() => {
    getCart();
    // eslint-disable-next-line
  }, []);

  const getTotalAmount = () => {
    return cart.reduce((total, item) => total + item.price * item.qty, 0);
  };

  if (!cart || cart.length === 0) {
    return (
      <div className="cart-empty">
        🛒 Your cart is empty
      </div>
    );
  }

  return (
    <div className="cart-container">

      <div className="cart-left">
        <h2 className="cart-title">Shopping Cart ({cart.length})</h2>
        {cart.map((product) => (
          <div key={product._id} className="cart-item">
            <img src={product.imgSrc} alt={product.tittle} className="cart-img" />

            <div className="cart-info">
              <div className="cart-item-header">
                <div>
                  <h3>{product.tittle}</h3>
                  <p className="cart-category">{product.category}</p>
                  <p className="cart-price">₹{product.price}</p>
                </div>

                <div className="cart-controls">
                  <div className="cart-qty">
                    <button
                      onClick={() =>
                        decreaseFromCart(
                          product.productId,
                          1,
                          product.price,
                          product.tittle,
                          product.imgSrc
                        )
                      }
                    >
                      <MinusCircle size={20} />
                    </button>
                    <span>{product.qty}</span>
                    <button
                      onClick={() =>
                        addToCart(
                          product.productId,
                          product.tittle,
                          product.price,
                          product.imgSrc,
                          1
                        )
                      }
                    >
                      <PlusCircle size={20} />
                    </button>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(product.productId)}
                  >
                    <Trash2 size={18} /> Remove
                  </button>
                </div>
              </div>

              <div className="cart-subtotal">
                Subtotal: ₹{product.price * product.qty}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-right">
        <h3 className="summary-title">Price Details</h3>
        <div className="summary-row">
          <span>Price ({cart.length} items)</span>
          <span>₹{getTotalAmount()}</span>
        </div>
        <div className="summary-row">
          <span>Delivery Charges</span>
          <span className="free-delivery">Free</span>
        </div>
        <hr />
        <div className="summary-total">
          <span>Total Amount</span>
          <span>₹{getTotalAmount()}</span>
        </div>
        {/* Clear Cart Button */}
        <button
          onClick={clearCart}
          className="btn btn-danger mt-3"
          style={{
            backgroundColor: "#dc3545",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            fontWeight: "600",
            color: "#fff",
            cursor: "pointer",
            marginBottom: "10px"
          }}
        >
          Clear Cart
        </button>
        <button className="checkout-btn" onClick={() => navigate('./shipping')}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;