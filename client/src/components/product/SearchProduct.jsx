import React, { useContext, useEffect, useState } from 'react';
import AppContext from '../../context/AppContext';
import { Link, useParams } from 'react-router-dom';

const SearchProduct = () => {
  const { products } = useContext(AppContext);
  const [searchProduct, setSearchProduct] = useState([]);
  const { term } = useParams();

  useEffect(() => {
    const filtered = products.filter((data) =>
      data?.tittle?.toLowerCase().includes(term.toLowerCase())
    );
    setSearchProduct(filtered);
  }, [term, products]);

  return (
    <div className='container text-center'>
     <h1 style={{
  marginTop: '110px',
  marginBottom: '16px',
  fontSize: '24px',
  fontWeight: '600',
  borderBottom: '2px solid #eee',
  paddingBottom: '8px',
  color: '#111'
}}>
  Related Products
</h1>


      {searchProduct.length === 0 ? (
        <p className="text-muted">No matching products found for "<strong>{term}</strong>"</p>
      ) : (
        <div className="row justify-content-center">
          {searchProduct.map((product) => (
            <div
              key={product._id}
              className="col-md-6 col-lg-4 d-flex justify-content-center align-items-stretch mb-4"
            >
              <div
                className="card shadow"
                style={{
                  width: "100%",
                  maxWidth: "400px",
                  borderRadius: "20px",
                  overflow: "hidden",
                  transition: "0.3s",
                }}
              >
                <Link
                  to={`/product/${product._id}`}
                  style={{
                    height: "300px",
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

                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{product.tittle}</h5>
                  <p className="card-text text-muted">
                    Best quality at the best price.
                  </p>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "15px",
                      marginTop: "15px",
                    }}
                  >
                    <button
                      className="btn btn-primary"
                      style={{
                        borderRadius: "30px",
                        padding: "10px 25px",
                        fontWeight: "500",
                      }}
                    >
                      ₹ {product.price}
                    </button>

                    <button
                      style={{
                        borderRadius: "30px",
                        padding: "10px 25px",
                        fontWeight: "500",
                        backgroundColor: "#fff",
                        color: "#dc3545",
                        border: "2px solid #dc3545",
                        cursor: "pointer",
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
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchProduct;
