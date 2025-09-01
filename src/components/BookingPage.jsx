import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import NavHeader from './NavHeader';
import Footer from './Footer';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css'; // Styles for react-datepicker
import { format } from 'date-fns';

// --- MOCK DATA / UTILITIES ---
// In a real app, these would come from the backend or a global state/context

// Mock services data (should be consistent with ServicesPage.jsx)
const allServices = [
  { id: "hair-cut", category: "Hair Care & Styling", name: "Designer Haircut", price: 800, description: "Personalized cut by our senior stylists." },
  { id: "hair-color", category: "Hair Care & Styling", name: "Global Hair Color", price: 3500, description: "Vibrant, long-lasting color application." },
  { id: "hair-spa", category: "Hair Care & Styling", name: "Luxury Hair Spa", price: 1500, description: "Deep conditioning for healthy, shiny hair." },
  { id: "blowdry", category: "Hair Care & Styling", name: "Professional Blow Dry", price: 500, description: "Perfect finish for any occasion." },
  { id: "facial-gold", category: "Skin Care & Facials", name: "24k Gold Facial", price: 2500, description: "Luxurious anti-aging treatment." },
  { id: "facial-detan", category: "Skin Care & Facials", name: "De-Tan Facial", price: 1800, description: "Brightens and evens skin tone." },
  { id: "clean-up", category: "Skin Care & Facials", name: "Express Clean Up", price: 1000, description: "Quick refresh for glowing skin." },
  { id: "body-wax", category: "Skin Care & Facials", name: "Full Body Waxing", price: 1200, description: "Smooth and silky skin." },
  { id: "mani", category: "Nail Care & Art", name: "Classic Manicure", price: 600, description: "Basic nail and hand care." },
  { id: "pedi", category: "Nail Care & Art", name: "Deluxe Pedicure", price: 900, description: "Relaxing foot soak and treatment." },
  { id: "gel-nails", category: "Nail Care & Art", name: "Gel Nail Extensions", price: 1800, description: "Durable and stylish nail enhancements." },
  { id: "massage-back", category: "Massage & Wellness", name: "Back & Neck Massage (30min)", price: 1000, description: "Targeted relief for tension." },
  { id: "massage-aroma", category: "Massage & Wellness", name: "Aromatherapy Massage (60min)", price: 2500, description: "Full body relaxation with essential oils." },
  { id: "head-massage", category: "Massage & Wellness", name: "Indian Head Massage (20min)", price: 700, description: "Stimulates scalp and promotes relaxation." },
];

// Mock time slot availability (daily, for a week from now)
// In a real app, this would be dynamic from backend
const generateMockTimeSlots = (date) => {
  const slots = [];
  const startHour = 9;
  const endHour = 19; // 7 PM
  const now = new Date();
  const today = now.toDateString();
  const selectedDateString = date.toDateString();

  for (let h = startHour; h < endHour; h++) {
    for (let m = 0; m < 60; m += 30) {
      const slotTime = new Date(date);
      slotTime.setHours(h, m, 0, 0);

      // Only show future slots if the selected date is today
      if (selectedDateString === today && slotTime <= now) {
        continue;
      }

      // Simulate some slots being unavailable (e.g., 20% chance)
      const isAvailable = Math.random() > 0.2;
      slots.push({
        time: format(slotTime, 'h:mm a'),
        dateTime: slotTime, // Store actual Date object for comparison
        available: isAvailable,
      });
    }
  }
  return slots;
};

