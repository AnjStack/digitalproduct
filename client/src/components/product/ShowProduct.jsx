import React, { useContext } from "react";
import AppContext from "../../context/AppContext";
import { Link } from "react-router-dom";


const ShowProduct = () => {
  const { products, filterData, addToCart } = useContext(AppContext);

  return (
    <>
      <div className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>
              Upgrade Your World with <span>Smart Digital Products</span>
            </h1>
            <p>
              Shop the latest gadgets — phones, laptops, accessories, and more.
              Powered by innovation, crafted for you.
            </p>
            <button className="shop-btn">Explore Now</button>
          </div>
        </div>
      </div>
      <div
        className="w-100 text-center text-light"
        style={{
          backgroundColor: "#ffc107",
          padding: "8px 0",
          fontWeight: "bold",
          fontSize: "15px",
          letterSpacing: "0.5px",
        }}
      >
        ⚡ Your One-Stop Digital Café – Online Forms, Registrations, Service
        Requests, CCTV Installations, and More!
      </div>

      <div className="container py-5">
        <div className="row justify-content-center">
          {products?.length === 0 ? (
            <h4 className="text-center text-muted">No products available</h4>
          ) : (
            filterData.map((product) => (
              <div
                key={product._id}
                className="col-sm-12 col-md-6 col-lg-4 d-flex justify-content-center mb-5"
              >
                <div
                  className="card shadow"
                  style={{
                    width: "100%",
                    maxWidth: "380px",
                    marginTop: "20px",
                    borderRadius: "20px",
                    overflow: "hidden",
                    transition: "transform 0.3s ease",
                  }}
                >
                  {/* Product Image */}
                  <Link
                    to={`/product/${product._id}`}
                    style={{
                      height: "280px",
                      backgroundColor: "#f1f1f1",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={product.imgSrc}
                      alt={product.tittle}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </Link>

                  {/* Product Details */}
                  <div className="card-body text-center px-4 py-3">
                    {/* Title */}
                    <h5
                      className="fw-bold text-dark"
                      style={{
                        fontSize: "1.3rem",
                        lineHeight: "1.4",
                        minHeight: "48px",
                      }}
                    >
                      {product.tittle}
                    </h5>

                    {/* Description */}
                    <p
                      className="text-muted small mt-2"
                      style={{
                        fontSize: "0.9rem",
                        minHeight: "40px",
                      }}
                    >
                      {product.description.length > 60
                        ? product.description.slice(0, 60) + "..."
                        : product.description}
                    </p>

                    {/* Price & Button Row */}
                    <div className="d-flex justify-content-center align-items-center gap-3 mt-3">
                      <span
                        className="badge bg-primary fs-6"
                        style={{
                          padding: "10px 18px",
                          borderRadius: "30px",
                        }}
                      >
                        ₹ {product.price}
                      </span>

                      <button
                        className="btn"
                        style={{
                          borderRadius: "30px",
                          padding: "10px 25px",
                          fontWeight: "500",
                          backgroundColor: "#fff",
                          color: "#dc3545",
                          border: "2px solid #dc3545",
                          transition: "all 0.3s ease",
                        }}
                        onMouseOver={(e) => {
                          e.target.style.backgroundColor = "#dc3545";
                          e.target.style.color = "#fff";
                        }}
                        onMouseOut={(e) => {
                          e.target.style.backgroundColor = "#fff";
                          e.target.style.color = "#dc3545";
                        }}
                        onClick={() =>
                          addToCart(
                            product._id,
                            product.tittle,
                            product.price,
                            product.imgSrc,
                            1
                          )
                        }
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Hover animation for card */}
        <style>{`
        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
        }
      `}</style>
      </div>
    </>
  );
};

export default ShowProduct;
