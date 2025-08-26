import React, { useState } from "react";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md px-6 py-4 fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-900 flex items-center">
          Phammar<span className="text-cyan-500 text-3xl ml-1">+</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-10 items-center text-gray-700 font-medium">
          <a href="#" className="hover:text-blue-800">
            About Us
          </a>
          <a href="#" className="hover:text-blue-800">
            Products
          </a>
          <a href="#" className="hover:text-blue-800">
            Become a Distributor
          </a>
          <button className="bg-gray-100 text-blue-900 px-5 py-2 rounded-full">
            Login
          </button>
          <button className="bg-blue-900 text-white px-5 py-2 rounded-full">
            Get Started
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none"
            aria-label="Toggle Menu"
          >
            <svg
              className="w-6 h-6 text-blue-900"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col items-center bg-white rounded-lg shadow-lg py-4 space-y-4 text-gray-700 font-medium">
          <a href="#" className="hover:text-blue-800">
            About Us
          </a>
          <a href="#" className="hover:text-blue-800">
            Products
          </a>
          <a href="#" className="hover:text-blue-800">
            Become a Distributor
          </a>
          <button className="bg-gray-100 text-blue-900 px-5 py-2 rounded-full">
            Login
          </button>
          <button className="bg-blue-900 text-white px-5 py-2 rounded-full">
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
