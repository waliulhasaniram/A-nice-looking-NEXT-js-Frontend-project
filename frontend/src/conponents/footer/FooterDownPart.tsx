import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { FaArrowCircleUp } from "react-icons/fa";
import { FaTruck, FaTags, FaHeadphones, FaDollarSign } from "react-icons/fa";
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcDiscover,
  FaCcAmex,
  // FaGooglePay,
} from "react-icons/fa";

export default function FooterDownPart() {
  return (
    <footer className="bg-[#201e1e] text-white text-sm">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 p-8">
        {/* Info */}
        <div>
          <h3 className="font-bold mb-3">Info</h3>
          <div className="flex items-start gap-2">
            <FaMapMarkerAlt className="mt-1" />
            <p>
              A-111, Acme Widgets <br />
              123 Widget Street <br />
              Acmeville, AC 12345 <br />
              United States of America
            </p>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <IoIosMail />
            <p>support@yourstore.com</p>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <FaPhoneAlt />
            <p className="font-bold">1-999-564-666</p>
          </div>
        </div>

        {/* Navigate */}
        <div>
          <h3 className="font-bold mb-3">Navigate</h3>
          <ul className="space-y-1 text-gray-400">
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">About Us</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Affiliate</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Terms & Conditions</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Blog</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Contact Us</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Return Policy</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Shipping & Returns</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Sitemap</li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-bold mb-3">Categories</h3>
          <ul className="space-y-1 text-gray-400">
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Shop All</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Gaming Accessories</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Speakers</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Office Electronics</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Video Games</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Headphones</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Electronic Accessories & Supplies</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Home Audio</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Camera & Photo</li>
            <li className="hover:text-white hover:cursor-pointer hover:duration-700 hover:ease-in-out">Television & Video</li>
          </ul>
        </div>

        {/* Popular Brands */}
        <div>
          <h3 className="font-bold mb-3">Popular Brands</h3>
          <div className="flex flex-wrap gap-2">
            {[
              "OFS",
              "Sagaform",
              "Lenovo Mobile",
              "Panasonic",
              "Mountain Climbing",
              "Premium Quality",
              "Trendyzone",
              "View All",
            ].map((brand) => (
              <span
                key={brand}
                className="bg-amber-300 text-black px-3 py-1 rounded text-xs cursor-pointer hover:shadow-md hover:shadow-[#ffeb35]"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Middle Feature Bar */}
      <div className="bg-[#292929] py-5 px-8 flex flex-wrap justify-around items-center gap-6">
        <div className="flex items-center gap-3">
          <FaTruck className="text-xl text-amber-300 hover:rotate-y-180 hover:duration-700 hover:ease-in-out" />
          <p>
            <span className="font-bold">Get Free Delivery</span> On Worldwide
          </p>
        </div>
        <div className="flex items-center gap-3">
          <FaTags className="text-xl text-amber-300 hover:rotate-y-180 hover:duration-700 hover:ease-in-out" />
          <p>
            <span className="font-bold">Save 15% When You</span> Use Credit Card
          </p>
        </div>
        <div className="flex items-center gap-3">
          <FaHeadphones className="text-xl text-amber-300 hover:rotate-y-180 hover:duration-700 hover:ease-in-out" />
          <p>
            <span className="font-bold">Best Support</span> 24/7 Free Support
          </p>
        </div>
        <div className="flex items-center gap-3">
          <FaDollarSign className="text-xl text-amber-300 hover:rotate-y-180 hover:duration-700 hover:ease-in-out" />
          <p>
            <span className="font-bold">Big Saving</span> At Lowest Price
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center py-4 px-8 text-xs border-t border-gray-800">
        <p>
          Powered by Waliul Hasan Iram © 2025 theme-flexcart-Waliul-Hasan.
        </p>
        <div className="flex gap-2 text-3xl">
          <FaCcAmex />
          <FaCcDiscover />
          <FaCcMastercard />
          <FaCcPaypal />
          <FaCcVisa />
          {/* <FaGooglePay /> */}
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button className="fixed bottom-5 right-5 bg-amber-300 text-black p-2 rounded-full shadow-lg z-10">
        <FaArrowCircleUp className="text-xl" />
      </button>
    </footer>
  );
}
