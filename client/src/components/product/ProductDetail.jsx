import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import RelatedProduct from "./RelatedProduct";

const ProductDetail = () => {
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  const url = "http://localhost:1000/api";

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const api = await axios.get(`${url}/product/${id}`, {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        });
        setProduct(api.data.product);
      } catch (err) {
        console.error("🚨 Axios Error:", err);
      }
    };
    fetchProduct();
  }, [id]);

  return (
    <>
    <div>
      {product && (
        <div
          className="container-fluid"
          style={{
            background: "#f7f9fc",
            padding: "50px 0",
            minHeight: "100vh",
            fontFamily: "'Segoe UI', sans-serif",
          }}
        >
          <div
            className="container"
            style={{
              maxWidth: "1200px",
              background: "#fff",
              borderRadius: "20px",
              boxShadow: "0 10px 25px rgba(0, 0, 0, 0.08)",
              padding: "40px",
            }}
          >
            <div className="row g-5 align-items-center">
              {/* Image Section */}
              <div className="col-lg-6 col-md-12 text-center">
                <img
                  src={product.imgSrc}
                  alt={product.tittle}
                  style={{
                    width: "100%",
                    maxWidth: "400px",
                    height: "auto",
                    borderRadius: "20px",
                    objectFit: "contain",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                  }}
                />
              </div>

              {/* Info Section */}
              <div className="col-lg-6 col-md-12">
                <h1 style={{ fontSize: "2.5rem", fontWeight: "700", marginBottom: "20px" }}>
                  {product.tittle}
                </h1>
                <p
                  style={{
                    fontSize: "1.1rem",
                    color: "#555",
                    lineHeight: "1.8",
                    marginBottom: "25px",
                  }}
                >
                  {product.description}
                </p>
                <h3
                  style={{
                    fontSize: "1.8rem",
                    color: "#28a745",
                    fontWeight: "600",
                    marginBottom: "30px",
                  }}
                >
                  ₹ {product.price}
                </h3>

                <div className="d-flex gap-3 flex-wrap">
                  <button
                    className="btn btn-outline-primary"
                    style={{
                      padding: "12px 30px",
                      borderRadius: "50px",
                      fontWeight: "600",
                      fontSize: "1rem",
                    }}
                  >
                    Buy now
                  </button>
                  <button
                    className="btn btn-danger"
                    style={{
                      padding: "12px 30px",
                      borderRadius: "50px",
                      fontWeight: "600",
                      fontSize: "1rem",
                      boxShadow: "0 4px 15px rgba(220, 53, 69, 0.3)",
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
      <RelatedProduct category= {product?.category}/>
    </>
  );
};

export default ProductDetail;
