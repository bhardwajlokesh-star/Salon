import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

function NavHeader() {
  const [isOpen, setIsOpen] = useState(false); // State for mobile menu

  return (
    <nav className="bg-white bg-opacity-95 shadow-lg py-4 px-4 md:px-6 sticky top-0 z-50 backdrop-blur-sm">
      <div className="flex justify-between items-center w-full max-w-7xl mx-auto">
        {/* Logo/Brand Name */}
        <Link to="/" className="text-2xl md:text-3xl font-serif font-bold text-dark-neutral hover:text-gold-accent transition-colors">
          The House of Lalita Devi
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex space-x-8 text-lg font-medium">
          <li className="relative group">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-dark-neutral hover:text-gold-accent transition-colors before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gold-accent before:transition-all before:duration-300 group-hover:before:w-full ${
                  isActive ? 'font-bold text-gold-accent before:w-full' : ''
                }`
              }
            >
              Home
            </NavLink>
          </li>
          <li className="relative group">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-dark-neutral hover:text-gold-accent transition-colors before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gold-accent before:transition-all before:duration-300 group-hover:before:w-full ${
                  isActive ? 'font-bold text-gold-accent before:w-full' : ''
                }`
              }
            >
              About Us
            </NavLink>
          </li>
          <li className="relative group">
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `text-dark-neutral hover:text-gold-accent transition-colors before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gold-accent before:transition-all before:duration-300 group-hover:before:w-full ${
                  isActive ? 'font-bold text-gold-accent before:w-full' : ''
                }`
              }
            >
              Services
            </NavLink>
          </li>
          <li className="relative group">
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `text-dark-neutral hover:text-gold-accent transition-colors before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gold-accent before:transition-all before:duration-300 group-hover:before:w-full ${
                  isActive ? 'font-bold text-gold-accent before:w-full' : ''
                }`
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>

        {/* Book Now Button for Desktop */}
        <Link to="/book" className="hidden md:block px-6 py-2 bg-gold-accent text-dark-neutral font-semibold rounded-full hover:bg-deep-rose hover:text-white transition-all shadow-lg">
          Book Now
        </Link>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-dark-neutral text-3xl focus:outline-none" onClick={() => setIsOpen(!isOpen)}>
          &#9776; {/* Hamburger icon */}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md rounded-b-lg pb-4 mt-2">
          <ul className="flex flex-col items-center space-y-4 text-dark-neutral text-lg">
            <li>
              <NavLink
                to="/"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block py-2 ${isActive ? 'font-bold text-gold-accent' : 'hover:text-gold-accent'}`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block py-2 ${isActive ? 'font-bold text-gold-accent' : 'hover:text-gold-accent'}`
                }
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/services"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block py-2 ${isActive ? 'font-bold text-gold-accent' : 'hover:text-gold-accent'}`
                }
              >
                Services
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block py-2 ${isActive ? 'font-bold text-gold-accent' : 'hover:text-gold-accent'}`
                }
              >
                Contact
              </NavLink>
            </li>
            <li>
              <Link
                to="/book"
                onClick={() => setIsOpen(false)}
                className="block mt-4 px-8 py-2 bg-gold-accent text-dark-neutral font-semibold rounded-full hover:bg-deep-rose hover:text-white transition-all shadow-md"
              >
                Book Now
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default NavHeader;