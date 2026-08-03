import React from 'react';
import { Link } from 'react-router-dom';
import { FaChevronRight } from 'react-icons/fa';

export default function CTABanner() {
  return (
    <section className="relative py-24 bg-black overflow-hidden border-t border-[#262626]">
      {/* Full-bleed Track Photography */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=2000&q=90"
          alt="BMW M Supercar Cornering at Speed"
          className="w-full h-full object-cover opacity-40 filter brightness-90 saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="m-stripe-badge mx-auto" />

          <h2 className="text-4xl sm:text-6xl font-extrabold font-display text-white tracking-tight uppercase leading-tight">
            IGNITE THE ENGINE. <br />
            <span className="text-[#1c69d4]">DRIVE AN M TODAY.</span>
          </h2>

          <p className="text-[#bbbbbb] text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            Reserve your high-performance vehicle today with instant digital driver authorization, zero paper friction, and white-glove doorstep delivery.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link to="/booking" className="btn-bmw-filled">
              <span>RESERVE VEHICLE NOW</span>
              <FaChevronRight className="text-[10px]" />
            </Link>

            <Link to="/contact" className="btn-bmw">
              <span>VIP CONCIERGE</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
