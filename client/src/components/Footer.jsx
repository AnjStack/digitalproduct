import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0f1c24] text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Logo & About */}
        <div>
          <h1 className="text-2xl font-bold text-cyan-400">YourShop</h1>
          <p className="mt-3 text-sm text-gray-400">
            Your one-stop shop for everything you love. Quality products, great prices, and fast delivery.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-cyan-400">Home</a></li>
            <li><a href="/shop" className="hover:text-cyan-400">Shop</a></li>
            <li><a href="/about" className="hover:text-cyan-400">About Us</a></li>
            <li><a href="/contact" className="hover:text-cyan-400">Contact</a></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Customer Service</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="/faq" className="hover:text-cyan-400">FAQ</a></li>
            <li><a href="/returns" className="hover:text-cyan-400">Returns</a></li>
            <li><a href="/shipping" className="hover:text-cyan-400">Shipping Info</a></li>
            <li><a href="/privacy" className="hover:text-cyan-400">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Follow Us</h2>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-cyan-400 hover:text-white transition">
              <FaFacebookF />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-cyan-400 hover:text-white transition">
              <FaTwitter />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-cyan-400 hover:text-white transition">
              <FaInstagram />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-cyan-400 hover:text-white transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-8 pt-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} YourShop. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
