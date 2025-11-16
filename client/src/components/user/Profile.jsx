import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout, shippingAddress, getUserAddress } = useAppContext();

  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: user.name || "",
        email: user.email || "",
      }));
    }
  }, [user]);

  const fetchSavedAddress = async () => {
    try {
      const address = await getUserAddress();
      if (address) {
        setForm((prev) => ({
          ...prev,
          street: address.street || "",
          city: address.city || "",
          state: address.state || "",
          postalCode: address.postalCode || "",
          country: address.country || "",
        }));
      }
    } catch (err) {
      console.error("Failed to fetch saved address", err);
    }
  };

  useEffect(() => {
    fetchSavedAddress();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await shippingAddress({
        street: form.street,
        city: form.city,
        state: form.state,
        postalCode: form.postalCode,
        country: form.country,
      });
      alert("Profile updated successfully!");
      setEditMode(false);
    } catch (err) {
      console.error("Error saving profile", err);
    }
  };

  return (
    <div className="min-h-screen px-4 py-10 bg-gradient-to-br from-[#0f1c24] to-[#1f3b45] text-white">
      <div className="max-w-3xl mx-auto bg-[#13232e] shadow-lg rounded-xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">My Profile</h1>
          <button
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded"
            onClick={() => setEditMode(!editMode)}
          >
            {editMode ? "Cancel" : "Edit"}
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              disabled={!editMode}
              className="w-full px-4 py-2 rounded bg-[#1a2b36] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-600"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              disabled
              className="w-full px-4 py-2 rounded bg-[#1a2b36] border border-gray-600 text-gray-400 cursor-not-allowed"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Street</label>
              <input
                type="text"
                name="street"
                value={form.street}
                onChange={handleChange}
                disabled={!editMode}
                className="w-full px-4 py-2 rounded bg-[#1a2b36] border border-gray-600"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">City</label>
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                disabled={!editMode}
                className="w-full px-4 py-2 rounded bg-[#1a2b36] border border-gray-600"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">State</label>
              <input
                type="text"
                name="state"
                value={form.state}
                onChange={handleChange}
                disabled={!editMode}
                className="w-full px-4 py-2 rounded bg-[#1a2b36] border border-gray-600"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Postal Code</label>
              <input
                type="text"
                name="postalCode"
                value={form.postalCode}
                onChange={handleChange}
                disabled={!editMode}
                className="w-full px-4 py-2 rounded bg-[#1a2b36] border border-gray-600"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Country</label>
              <input
                type="text"
                name="country"
                value={form.country}
                onChange={handleChange}
                disabled={!editMode}
                className="w-full px-4 py-2 rounded bg-[#1a2b36] border border-gray-600"
              />
            </div>
          </div>

          {editMode && (
            <button
              type="submit"
              className="mt-6 bg-emerald-600 hover:bg-emerald-700 px-6 py-2 rounded text-white font-medium"
            >
              Save Changes
            </button>
          )}
        </form>

        <hr className="my-8 border-gray-600" />

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white"
          >
            Orders
          </button>
          <button
            onClick={() => navigate("/wishlist")}
            className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded text-white"
          >
            Wishlist
          </button>
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
