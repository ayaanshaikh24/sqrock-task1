import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHistory, FaCalendarAlt, FaMapMarkerAlt, FaCar, FaBan, FaArrowRight } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

export default function BookingHistoryPage() {
  const { bookings, cancelBooking } = useApp();
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    document.title = 'My Reservations | LuxRide';
    window.scrollTo(0, 0);
  }, []);

  const filteredBookings = filterStatus === 'All' 
    ? bookings 
    : bookings.filter(b => b.status === filterStatus);

  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#7C4DFF] px-3.5 py-1.5 rounded-full bg-[#7C4DFF]/10 border border-[#7C4DFF]/30">
              RESERVATION HISTORY
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-3">
              My <span className="text-gradient">Bookings & History</span>
            </h1>
          </div>

          {/* Filter Status Pills */}
          <div className="flex items-center gap-2 overflow-x-auto">
            {['All', 'Confirmed', 'Active', 'Completed', 'Cancelled'].map(status => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filterStatus === status
                    ? 'bg-[#00E5FF] text-black shadow-glow-cyan'
                    : 'glass-card text-gray-400 hover:text-white border border-white/10'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="glass-panel p-16 rounded-3xl border border-white/10 text-center space-y-5 max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#7C4DFF]/10 border border-[#7C4DFF]/30 flex items-center justify-center mx-auto text-[#7C4DFF] text-2xl">
              <FaHistory />
            </div>
            <h2 className="text-2xl font-bold text-white">No Reservations Found</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              You haven't made any supercar reservations under this status yet.
            </p>
            <Link
              to="/cars"
              className="btn-gradient px-8 py-3.5 rounded-xl font-extrabold text-sm text-black inline-flex items-center gap-2"
            >
              <span>Explore Fleet</span>
              <FaArrowRight className="text-xs" />
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBookings.map((b) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:border-[#00E5FF]/30 transition-all"
              >
                {/* Left Photo & Main Details */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <img
                    src={b.carImage}
                    alt={b.carName}
                    className="w-full sm:w-44 h-28 object-cover rounded-2xl border border-white/10"
                  />

                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#00E5FF] font-bold">#{b.id}</span>
                      <span className={`px-3 py-0.5 rounded-full text-xs font-bold ${
                        b.status === 'Confirmed' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' :
                        b.status === 'Cancelled' ? 'bg-red-500/20 text-red-400 border border-red-500/40' :
                        'bg-purple-500/20 text-purple-400 border border-purple-500/40'
                      }`}>
                        {b.status}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white">{b.carName}</h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
                      <div className="flex items-center gap-1.5">
                        <FaCalendarAlt className="text-[#00E5FF]" />
                        <span>{b.pickupDate} to {b.returnDate} ({b.days} Days)</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FaMapMarkerAlt className="text-[#7C4DFF]" />
                        <span className="truncate max-w-[200px]">{b.pickupLocation}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Total & Actions */}
                <div className="flex items-center justify-between lg:justify-end gap-6 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/10">
                  <div className="text-left lg:text-right">
                    <div className="text-xs text-gray-400 font-semibold uppercase">Total Paid</div>
                    <div className="text-3xl font-black text-white">${b.totalCost}</div>
                  </div>

                  {b.status === 'Confirmed' && (
                    <button
                      onClick={() => {
                        if (window.confirm(`Are you sure you want to cancel booking #${b.id}?`)) {
                          cancelBooking(b.id);
                        }
                      }}
                      className="px-4 py-2.5 rounded-xl bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <FaBan /> Cancel
                    </button>
                  )}
                </div>

              </motion.div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}
