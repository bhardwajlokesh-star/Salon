import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import salonHeroBg from '../assets/salon-hero.jpg';

// Import the new components
import NavHeader from './NavHeader';
import Footer from './Footer';

// For subtle fade-in animation (keep this utility)
const FadeIn = ({ children, delay = 0, duration = 500 }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-opacity ease-in-out`}
      style={{
        opacity: isVisible ? 1 : 0,
        transitionDuration: `${duration}ms`,
      }}
    >
      {children}
    </div>
  );
};

function LandingPage() {
  return (
    <div className="landing-page min-h-screen w-full flex flex-col font-sans">
      <NavHeader /> {/* Reusable navigation header */}

      {/* Full-Screen Hero Section (Modified to remove duplicate nav) */}
      <header
        className="relative h-screen w-full bg-cover bg-center flex flex-col pt-[72px] md:pt-[88px]" // Adjust padding-top for nav height
        style={{ backgroundImage: `url(${salonHeroBg})` }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-dark-neutral bg-opacity-60"></div>

        {/* Hero Content - Adjusted for full screen height minus nav */}
        <div className="relative z-10 flex-grow flex flex-col justify-center items-center text-white px-4 text-center">
          <FadeIn delay={200}> {/* Reduced delay as NavHeader has its own */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-4 md:mb-6 leading-tight drop-shadow-lg">
              Timeless Beauty, Modern Style
            </h1>
          </FadeIn>
          <FadeIn delay={400}>
            <p className="text-lg md:text-xl lg:text-2xl mb-8 md:mb-12 max-w-2xl font-light drop-shadow-md">
              Welcome to The House of Lalita Devi & Lovebirds Family.
              A sanctuary where elegance meets exceptional care.
            </p>
          </FadeIn>
          <FadeIn delay={600}>
            <Link
              to="/book"
              className="px-8 py-4 bg-gold-accent text-dark-neutral text-xl md:text-2xl font-bold rounded-full hover:bg-light-neutral transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Book Your Appointment
            </Link>
          </FadeIn>
        </div>
      </header>

      {/* Social Proof/Features Section */}
      <section className="bg-light-neutral text-dark-neutral py-12 md:py-16 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-serif text-center mb-10 md:mb-12">Our Commitment</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <FadeIn delay={100} duration={800}>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="text-5xl text-gold-accent mb-4">&#9733;</div>
                <h3 className="text-xl font-semibold mb-2 font-serif">Experienced Stylists</h3>
                <p className="text-gray-600">Masterful craft, tailored to you.</p>
              </div>
            </FadeIn>
            <FadeIn delay={300} duration={800}>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="text-5xl text-gold-accent mb-4">&#10003;</div>
                <h3 className="text-xl font-semibold mb-2 font-serif">Hygienic Environment</h3>
                <p className="text-gray-600">Your health and comfort are our priority.</p>
              </div>
            </FadeIn>
            <FadeIn delay={500} duration={800}>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="text-5xl text-gold-accent mb-4">&#9829;</div>
                <h3 className="text-xl font-semibold mb-2 font-serif">Personalized Service</h3>
                <p className="text-gray-600">Dedicated attention, bespoke results.</p>
              </div>
            </FadeIn>
            <FadeIn delay={700} duration={800}>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="text-5xl text-gold-accent mb-4">&#x1F4AC;</div>
                <h3 className="text-xl font-semibold mb-2 font-serif">Client Testimonials</h3>
                <p className="text-gray-600">See what our cherished clients say.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <Footer /> {/* Reusable footer */}
    </div>
  );
}

export default LandingPage;