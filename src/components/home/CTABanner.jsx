import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCar, FaArrowRight } from 'react-icons/fa';

export default function CTABanner() {
  return (
    <section className="py-20 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-10 sm:p-16 border border-[#00E5FF]/30 overflow-hidden text-center bg-gradient-to-r from-[#00E5FF]/10 via-[#7C4DFF]/15 to-black shadow-2xl shadow-cyan-950/40"
        >
          {/* Subtle Background Overlay Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#00E5FF_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00E5FF]/20 border border-[#00E5FF]/40 text-xs font-bold text-[#00E5FF]">
              <FaCar className="text-xs" />
              <span>READY TO IGNITE THE ENGINE?</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Experience the Thrill of <br />
              <span className="text-gradient">Pure Automotive Perfection</span>
            </h2>

            <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Reserve your favorite luxury supercar today with instant confirmation, doorstep delivery, and zero paperwork hassle.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link
                to="/booking"
                className="btn-gradient px-8 py-4 rounded-xl text-sm font-extrabold text-black flex items-center gap-2 shadow-lg shadow-[#00E5FF]/30"
              >
                <span>Book Your Supercar Now</span>
                <FaArrowRight className="text-xs" />
              </Link>

              <Link
                to="/contact"
                className="px-8 py-4 rounded-xl glass-card text-sm font-bold text-white border border-white/20 hover:border-[#00E5FF]/50 transition-all"
              >
                Contact VIP Concierge
              </Link>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
