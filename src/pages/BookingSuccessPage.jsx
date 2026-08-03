import React, { useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { FaCheckCircle, FaCalendarAlt, FaMapMarkerAlt, FaHistory, FaHome, FaDownload, FaKey } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

export default function BookingSuccessPage() {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get('id');
  const { bookings } = useApp();

  const booking = bookings.find(b => b.id === bookingId) || bookings[0];

  useEffect(() => {
    document.title = 'Reservation Confirmed | LuxRide';
    window.scrollTo(0, 0);

    // Trigger celebratory confetti burst!
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // fallback if canvas-confetti has any issue
    }
  }, []);

  if (!booking) return null;

  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-20 flex items-center justify-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/15 text-center space-y-8 shadow-2xl relative overflow-hidden"
        >
          {/* Top Check Icon */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#7C4DFF] p-1 mx-auto shadow-glow-cyan">
            <div className="w-full h-full bg-[#050505] rounded-full flex items-center justify-center">
              <FaCheckCircle className="text-4xl text-[#00E5FF] animate-bounce" />
            </div>
          </div>

          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#00E5FF] px-3.5 py-1.5 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30">
              RESERVATION CONFIRMED
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
              Your Hypercar is <span className="text-gradient">Ready!</span>
            </h1>
            <p className="text-gray-400 text-sm mt-2">
              Confirmation reference ID: <span className="font-mono text-white font-bold">{booking.id}</span>
            </p>
          </div>

          {/* Booking Summary Box */}
          <div className="glass-card p-6 rounded-2xl border border-white/10 text-left space-y-4">
            
            <div className="flex items-center gap-4 pb-4 border-b border-white/10">
              <img
                src={booking.carImage}
                alt={booking.carName}
                className="w-24 h-16 object-cover rounded-xl border border-white/10"
              />
              <div>
                <h3 className="text-lg font-bold text-white">{booking.carName}</h3>
                <p className="text-xs text-gray-400">Renter: {booking.fullName}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-300">
              <div className="flex items-center gap-2.5">
                <FaCalendarAlt className="text-[#00E5FF] text-sm shrink-0" />
                <div>
                  <span className="text-gray-500 block">Dates</span>
                  <span className="font-bold text-white">{booking.pickupDate} to {booking.returnDate} ({booking.days} Days)</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <FaMapMarkerAlt className="text-[#7C4DFF] text-sm shrink-0" />
                <div>
                  <span className="text-gray-500 block">Location</span>
                  <span className="font-bold text-white">{booking.pickupLocation}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-bold text-gray-400">TOTAL AMOUNT</span>
              <span className="text-2xl font-black text-[#00E5FF]">${booking.totalCost}</span>
            </div>

          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/history"
              className="btn-gradient px-6 py-3 rounded-xl font-bold text-xs text-black flex items-center gap-2"
            >
              <FaHistory /> View My Bookings
            </Link>

            <Link
              to="/"
              className="px-6 py-3 rounded-xl glass-card font-bold text-xs text-white border border-white/15 hover:border-white/30 flex items-center gap-2"
            >
              <FaHome /> Return Home
            </Link>
          </div>

        </motion.div>

      </div>
    </main>
  );
}
