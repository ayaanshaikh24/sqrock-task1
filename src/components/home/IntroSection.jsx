import React from 'react';
import { motion } from 'framer-motion';
import { FaGem, FaTrophy, FaRocket, FaCheckCircle } from 'react-icons/fa';

export default function IntroSection() {
  return (
    <section className="py-24 bg-black relative border-t border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="m-stripe-badge mx-auto" />
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight uppercase">
            MOTORSPORT ENGINEERING <br />
            <span className="text-[#1c69d4]">MOBILITY</span>
          </h2>
          <p className="text-[#bbbbbb] text-sm sm:text-base font-light leading-relaxed">
            Curated exclusively for drivers who demand precision engineering, instant response, and pure driving pleasure.
          </p>
        </div>

        {/* 3 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-[#1a1a1a] p-8 border border-[#3c3c3c] hover:border-white transition-colors duration-200 space-y-4">
            <div className="w-12 h-12 bg-black border border-[#3c3c3c] flex items-center justify-center text-[#0066b1] text-xl">
              <FaGem />
            </div>
            <h3 className="text-2xl font-bold font-display text-white uppercase">FACTORY-DIRECT FLEET</h3>
            <p className="text-[#bbbbbb] text-xs font-light leading-relaxed">
              Our high-performance fleet is privately owned, ceramic-coated, and maintained strictly by factory-certified mechanics.
            </p>
            <ul className="space-y-2 text-xs font-light text-[#bbbbbb] pt-2 border-t border-[#262626]">
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#0066b1] text-xs" /> 100% Owned Private Garage
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#0066b1] text-xs" /> White-Glove VIP Chauffeurs
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="bg-[#1a1a1a] p-8 border border-[#3c3c3c] hover:border-white transition-colors duration-200 space-y-4">
            <div className="w-12 h-12 bg-black border border-[#3c3c3c] flex items-center justify-center text-[#1c69d4] text-xl">
              <FaRocket />
            </div>
            <h3 className="text-2xl font-bold font-display text-white uppercase">ZERO FRICTION BOOKING</h3>
            <p className="text-[#bbbbbb] text-xs font-light leading-relaxed">
              No non-transparent security deposits, no excessive paperwork. Complete instant digital key assignment in under 60 seconds.
            </p>
            <ul className="space-y-2 text-xs font-light text-[#bbbbbb] pt-2 border-t border-[#262626]">
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#1c69d4] text-xs" /> Instant Driver Verification
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#1c69d4] text-xs" /> Zero Paperwork Hassle
              </li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="bg-[#1a1a1a] p-8 border border-[#3c3c3c] hover:border-white transition-colors duration-200 space-y-4">
            <div className="w-12 h-12 bg-black border border-[#3c3c3c] flex items-center justify-center text-[#e22718] text-xl">
              <FaTrophy />
            </div>
            <h3 className="text-2xl font-bold font-display text-white uppercase">120-POINT CALIBRATION</h3>
            <p className="text-[#bbbbbb] text-xs font-light leading-relaxed">
              Every supercar undergoes a rigorous 120-point mechanical telemetry audit prior to every customer handover.
            </p>
            <ul className="space-y-2 text-xs font-light text-[#bbbbbb] pt-2 border-t border-[#262626]">
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#e22718] text-xs" /> Telemetry & Track Inspection
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#e22718] text-xs" /> Guaranteed Exact Model Match
              </li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
