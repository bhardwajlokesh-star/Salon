import React from 'react';
import { Link } from 'react-router-dom';
import NavHeader from './NavHeader';
import Footer from './Footer';

// Dummy data for services. In a real application, this would come from an API.
const serviceCategories = [
  {
    name: "Hair Care & Styling",
    description: "Transform your look with our expert hair services, from cuts and coloring to treatments and styling.",
    icon: "✂️", // Placeholder for an actual icon
    services: [
      { id: "hair-cut", name: "Designer Haircut", price: "₹800", description: "Personalized cut by our senior stylists." },
      { id: "hair-color", name: "Global Hair Color", price: "₹3500", description: "Vibrant, long-lasting color application." },
      { id: "hair-spa", name: "Luxury Hair Spa", price: "₹1500", description: "Deep conditioning for healthy, shiny hair." },
      { id: "blowdry", name: "Professional Blow Dry", price: "₹500", description: "Perfect finish for any occasion." },
    ]
  },
  {
    name: "Skin Care & Facials",
    description: "Rejuvenate your skin with our range of facials and treatments, tailored to your skin type.",
    icon: "✨", // Placeholder for an actual icon
    services: [
      { id: "facial-gold", name: "24k Gold Facial", price: "₹2500", description: "Luxurious anti-aging treatment." },
      { id: "facial-detan", name: "De-Tan Facial", price: "₹1800", description: "Brightens and evens skin tone." },
      { id: "clean-up", name: "Express Clean Up", price: "₹1000", description: "Quick refresh for glowing skin." },
      { id: "body-wax", name: "Full Body Waxing", price: "₹1200", description: "Smooth and silky skin." },
    ]
  },
  {
    name: "Nail Care & Art",
    description: "Pamper your hands and feet with our manicures, pedicures, and stunning nail art.",
    icon: "💅", // Placeholder for an actual icon
    services: [
      { id: "mani", name: "Classic Manicure", price: "₹600", description: "Basic nail and hand care." },
      { id: "pedi", name: "Deluxe Pedicure", price: "₹900", description: "Relaxing foot soak and treatment." },
      { id: "gel-nails", name: "Gel Nail Extensions", price: "₹1800", description: "Durable and stylish nail enhancements." },
    ]
  },
  {
    name: "Massage & Wellness",
    description: "Unwind and de-stress with our therapeutic massages and wellness treatments.",
    icon: "🧘", // Placeholder for an actual icon
    services: [
      { id: "massage-back", name: "Back & Neck Massage (30min)", price: "₹1000", description: "Targeted relief for tension." },
      { id: "massage-aroma", name: "Aromatherapy Massage (60min)", price: "₹2500", description: "Full body relaxation with essential oils." },
      { id: "head-massage", name: "Indian Head Massage (20min)", price: "₹700", description: "Stimulates scalp and promotes relaxation." },
    ]
  }
];

function ServicesPage() {
  return (
    <div className="services-page min-h-screen flex flex-col font-sans bg-light-neutral text-dark-neutral">
      <NavHeader />

      <main className="flex-grow">
        {/* Services Hero Section */}
        <section className="relative bg-gradient-to-r from-gold-accent to-deep-rose py-20 md:py-28 text-center text-white">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 drop-shadow-lg">
              Our Exquisite Services
            </h1>
            <p className="text-lg md:text-xl font-light max-w-2xl mx-auto drop-shadow-md">
              Discover a world of beauty and relaxation tailored just for you.
            </p>
          </div>
        </section>

        {/* Services Categories */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {serviceCategories.map(category => (
            <div key={category.name} className="mb-16 md:mb-20 last:mb-0">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark-neutral text-center mb-10">
                {category.icon} {category.name}
              </h2>
              <p className="text-xl text-gray-700 text-center mb-12 max-w-3xl mx-auto">
                {category.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {category.services.map(service => (
                  <div key={service.id} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 flex flex-col">
                    <h3 className="text-2xl font-semibold font-serif text-dark-neutral mb-3">{service.name}</h3>
                    <p className="text-gray-600 mb-4 flex-grow">{service.description}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-xl font-bold text-gold-accent">{service.price}</span>
                      {/* Link to booking page. We will pass service ID as a query param or route param later */}
                      <Link
                        to={`/book?service=${service.id}`}
                        className="px-6 py-2 bg-deep-rose text-white font-semibold rounded-full hover:bg-gold-accent hover:text-dark-neutral transition-all shadow-md"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ServicesPage;