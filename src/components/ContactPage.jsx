import React, { useState } from 'react';
import NavHeader from './NavHeader';
import Footer from './Footer';

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('Sending...');

    // --- Mock form submission ---
    console.log('Contact form submitted:', formData);

    // In a real application, you would send this data to your backend API
    // fetch('/api/contact', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData),
    // })
    // .then(response => response.json())
    // .then(data => {
    //   if (data.success) {
    //     setFormStatus('Message sent successfully! We will get back to you shortly.');
    //     setFormData({ name: '', email: '', subject: '', message: '' }); // Clear form
    //   } else {
    //     setFormStatus('Failed to send message. Please try again later.');
    //   }
    // })
    // .catch(error => {
    //   console.error('Error submitting contact form:', error);
    //   setFormStatus('Failed to send message. Please try again later.');
    // });

    setTimeout(() => {
      setFormStatus('Message sent successfully! We will get back to you shortly.');
      setFormData({ name: '', email: '', subject: '', message: '' }); // Clear form
      // Reset status after a few seconds
      setTimeout(() => setFormStatus(''), 5000);
    }, 1500);
  };

  return (
    <div className="contact-page min-h-screen flex flex-col font-sans bg-light-neutral text-dark-neutral">
      <NavHeader />

      <main className="flex-grow py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark-neutral text-center mb-12">
          Get in Touch
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-xl">
            <h2 className="text-3xl font-serif font-bold text-dark-neutral mb-8">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-gold-accent"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-gold-accent"
                  placeholder="Your Email"
                  required
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-gray-700 text-sm font-bold mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-gold-accent"
                  placeholder="Subject of your inquiry"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 text-sm font-bold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-gold-accent"
                  placeholder="Your message here..."
                  required
                ></textarea>
              </div>
              {formStatus && (
                <p className={`text-center font-medium ${formStatus.includes('successfully') ? 'text-green-600' : 'text-red-500'}`}>
                  {formStatus}
                </p>
              )}
              <button
                type="submit"
                className="w-full bg-deep-rose text-white font-bold py-3 px-4 rounded-full hover:bg-gold-accent hover:text-dark-neutral transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-deep-rose disabled:opacity-50"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Details & Social Media */}
          <div className="bg-white p-8 rounded-lg shadow-xl flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-serif font-bold text-dark-neutral mb-8">Our Details</h2>
              <div className="space-y-6 text-gray-700 text-lg">
                <div className="flex items-center">
                  <span className="text-gold-accent text-2xl mr-4">&#9742;</span> {/* Phone icon */}
                  <p>
                    <span className="font-semibold">Phone:</span> +91-987-654-3210
                  </p>
                </div>
                <div className="flex items-center">
                  <span className="text-gold-accent text-2xl mr-4">&#9993;</span> {/* Email icon */}
                  <p>
                    <span className="font-semibold">Email:</span>{' '}
                    <a href="mailto:info@lalitadevi.com" className="hover:text-gold-accent transition-colors">info@lalitadevi.com</a>
                  </p>
                </div>
                <div className="flex items-center">
                  <span className="text-gold-accent text-2xl mr-4">&#x1F3E0;</span> {/* Home icon */}
                  <p>
                    <span className="font-semibold">Address:</span> The House of Lalita Devi,
                    <br />
                    123, Beauty Lane, Glamour City,
                    <br />
                    GC 560001, India
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 md:mt-12">
              <h3 className="text-2xl font-serif font-bold text-dark-neutral mb-6 text-center lg:text-left">Connect With Us</h3>
              <div className="flex justify-center lg:justify-start space-x-6 text-3xl">
                {/* Social media links - you might want to use actual icon libraries like Font Awesome later */}
                <a href="https://facebook.com/yourpage" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gold-accent transition-colors">
                  <i className="fab fa-facebook">&#xf09a;</i> {/* Placeholder for FB icon */}
                </a>
                <a href="https://instagram.com/yourpage" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gold-accent transition-colors">
                  <i className="fab fa-instagram">&#xf16d;</i> {/* Placeholder for IG icon */}
                </a>
                <a href="https://twitter.com/yourpage" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gold-accent transition-colors">
                  <i className="fab fa-twitter">&#xf099;</i> {/* Placeholder for X/Twitter icon */}
                </a>
                <a href="https://pinterest.com/yourpage" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gold-accent transition-colors">
                  <i className="fab fa-pinterest">&#xf0d2;</i> {/* Placeholder for Pinterest icon */}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Google Map */}
        <section className="bg-white p-6 rounded-lg shadow-xl">
          <h2 className="text-3xl font-serif font-bold text-dark-neutral mb-8 text-center">Find Our Location</h2>
          <div className="aspect-w-16 aspect-h-9 w-full"> {/* Responsive aspect ratio container */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.2599017686566!2d144.9631728153164!3d-37.81421797975191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642b9d36e2f17%3A0x8f2d5c317d7e1e6!2sFlinders%20Street%20Station!5e0!3m2!1sen!2sau!4v1678901234567!5m2!1sen%20au"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Salon Location on Google Maps"
              className="rounded-lg"
            ></iframe>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ContactPage;