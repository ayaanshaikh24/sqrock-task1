import React, { useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { FaCheckCircle, FaCalendarAlt, FaMapMarkerAlt, FaHistory, FaHome } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

export default function BookingSuccessPage() {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get('id');
  const { bookings } = useApp();

  const booking = bookings.find(b => b.id === bookingId) || bookings[0];

  useEffect(() => {
    document.title = 'Reservation Confirmed | BMW M LUXRIDE';
    window.scrollTo(0, 0);

    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch {
      // fallback
    }
  }, []);

  if (!booking) return null;

  return (
    <main className="min-h-screen bg-black pt-28 pb-20 flex items-center justify-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        <div className="bg-[#1a1a1a] p-8 sm:p-12 border border-[#3c3c3c] text-center space-y-8 relative overflow-hidden shadow-2xl">
          
          {/* M Tricolor Top Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0066b1] via-[#1c69d4] to-[#e22718]" />

          {/* Check Icon */}
          <div className="w-16 h-16 bg-black border border-[#3c3c3c] mx-auto flex items-center justify-center text-[#1c69d4] text-3xl">
            <FaCheckCircle className="animate-bounce" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[1.5px] text-[#1c69d4]">
              RESERVATION CONFIRMED
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight uppercase mt-2">
              YOUR VEHICLE IS <span className="text-white">READY FOR TAKEOVER</span>
            </h1>
            <p className="text-xs text-[#bbbbbb] font-light mt-2">
              CONFIRMATION REFERENCE ID: <span className="font-mono text-white font-bold">{booking.id}</span>
            </p>
          </div>

          {/* Summary Box */}
          <div className="bg-black p-6 border border-[#262626] text-left space-y-4">
            
            <div className="flex items-center gap-4 pb-4 border-b border-[#262626]">
              <img
                src={booking.carImage}
                alt={booking.carName}
                className="w-24 h-16 object-cover border border-[#3c3c3c]"
              />
              <div>
                <h3 className="text-lg font-bold font-display text-white uppercase">{booking.carName}</h3>
                <p className="text-xs font-light text-[#bbbbbb]">RENTER: {booking.fullName.toUpperCase()}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-light text-[#bbbbbb]">
              <div className="flex items-center gap-2.5">
                <FaCalendarAlt className="text-[#1c69d4] text-xs shrink-0" />
                <div>
                  <span className="text-[#7e7e7e] block font-bold uppercase tracking-wider">DATES</span>
                  <span className="font-bold text-white">{booking.pickupDate} TO {booking.returnDate} ({booking.days} DAYS)</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <FaMapMarkerAlt className="text-[#0066b1] text-xs shrink-0" />
                <div>
                  <span className="text-[#7e7e7e] block font-bold uppercase tracking-wider">LOCATION</span>
                  <span className="font-bold text-white uppercase">{booking.pickupLocation}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#262626] flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[1.5px] text-[#7e7e7e]">TOTAL AMOUNT</span>
              <span className="text-2xl font-black font-display text-[#1c69d4]">${booking.totalCost}</span>
            </div>

          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link to="/history" className="btn-bmw-filled text-xs">
              <FaHistory className="text-xs" /> VIEW MY RESERVATIONS
            </Link>

            <Link to="/" className="btn-bmw text-xs">
              <FaHome className="text-xs" /> RETURN HOME
            </Link>
          </div>

        </div>

      </div>
    </main>
  );
}
