import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Brand */}
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="Emmanuel Zagmills Real Estate"
            className="h-10 w-auto object-contain"
          />
          <span className="text-xl font-bold text-primary hidden sm:block">
            Emmanuel Zagmills
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-gray-700 hover:text-primary transition">
            Home
          </Link>
          <Link to="/properties" className="text-gray-700 hover:text-primary transition">
            Properties
          </Link>
          <Link to="/contact" className="text-gray-700 hover:text-primary transition">
            Contact
          </Link>
          <a
            href="tel:+233246482828"
            className="bg-primary text-white px-4 py-2 rounded-xl hover:bg-secondary transition"
          >
            Call Us
          </a>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 hover:text-primary focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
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
        <div className="md:hidden bg-white shadow-md px-6 py-4 flex flex-col space-y-4">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="text-gray-700 hover:text-primary transition"
          >
            Home
          </Link>
          <Link
            to="/properties"
            onClick={() => setIsOpen(false)}
            className="text-gray-700 hover:text-primary transition"
          >
            Properties
          </Link>
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="text-gray-700 hover:text-primary transition"
          >
            Contact
          </Link>
          <a
            href="tel:+233501234567"
            onClick={() => setIsOpen(false)}
            className="bg-primary text-white px-4 py-2 rounded-xl hover:bg-secondary transition text-center"
          >
            Call Us
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
