"use client";
import useAuthStore from "@/store/authStore";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BsFillTagFill } from "react-icons/bs";
import { MdMailOutline } from "react-icons/md";
import { MdCardGiftcard } from "react-icons/md";
import { IoMdCart } from "react-icons/io";
import { FaRegUser } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import NavbarSelect from "./NavbarSelect";
import { FaPhoneVolume } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import MobileNavbar from "./MobileNavbar";
import logo from "../../../public/flexCartMarket.webp"

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isLoggedIn, isLoading, logout, getUserData } =
    useAuthStore();
  //console.log(LoggedInUser)
  useEffect(() => {
    getUserData();
  }, [isLoggedIn])

  return (
    <div>
      {/* offer and gift card navbar */}
      <div className="hidden lg:flex justify-between p-1 ml-10 mr-5 border-b-2 border-gray-100">
        <div className=""><div className="flex gap-1 items-center font-normal"><BsFillTagFill className="text-[1rem]"/><h6>get upto 25% cashback on first order</h6></div></div>
        <div className="flex gap-1"><MdMailOutline className="text-2xl text-black"/><h6>support@rafiulvai.com</h6><h6>|</h6> <MdCardGiftcard className="text-2xl text-black"/><h6>Gift Certificates</h6></div>  
      </div>

      <div className="absolute top-6 w-full lg:hidden">
        <MobileNavbar />
      </div>

      <div className="flex items-center justify-between p-4 bg-[#111010ea] text-white lg:p-5">
        <div className="flex items-center pl-8">
          <Image src={logo} alt="logo" loading="lazy"/>
        </div>

        {/* Menu part */}
        <div className="hidden lg:flex">
          <ul className="flex items-center gap-4 cursor-pointer">
            <li className="p-3 rounded-md hover:bg-amber-300 hover:text-black hover:font-normal hover:duration-700 hover:ease-in-out">About Us</li>
            <li className="p-3 rounded-md hover:bg-amber-300 hover:text-black hover:font-normal hover:duration-200 hover:ease-in-out">Contact Us</li>
            <li className="p-3 rounded-md hover:bg-amber-300 hover:text-black hover:font-normal hover:duration-200 hover:ease-in-out">Affiliate</li>
            <li className="p-3 rounded-md hover:bg-amber-300 hover:text-black hover:font-normal hover:duration-200 hover:ease-in-out">Return Policy</li>
            <li className="relative group p-3 rounded-md hover:bg-amber-300 hover:text-black hover:font-normal hover:duration-200 hover:ease-in-out">More

                <ul className="absolute top-13 -left-3 w-[180px] -translate-x-1/2 z-10 flex-col items-start bg-white text-black font-normal p-2 rounded-md invisible group-hover:visible shadow-lg transition-all duration-300 ease-in-out transform group-hover:translate-y-0 group-hover:opacity-100 opacity-0 -translate-y-2">
                  <li className="p-3 rounded-md w-full hover:bg-gray-100">Terms & Conditions</li>
                  <li className="p-3 rounded-md w-full hover:bg-gray-100">Shopping & returns</li>
                  <li className="p-3 rounded-md w-full hover:bg-gray-100">Blogs</li>
                </ul>

            </li>
          </ul>
        </div>

        {/* Search bar for medium and larger screens */}
        <div className="flex items-center gap-4 justify-center">
           <FaRegHeart className="hidden lg:flex w-5 h-5 hover:rotate-y-180 hover:duration-700 hover:ease-in-out hover:text-amber-300"/>
          {/* User menu */}
          <div className="relative flex flex-col items-center m-2 p-1">
  {/* Clickable area with better mobile support */}
  <button 
    className="flex cursor-pointer focus:outline-none z-11"
    onClick={() => setIsMenuOpen(!isMenuOpen)}
  >
    <FaRegUser className="w-5 h-5 hover:rotate-y-180 hover:duration-700 hover:ease-in-out hover:text-amber-300" />
  </button>

  {/* Dropdown menu */}
  {isMenuOpen && (
    <>
      {/* Clickable overlay to close menu when clicking outside */}
      <div 
        className="fixed inset-0 z-10 bg-transparent"
        onClick={() => setIsMenuOpen(false)}
        onTouchEnd={() => setIsMenuOpen(false)}
      />
      
      {/* Menu with proper z-index and positioning */}
      <div className="absolute top-full right-0 z-20 mt-2">
        {/* Arrow */}
        <div className="absolute -top-1 right-1 z-20 w-5 h-5 bg-white transform rotate-45 border-l-2 border-t-2 border-gray-400" />
        
        {/* Menu content */}
        <div className="relative z-20 bg-white border-2 border-gray-400 rounded-md p-4 w-36 text-black shadow-lg">
          {!isLoading && isLoggedIn ? (
            <ul className="space-y-2">
              <li><Link href="/" className="block cursor-pointer hover:bg-gray-100 p-1 rounded">Profile</Link></li>
              <li><Link href="/login" onClick={() => logout()} className="block cursor-pointer hover:bg-gray-100 p-1 rounded">Logout</Link></li>
              <li><Link href="/" className="block cursor-pointer hover:bg-gray-100 p-1 rounded">Setting</Link></li>
              <li className="lg:hidden"><Link href="/" className="block cursor-pointer hover:bg-gray-100 p-1 rounded">Favourite</Link></li>
            </ul>
          ) : (
            <ul className="space-y-2">
              <li><Link href="/register" className="block cursor-pointer hover:bg-gray-100 p-1 rounded">Register</Link></li>
              <li><Link href="/login" className="block cursor-pointer hover:bg-gray-100 p-1 rounded">Login</Link></li>
              <li><Link href="/" className="block cursor-pointer hover:bg-gray-100 p-1 rounded">Setting</Link></li>
              <li className="lg:hidden"><Link href="/" className="block cursor-pointer hover:bg-gray-100 p-1 rounded">Favourite</Link></li>
            </ul>
          )}
        </div>
      </div>
    </>
  )}
</div>

          <div className="flex justify-center align-middle hover:text-amber-300">
            <div className="relative">
              <div className="absolute -top-1 -right-2 bg-amber-50 w-4 h-4 rounded-full"><h6 className="text-xs font-bold text-black text-center">0</h6></div> 
              <IoMdCart className="w-7 h-7 hover:rotate-y-180 hover:duration-700 hover:ease-in-out"/>
            </div>
            <h6 className="hidden lg:block p-2 font-bold text-center">Cart</h6> 
          </div>
        </div>
      </div>

      {/* down navbar */}
      <div className="block lg:flex justify-around items-center bg-black p-3">
          <NavbarSelect /> 
          <div className="md:flex justify-center">
            <form className="flex bg-white rounded-md p-1 m-0.5 lg:w-4xl">
              <input className="bg-white rounded-xl p-3 w-4xl border-none focus:outline-none" type="text" placeholder="Search the store"/>
              <button className="flex justify-center items-center gap-2 px-8 bg-black text-white rounded-md p-3" type="submit"><FaSearch />Search</button>
            </form>
          </div>
          <div className="hidden lg:flex justify-center items-center text-white gap-4"><FaPhoneVolume className="text-2xl"/><h5>Whatsapp:<br/>0-199-564-6664</h5></div>  
          <div className="lg:flex text-black bg-white rounded-md lg:p-2 overflow-hidden">
            <div className="marquee">
              <MdCardGiftcard />
              <h5>Free shipping on order $99</h5>
            </div>
          </div>
      </div>
      

    </div>
  );
};

export default Navbar;