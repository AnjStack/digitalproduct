import React from 'react'

const ClearCart = () => {
  return (
    <>
    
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
  }}
>
  Clear Cart
</button>

    </>
  )
}

export default ClearCart