import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-dark-neutral text-light-neutral py-10 md:py-12 px-4 w-full">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Brand Info */}
        <div className="flex flex-col items-center md:items-start">
          <Link to="/" className="text-3xl font-serif font-bold text-gold-accent mb-4">
            Lalita Devi
          </Link>
          <p className="text-sm text-gray-400 mb-2">
            Experience Timeless Elegance.
          </p>
          <p className="text-sm text-gray-400">
            A legacy of beauty and care.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold font-serif text-gold-accent mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/about" className="text-gray-300 hover:text-gold-accent transition-colors text-sm">About Us</Link></li>
            <li><Link to="/services" className="text-gray-300 hover:text-gold-accent transition-colors text-sm">Our Services</Link></li>
            <li><Link to="/contact" className="text-gray-300 hover:text-gold-accent transition-colors text-sm">Contact</Link></li>
            <li><Link to="/book" className="text-gray-300 hover:text-gold-accent transition-colors text-sm">Book Appointment</Link></li>
          </ul>
        </div>

        {/* Contact Info & Social Media */}
        <div>
          <h3 className="text-xl font-semibold font-serif text-gold-accent mb-4">Get in Touch</h3>
          <p className="text-gray-300 text-sm mb-2">
            [Your Address Here], [City], [State] - [Pincode]
          </p>
          <p className="text-gray-300 text-sm mb-2">
            Phone: [Your Phone Number]
          </p>
          <p className="text-gray-300 text-sm mb-4">
            Email: <a href="mailto:info@lalitadevi.com" className="hover:text-gold-accent">info@lalitadevi.com</a>
          </p>
          <div className="flex justify-center md:justify-start space-x-4 text-2xl">
            {/* Replace with actual social media icons if you want, e.g., Font Awesome */}
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold-accent transition-colors"><i className="fab fa-facebook">F</i></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold-accent transition-colors"><i className="fab fa-instagram">I</i></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold-accent transition-colors"><i className="fab fa-twitter">T</i></a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} The House of Lalita Devi. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;