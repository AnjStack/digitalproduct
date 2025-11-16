import React, { useState, useContext } from "react";
import AppContext from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


const Address = () => {
  const { shippingAddress ,getUserAddress} = useContext(AppContext); // from context
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    pincode: "",
    address: "",
    city: "",
    state: "",
    country: "India",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await shippingAddress(
        formData.fullName,
        formData.address,
        formData.city,
        formData.state,
        formData.country,
        formData.pincode,
        formData.phoneNumber
      );

      toast.success("Address saved successfully!");
      setFormData({
        fullName: "",
        phoneNumber: "",
        pincode: "",
        address: "",
        city: "",
        state: "",
        country: "India",
      });
      navigate("/cart/checkout");
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to save address");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh", backgroundColor: "#f8f9fa", padding: "20px" }}>
      <div className="card shadow p-4" style={{ width: "100%", maxWidth: "600px", borderRadius: "20px", backgroundColor: "#ffffff", border: "none", marginTop: "60px" }}>
        <h2 className="text-center mb-4" style={{ color: "#000", fontWeight: "700" }}>
          Shipping Address
        </h2>

        <form onSubmit={submitHandler}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="form-control custom-input" placeholder="e.g. Anjali Sharma" required />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Mobile Number</label>
            <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="form-control custom-input" placeholder="e.g. 9876543210" required />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Pincode</label>
            <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} className="form-control custom-input" placeholder="e.g. 110001" required />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Full Address</label>
            <textarea name="address" value={formData.address} onChange={handleChange} className="form-control custom-input" rows={3} placeholder="House No, Street, Landmark" required />
          </div>

          <div className="row mb-3">
            <div className="col">
              <label className="form-label fw-semibold">City</label>
              <input type="text" name="city" value={formData.city} onChange={handleChange} className="form-control custom-input" placeholder="e.g. New Delhi" required />
            </div>
            <div className="col">
              <label className="form-label fw-semibold">State</label>
              <input type="text" name="state" value={formData.state} onChange={handleChange} className="form-control custom-input" placeholder="e.g. Delhi" required />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Country</label>
            <input type="text" name="country" value={formData.country} className="form-control custom-input" disabled />
          </div>

          <button type="submit" className="btn w-100 fw-bold custom-btn" disabled={loading}>
            {loading ? "Saving..." : "Save Address"}
          </button>
        </form>
      </div>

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
          padding: 10px;
          font-size: 16px;
          transition: all 0.3s ease;
        }
        .custom-btn:hover {
          background-color: #333;
          color: #fff;
        }
        .form-label {
          font-size: 14px;
          color: #222;
        }
      `}</style>



<style>
{`
  .address-container {
    display: flex;
    justify-content: center;
    margin: 30px 0;
  }

  .use-old-address-btn {
    background-color: #f0ad4e;
    color: white;
    border: none;
    padding: 12px 24px;
    font-size: 16px;
    border-radius: 8px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    cursor: pointer;
    transition: background-color 0.3s ease, transform 0.2s ease;
  }

  .use-old-address-btn:hover {
    background-color: #ec971f;
    transform: translateY(-2px);
  }

  .use-old-address-btn:active {
    transform: translateY(0px);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  }
`}
</style>

    </div>
  );
};

export default Address;