// --- BOOKING PAGE COMPONENT ---
function BookingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const initialServiceId = queryParams.get('service');

  // --- MOCK AUTHENTICATION STATE ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMethod, setAuthMethod] = useState('email'); // 'email' or 'otp'
  const [authEmail, setAuthEmail] = useState('');
  const [authOTP, setAuthOTP] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [authError, setAuthError] = useState('');

  // --- BOOKING FORM STATE ---
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [availableTimeSlots, setAvailableTimeSlots] = useState([]);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState(''); // Assuming authenticated user details might be pre-filled later

  // Initialize service from URL or default
  useEffect(() => {
    if (initialServiceId) {
      const service = allServices.find(s => s.id === initialServiceId);
      if (service) {
        setSelectedService(service);
      }
    }
    // Update time slots whenever selectedDate changes
    setAvailableTimeSlots(generateMockTimeSlots(selectedDate));
    setSelectedTimeSlot(null); // Reset time slot on date change
  }, [initialServiceId, selectedDate]);

  // Handle mock login
  const handleSendOtpOrLogin = (e) => {
    e.preventDefault();
    setAuthError('');
    if (authMethod === 'email' && !authEmail) {
      setAuthError('Email is required.');
      return;
    }

    if (authMethod === 'email' && !otpSent) {
      // Simulate sending OTP
      console.log(`Simulating sending OTP to ${authEmail}`);
      setOtpSent(true);
      setAuthError('OTP sent to your email. Please check your inbox.');
      // In a real app, call backend here
      return;
    }

    if (otpSent && !authOTP) {
      setAuthError('OTP is required.');
      return;
    }

    // Simulate successful login
    if (authMethod === 'email' && otpSent && authOTP === '123456') { // Mock OTP
      setIsLoggedIn(true);
      setAuthError('');
      console.log('User logged in (mock)');
      // In a real app, clear OTP state after successful login and potentially fetch user data
    } else if (otpSent && authOTP !== '123456') {
      setAuthError('Invalid OTP. Please try again.');
    } else {
        // Fallback for direct login if not OTP based or other error
        setAuthError('An unexpected authentication error occurred.');
    }
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      setAuthError('Please log in to book an appointment.');
      return;
    }
    if (!selectedService || !selectedDate || !selectedTimeSlot) {
      alert('Please select a service, date, and time slot.');
      return;
    }

    // --- Simulate Payment Gateway Redirect ---
    console.log('Redirecting to payment gateway...');
    // In a real application, you would generate an order ID on the backend,
    // redirect to Razorpay/Stripe, and then handle the callback.

    alert(`Simulating payment for ${selectedService.name} on ${format(selectedDate, 'PPP')} at ${selectedTimeSlot.time}. Total: ₹${selectedService.price}.`);

    // Simulate successful payment after a delay
    setTimeout(() => {
      setBookingConfirmed(true);
      console.log('Booking confirmed (mock)!');
      // In a real app, send booking details to backend, store in DB, and get confirmation
      // Then clear form or navigate to a confirmation page
      // navigate('/confirmation', { state: { bookingDetails: {...} } });
    }, 2000);
  };

  if (bookingConfirmed) {
    return (
      <div className="booking-page min-h-screen flex flex-col font-sans bg-light-neutral text-dark-neutral">
        <NavHeader />
        <main className="flex-grow flex items-center justify-center py-16 px-4">
          <div className="bg-white p-10 rounded-lg shadow-xl text-center max-w-lg">
            <h2 className="text-5xl font-bold font-serif text-gold-accent mb-6">Booking Confirmed!</h2>
            <p className="text-lg text-gray-700 mb-4">
              Thank you, {clientName || authEmail || 'valued client'}! Your appointment for
              <span className="font-semibold"> {selectedService?.name} </span>
              on <span className="font-semibold">{format(selectedDate, 'PPP')}</span> at
              <span className="font-semibold"> {selectedTimeSlot?.time} </span>
              has been successfully booked.
            </p>
            <p className="text-md text-gray-500 mb-6">
              A confirmation email/SMS has been sent to you. We look forward to seeing you!
            </p>
            <Link to="/" className="px-8 py-3 bg-gold-accent text-dark-neutral font-semibold rounded-full hover:bg-deep-rose hover:text-white transition-all shadow-md">
              Go to Home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="booking-page min-h-screen flex flex-col font-sans bg-light-neutral text-dark-neutral">
      <NavHeader />

      <main className="flex-grow py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark-neutral text-center mb-12">
          Book Your Appointment
        </h1>

        {!isLoggedIn && (
          <div className="bg-white p-8 rounded-lg shadow-xl mb-12">
            <h2 className="text-3xl font-serif font-bold text-dark-neutral mb-6 text-center">Login or Register</h2>
            <form onSubmit={handleSendOtpOrLogin} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-gold-accent"
                  placeholder="your@example.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  required
                />
              </div>

              {otpSent && (
                <div>
                  <label htmlFor="otp" className="block text-gray-700 text-sm font-bold mb-2">
                    OTP (Mock: 123456)
                  </label>
                  <input
                    type="text"
                    id="otp"
                    className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-gold-accent"
                    placeholder="Enter OTP"
                    value={authOTP}
                    onChange={(e) => setAuthOTP(e.target.value)}
                    required
                  />
                </div>
              )}

              {authError && <p className="text-red-500 text-center text-sm">{authError}</p>}

              <button
                type="submit"
                className="w-full bg-gold-accent text-dark-neutral font-bold py-3 px-4 rounded-full hover:bg-deep-rose hover:text-white transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-accent"
              >
                {otpSent ? 'Verify OTP & Login' : 'Send OTP & Login'}
              </button>
            </form>
          </div>
        )}

        {isLoggedIn && (
          <form onSubmit={handleBookingSubmit} className="bg-white p-8 rounded-lg shadow-xl space-y-8">
            <h2 className="text-3xl font-serif font-bold text-dark-neutral mb-6 text-center">Select Service & Time</h2>

            {/* Service Selection */}
            <div>
              <label htmlFor="service" className="block text-gray-700 text-sm font-bold mb-2">
                Service
              </label>
              <select
                id="service"
                className="shadow border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-gold-accent appearance-none bg-white pr-8"
                value={selectedService?.id || ''}
                onChange={(e) => setSelectedService(allServices.find(s => s.id === e.target.value))}
                required
              >
                <option value="">Select a Service</option>
                {allServices.map(service => (
                  <option key={service.id} value={service.id}>
                    {service.name} (₹{service.price})
                  </option>
                ))}
              </select>
            </div>

            {selectedService && (
              <div className="border-l-4 border-gold-accent pl-4 py-2 bg-light-neutral rounded-r-md">
                <p className="text-gray-800 text-md font-medium">{selectedService.description}</p>
                <p className="text-lg font-bold text-gold-accent">Price: ₹{selectedService.price}</p>
              </div>
            )}

            {/* Date Selection */}
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Select Date
              </label>
              <DatePicker
                selected={selectedDate}
                onChange={(date) => setSelectedDate(date)}
                minDate={new Date()} // Can't book in the past
                dateFormat="PPP" // Preferred date format
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-gold-accent"
                popperClassName="react-datepicker-popper" // Add custom class for styling popper
                calendarClassName="react-datepicker-calendar" // Add custom class for styling calendar
              />
            </div>

            {/* Time Slot Selection */}
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Available Time Slots for {format(selectedDate, 'PPP')}
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {availableTimeSlots.length > 0 ? (
                  availableTimeSlots.map((slot, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => slot.available && setSelectedTimeSlot(slot)}
                      className={`py-2 px-4 rounded-md text-sm font-medium transition-all
                        ${slot.available
                          ? 'bg-light-neutral text-dark-neutral hover:bg-gold-accent hover:text-white'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed line-through'
                        }
                        ${selectedTimeSlot?.time === slot.time && slot.available
                          ? 'bg-gold-accent text-white ring-2 ring-deep-rose'
                          : ''
                        }`
                      }
                      disabled={!slot.available}
                    >
                      {slot.time}
                    </button>
                  ))
                ) : (
                  <p className="col-span-full text-gray-600">No time slots available for this date.</p>
                )}
              </div>
            </div>

            {/* Client Details (can be pre-filled later from user profile) */}
            <div>
                <label htmlFor="clientName" className="block text-gray-700 text-sm font-bold mb-2">
                    Your Name
                </label>
                <input
                    type="text"
                    id="clientName"
                    className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-gold-accent"
                    placeholder="Full Name"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="clientPhone" className="block text-gray-700 text-sm font-bold mb-2">
                    Phone Number
                </label>
                <input
                    type="tel"
                    id="clientPhone"
                    className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-gold-accent"
                    placeholder="e.g., +919876543210"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    required
                />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-deep-rose text-white font-bold py-3 px-4 rounded-full hover:bg-gold-accent hover:text-dark-neutral transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-deep-rose disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!selectedService || !selectedDate || !selectedTimeSlot || !clientName || !clientPhone}
            >
              Proceed to Payment (Total: ₹{selectedService?.price || '0'})
            </button>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default BookingPage;