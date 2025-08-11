import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MdOutlineArrowForward } from 'react-icons/md';
import Link from 'next/link';
import { IoIosArrowDown } from 'react-icons/io';

const MobileNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleSubMenu = (menuName: string) => {
    setOpenSubMenu(openSubMenu === menuName ? null : menuName);
  };

  return (
    <div className="lg:hidden absolute top-1 left-0 w-full flex flex-col text-white z-10">
      {/* Top Bar */}
      <div className="flex justify-between items-center px-4 py-2">
        <button onClick={toggleMenu} className="focus:outline-none text-white">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <ul className="mt-2 space-y-3 text-base bg-white text-black rounded-md shadow-md p-4">
          {/* Product with Submenu */}
          <li
            className="cursor-pointer flex justify-between items-center gap-2"
            onClick={() => toggleSubMenu('product')}
          >
            <div className="flex items-center gap-2">
              <MdOutlineArrowForward />
              <Link href="/product">Product</Link> 
            </div>
            <IoIosArrowDown
              className={`${
                openSubMenu === 'product' ? 'rotate-180' : ''
              } transition-transform duration-300`}
            />
          </li>

          {/* Submenu items 1 */}
          {openSubMenu === 'product' && (
            <ul className="pl-6 mt-2 space-y-2">
              {['Gaming', 'Office', 'Accessories'].map((item, index) => (
                <li key={index}>
                  <Link
                    href={`/product/${item.toLowerCase()}`}
                    className="block px-2 py-1 rounded text-gray-800"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {/* Other Items */}
          <li
            className="cursor-pointer flex justify-between items-center gap-2"
            onClick={() => toggleSubMenu('headphones')}
          >
            <div className="flex items-center gap-2">
              <MdOutlineArrowForward />
              Headphones
            </div>
            <IoIosArrowDown
              className={`${
                openSubMenu === 'headphones' ? 'rotate-180' : ''
              } transition-transform duration-300`}
            />
          </li>
          {/* sub menu 2 */}
          {openSubMenu === 'headphones' && (
            <ul className="pl-6 mt-2 space-y-2">
              {['phone', 'tablet', 'laptop'].map((item, index) => (
                <li key={index}>
                  <Link
                    href={`/product/${item.toLowerCase()}`}
                    className="block px-2 py-1 rounded  text-gray-800"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <li className="cursor-pointer flex items-center gap-2"><MdOutlineArrowForward />Electronics</li>
          <li className="cursor-pointer flex items-center gap-2"><MdOutlineArrowForward />Fashion</li>
          <li className="cursor-pointer flex items-center gap-2"><MdOutlineArrowForward />Home & Garden</li>
          <li className="cursor-pointer flex items-center gap-2"><MdOutlineArrowForward />Sports</li>
          <li className="cursor-pointer flex items-center gap-2"><MdOutlineArrowForward />Toys</li>
        </ul>
      )}
    </div>
  );
};

export default MobileNavbar;
