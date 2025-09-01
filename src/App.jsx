import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import AboutUsPage from './components/AboutUsPage';
import ServicesPage from './components/ServicesPage'; 
import BookingPage from './components/BookingPage';
import ContactPage from './components/ContactPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/book" element={<BookingPage />} />
        <Route path="/contact" element={<ContactPage />} /> {/* New route for About Us */}
        {/* Placeholders for other pages, will be replaced with actual components later */}
        <Route path="/services" element={
          <div className="min-h-screen flex flex-col justify-center items-center bg-light-neutral text-dark-neutral">
            <h1 className="text-5xl font-bold font-serif mb-4">Services Page (Coming Soon!)</h1>
            <p className="text-lg">Stay tuned for our exquisite range of treatments.</p>
          </div>
        } />
        <Route path="/contact" element={
          <div className="min-h-screen flex flex-col justify-center items-center bg-light-neutral text-dark-neutral">
            <h1 className="text-5xl font-bold font-serif mb-4">Contact Page (Coming Soon!)</h1>
            <p className="text-lg">Reach out to us for any inquiries.</p>
          </div>
        } />
        <Route path="/book" element={
          <div className="min-h-screen flex flex-col justify-center items-center bg-light-neutral text-dark-neutral">
            <h1 className="text-5xl font-bold font-serif mb-4">Booking Page (Coming Soon!)</h1>
            <p className="text-lg">Prepare for your luxurious experience.</p>
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;