import React, { useContext } from "react";
import {
  MdPhoneAndroid,
  MdLaptop,
  MdCameraAlt,
  MdHeadphones,
  MdFilterNone,
} from "react-icons/md";
import { FaRupeeSign } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import AppContext from "../context/AppContext";

const SubFilterBar = () => {
  const { setFilterData, products } = useContext(AppContext);
  const location = useLocation();

  // ✅ Yeh check karega ki kya hum "/" route par hain
  if (location.pathname !== "/") {
    return null; // agar kisi aur route par hain toh kuch bhi render mat karo
  }

  const filterbyCategory = (key) => {
    if (key === "all") {
      setFilterData(products);
    } else if (key === "under-1599") {
      setFilterData(products.filter((data) => data.price < 1599));
    } else if (key === "under-9999") {
      setFilterData(products.filter((data) => data.price < 9999));
    } else if (key === "under-199") {
      setFilterData(products.filter((data) => data.price < 199));
    } else {
      setFilterData(
        products.filter(
          (data) =>
            data.category &&
            data.category.toLowerCase() === key.toLowerCase()
        )
      );
    }
  };

  const items = [
    { label: "No Filter", icon: <MdFilterNone />, key: "all" },
    { label: "Mobiles", icon: <MdPhoneAndroid />, key: "mobile" },
    { label: "Laptops", icon: <MdLaptop />, key: "laptop" },
    { label: "Accessory", icon: <MdCameraAlt />, key: "accessory" },
    { label: "CCTV", icon: <MdHeadphones />, key: "cctv" },
    { label: "Below 1599", icon: <FaRupeeSign />, key: "under-1599" },
    { label: "Below 9999", icon: <FaRupeeSign />, key: "under-9999" },
    { label: "Below 199", icon: <FaRupeeSign />, key: "under-199" },
  ];

  return (
    <div className="filter-bar">
      {items.map((item) => (
        <div
          key={item.key}
          className="filter-card"
          onClick={() => filterbyCategory(item.key)}
          style={{ cursor: "pointer" }}
        >
          <div className="icon">{item.icon}</div>
          <div className="label">{item.label}</div>
        </div>
      ))}
    </div>
  );
};

export default SubFilterBar;
