import React from 'react';
import NavHeader from './NavHeader'; // We'll create this reusable component
import Footer from './Footer';     // We'll create this reusable component
import aboutHeroImg from '../assets/about-hero.jpg'; // Placeholder for your About Us hero image

// Placeholder image URL - replace with your own
// const aboutHeroImg = 'https://images.unsplash.com/photo-1596464522979-b39d1b6e4e7c?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';


function AboutUsPage() {
  return (
    <div className="about-us-page min-h-screen flex flex-col font-sans bg-light-neutral text-dark-neutral">
      <NavHeader /> {/* Reusable navigation header */}

      <main className="flex-grow">
        {/* Hero section for About Us */}
        <section
          className="relative h-[60vh] md:h-[70vh] w-full bg-cover bg-center flex items-center justify-center text-white"
          style={{ backgroundImage: `url(${aboutHeroImg})` }}
        >
          <div className="absolute inset-0 bg-dark-neutral bg-opacity-60"></div>
          <div className="relative z-10 text-center px-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold drop-shadow-lg mb-4">
              Our Legacy, Your Beauty
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl font-light max-w-2xl mx-auto drop-shadow-md">
              A Journey of Passion, Precision, and Personalized Care.
            </p>
          </div>
        </section>

        {/* Detailed Narrative Section */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left Column: Image or key visual */}
            <div className="mb-8 lg:mb-0">
              <img
                src="https://images.unsplash.com/photo-1557018596-d868074d39f4?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Salon Interior with History"
                className="rounded-lg shadow-xl w-full h-auto object-cover max-h-[500px]"
              />
            </div>

            {/* Right Column: Text Content */}
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark-neutral mb-8">
                The Story of Lalita Devi
              </h2>
              <p className="text-lg leading-relaxed mb-6 text-gray-700">
                Founded in [Year of establishment, e.g., 1985] by the visionary Lalita Devi herself,
                our salon began as a humble endeavor driven by a singular passion: to
                elevate the art of beauty. Lalita Devi envisioned a space where traditional
                elegance met contemporary finesse, a place where every client felt cherished,
                understood, and exquisitely transformed.
              </p>
              <p className="text-lg leading-relaxed mb-6 text-gray-700">
                Over the decades, "The House of Lalita Devi" has flourished, becoming a beacon
                of trust and sophistication in the beauty industry. Our legacy is built upon
                unwavering principles of **integrity, innovation, and unparalleled client care**.
                We believe that true beauty transcends superficiality; it's about confidence,
                self-expression, and the joy of feeling your absolute best.
              </p>
              <p className="text-lg leading-relaxed mb-6 text-gray-700">
                In recent years, we've proudly expanded our family to include **"Lovebirds Family,"**
                a dedicated wing focused on holistic well-being and a broader spectrum of self-care.
                This extension embodies our commitment to nurturing both inner peace and outer radiance,
                ensuring a truly comprehensive experience for all who walk through our doors.
              </p>
              <p className="text-lg leading-relaxed text-gray-700">
                Today, guided by Lalita Devi's enduring spirit, our team of highly skilled
                stylists and therapists continues to uphold her foundational values. We blend
                time-honored techniques with cutting-edge trends, continuously investing
                in training and the finest products to deliver exceptional results.
                Come, be a part of our continuing story.
              </p>
            </div>
          </div>
        </section>

        {/* Values/Mission Section */}
        <section className="bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-serif font-bold text-dark-neutral mb-10">Our Values & Mission</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 border border-gold-accent rounded-lg shadow-md bg-light-neutral">
                <h3 className="text-2xl font-semibold font-serif text-gold-accent mb-4">Excellence</h3>
                <p className="text-gray-700">
                  Commitment to superior quality in every service and product.
                </p>
              </div>
              <div className="p-6 border border-gold-accent rounded-lg shadow-md bg-light-neutral">
                <h3 className="text-2xl font-semibold font-serif text-gold-accent mb-4">Care</h3>
                <p className="text-gray-700">
                  Personalized attention and a warm, inviting atmosphere for every client.
                </p>
              </div>
              <div className="p-6 border border-gold-accent rounded-lg shadow-md bg-light-neutral">
                <h3 className="text-2xl font-semibold font-serif text-gold-accent mb-4">Innovation</h3>
                <p className="text-gray-700">
                  Embracing new techniques and trends while honoring tradition.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer /> {/* Reusable footer */}
    </div>
  );
}

export default AboutUsPage;