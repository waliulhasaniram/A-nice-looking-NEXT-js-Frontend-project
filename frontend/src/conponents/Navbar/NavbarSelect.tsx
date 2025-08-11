import Link from 'next/link';
import { useState } from 'react';
import { RxHamburgerMenu } from 'react-icons/rx';
import { MdOutlineArrowForward } from 'react-icons/md';
import { IoIosArrowDown } from "react-icons/io";

const NavbarSelect = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="hidden lg:block relative font-bold">
      {/* Main dropdown toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center w-64 px-4 py-4 gap-3 text-black bg-amber-300 rounded-md"
      >
        <RxHamburgerMenu className='hover:rotate-x-180 hover:duration-700 hover:ease-in-out hover:cursor-pointer'/> SHOP BY CATEGORY
      </button>

      {/* Dropdown panel */}
      {isOpen && (
        <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-md z-10 text-sm">
          {/* Product with clickable Link + submenu */}
          <div className="relative group">
            <Link
              href="/product"
              className="flex justify-between items-center px-6 py-3 group-hover:bg-gray-100 text-gray-800 font-normal"
            >
              <span className="flex items-center gap-2" >
                <MdOutlineArrowForward /> Product
              </span>
              <IoIosArrowDown className="text-xs group-hover:-rotate-90 duration-700" />
            </Link>

            {/* Submenu on hover */}
            <div className="absolute top-0 left-full hidden group-hover:block bg-white shadow-lg rounded-md min-w-[180px] z-20">
              {['Gaming', 'Office', 'Accessories'].map((item, index) => (
                <Link
                  key={index}
                  href={`/product/${item.toLowerCase()}`}
                  className="block px-4 py-2 hover:bg-gray-100 text-gray-800"
                >
                  {item}
                </Link>
              ))}
            </div>

          </div>
          <div className="relative group">
            <Link
              href="/product"
              className="flex justify-between items-center px-6 py-3 group-hover:bg-gray-100 text-gray-800 font-normal"
            >
              <span className="flex items-center gap-2">
                <MdOutlineArrowForward /> Headphones
              </span>
              <IoIosArrowDown className="text-xs group-hover:-rotate-90 duration-700" />
            </Link>

            {/* Submenu on hover */}
            <div className="absolute top-0 left-full hidden group-hover:block bg-white shadow-lg rounded-md min-w-[180px] z-20">
              {['Gaming', 'Office', 'Accessories'].map((item, index) => (
                <Link
                  key={index}
                  href={`/product/${item.toLowerCase()}`}
                  className="block px-4 py-2 hover:bg-gray-100 text-gray-800"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
                    <div className="relative group">
            <Link
              href="/product"
              className="flex justify-between items-center px-6 py-3 group-hover:bg-gray-100 text-gray-800 font-normal"
            >
              <span className="flex items-center gap-2">
                <MdOutlineArrowForward /> Electronics
              </span>
              <IoIosArrowDown className="text-xs group-hover:-rotate-90 duration-700" />
            </Link>

            {/* Submenu on hover */}
            <div className="absolute top-0 left-full hidden group-hover:block bg-white shadow-lg rounded-md min-w-[180px] z-20">
              {['phone', 'tablet', 'laptop'].map((item, index) => (
                <Link
                  key={index}
                  href={`/product/${item.toLowerCase()}`}
                  className="block px-4 py-2 hover:bg-gray-100 text-gray-800"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {['Fashion', 'Home & Garden', 'Sports', 'Toys'].map((cat, index) => (
            <Link
              key={index}
              href="#"
              className="px-6 py-3 hover:bg-gray-100 text-gray-800 font-normal flex items-center gap-2"
            >
              <MdOutlineArrowForward /> {cat}
            </Link>
          ))}

          <div className="block lg:hidden">
          {['About Us', 'Contacts', 'Affiliate', 'Return Policy'].map((cat, index) => (
            <Link
              key={index}
              href="#"
              className="px-6 py-3 hover:bg-gray-100 text-gray-800 font-normal flex items-center gap-2"
            >
              <MdOutlineArrowForward /> {cat}
            </Link>
          ))}

          {/* more */}
          <div className="relative group">
            <Link
              href="/product"
              className="flex justify-between items-center px-6 py-3 group-hover:bg-gray-100 text-gray-800 font-normal"
            >
              <span className="flex items-center gap-2">
                <MdOutlineArrowForward /> More
              </span>
              <IoIosArrowDown className="text-xs group-hover:-rotate-90 duration-700" />
            </Link>

            {/* Submenu on hover */}
            <div className="absolute top-0 left-full hidden group-hover:block bg-white shadow-lg rounded-md min-w-[180px] z-20">
              {['Terms & Conditions', 'Terms & Conditions', 'Blogs'].map((item, index) => (
                <Link
                  key={index}
                  href={`/product/${item.toLowerCase()}`}
                  className="block px-4 py-2 hover:bg-gray-100 text-gray-800"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>

        </div>
      )}
    </div>
  );
};

export default NavbarSelect;
