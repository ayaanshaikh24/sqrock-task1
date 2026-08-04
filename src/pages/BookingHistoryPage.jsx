import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHistory, FaCalendarAlt, FaMapMarkerAlt, FaBan, FaArrowRight } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

export default function BookingHistoryPage() {
  const { bookings, cancelBooking } = useApp();
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    document.title = 'Reservation History | LUXRIDE';
    window.scrollTo(0, 0);
  }, []);

  const filteredBookings = filterStatus === 'All' 
    ? bookings 
    : bookings.filter(b => b.status === filterStatus);

  return (
    <main className="min-h-screen bg-black pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 border-b border-[#262626] pb-6">
          <div>
            <div className="m-stripe-badge mb-2" />
            <h1 className="text-4xl sm:text-6xl font-extrabold font-display text-white tracking-tight uppercase">
              RESERVATION <span className="text-[#1c69d4]">HISTORY</span>
            </h1>
          </div>

          {/* Status Filters */}
          <div className="flex items-center gap-2 overflow-x-auto">
            {['All', 'Confirmed', 'Active', 'Completed', 'Cancelled'].map(status => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-[1.5px] border transition-colors ${
                  filterStatus === status
                    ? 'bg-white text-black border-white'
                    : 'bg-[#1a1a1a] text-[#bbbbbb] border-[#3c3c3c] hover:text-white'
                }`}
              >
                {status.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="bg-[#1a1a1a] p-16 border border-[#3c3c3c] text-center space-y-5 max-w-xl mx-auto">
            <div className="w-14 h-14 bg-black border border-[#3c3c3c] flex items-center justify-center mx-auto text-[#1c69d4] text-xl">
              <FaHistory />
            </div>
            <h2 className="text-2xl font-bold font-display uppercase text-white">NO RESERVATIONS FOUND</h2>
            <p className="text-xs font-light text-[#bbbbbb] leading-relaxed">
              You haven't made any vehicle reservations under this status yet.
            </p>
            <Link to="/cars" className="btn-bmw-filled text-xs">
              <span>EXPLORE FLEET</span>
              <FaArrowRight className="text-[10px]" />
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBookings.map((b) => (
              <div
                key={b.id}
                className="bg-[#1a1a1a] p-6 sm:p-8 border border-[#3c3c3c] flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:border-white transition-colors duration-200"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <img
                    src={b.carImage}
                    alt={b.carName}
                    className="w-full sm:w-44 h-28 object-cover border border-[#262626]"
                  />

                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#1c69d4] font-bold">#{b.id}</span>
                      <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${
                        b.status === 'Confirmed' ? 'bg-emerald-950 text-emerald-400 border-emerald-800' :
                        b.status === 'Cancelled' ? 'bg-red-950 text-red-400 border-red-800' :
                        'bg-purple-950 text-purple-400 border-purple-800'
                      }`}>
                        {b.status.toUpperCase()}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold font-display uppercase text-white">{b.carName}</h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-light text-[#bbbbbb]">
                      <div className="flex items-center gap-1.5">
                        <FaCalendarAlt className="text-[#1c69d4]" />
                        <span>{b.pickupDate} TO {b.returnDate} ({b.days} DAYS)</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FaMapMarkerAlt className="text-[#0066b1]" />
                        <span className="truncate max-w-[200px] uppercase">{b.pickupLocation}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-6 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#262626]">
                  <div className="text-left lg:text-right">
                    <div className="text-[10px] text-[#7e7e7e] font-bold uppercase tracking-[1.5px]">TOTAL PAID</div>
                    <div className="text-3xl font-black font-display text-white">₹{b.totalCost?.toLocaleString('en-IN')}</div>
                  </div>

                  {b.status === 'Confirmed' && (
                    <button
                      onClick={() => {
                        if (window.confirm(`Are you sure you want to cancel reservation #${b.id}?`)) {
                          cancelBooking(b.id);
                        }
                      }}
                      className="px-4 py-2.5 bg-red-950/60 text-[#e22718] border border-red-800 hover:bg-red-900 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                    >
                      <FaBan /> CANCEL
                    </button>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}
