import React from 'react';
import { motion } from 'framer-motion';
import { FaGem, FaTrophy, FaRocket, FaCheckCircle } from 'react-icons/fa';

export default function IntroSection() {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#00E5FF] px-3.5 py-1.5 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30">
            THE LUXRIDE EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Redefining High-Performance <span className="text-gradient">Luxury Mobility</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Founded for connoisseurs of engineering perfection. LuxRide provides friction-free access to the world’s most coveted hypercars and exotic vehicles.
          </p>
        </div>

        {/* 3 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Who We Are */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card p-8 rounded-3xl border border-white/10 hover:border-[#00E5FF]/40 transition-all duration-300 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00E5FF] to-cyan-700 flex items-center justify-center text-black font-bold text-2xl mb-6 shadow-glow-cyan group-hover:scale-110 transition-transform">
              <FaGem />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Who We Are</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              We are a boutique car rental boutique operating across major metropolitan hubs. Our fleet is strictly curated to include only pristine, top-tier automotive masterpieces.
            </p>
            <ul className="space-y-2 text-xs text-gray-300">
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#00E5FF]" /> 100% Owned Private Exotic Fleet
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#00E5FF]" /> White-Glove VIP Chauffeur Service
              </li>
            </ul>
          </motion.div>

          {/* Card 2: Our Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card p-8 rounded-3xl border border-white/10 hover:border-[#7C4DFF]/40 transition-all duration-300 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7C4DFF] to-purple-800 flex items-center justify-center text-white font-bold text-2xl mb-6 shadow-glow-purple group-hover:scale-110 transition-transform">
              <FaRocket />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Our Mission</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              To eliminate bureaucracy in luxury car rentals. Experience seamless digital booking, instant driver authorization, and instant key handoff in under 60 seconds.
            </p>
            <ul className="space-y-2 text-xs text-gray-300">
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#7C4DFF]" /> Instant Online Reservation
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#7C4DFF]" /> Zero Paperwork Friction
              </li>
            </ul>
          </motion.div>

          {/* Card 3: Why Choose Us */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card p-8 rounded-3xl border border-white/10 hover:border-[#00E5FF]/40 transition-all duration-300 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00E5FF] to-[#7C4DFF] flex items-center justify-center text-black font-bold text-2xl mb-6 shadow-glow-cyan group-hover:scale-110 transition-transform">
              <FaTrophy />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Unmatched Quality</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Every single vehicle undergoes rigorous 120-point mechanical inspection, full ceramic detailing, and complete factory calibration prior to every dropoff.
            </p>
            <ul className="space-y-2 text-xs text-gray-300">
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#00E5FF]" /> 120-Point Mechanical Audit
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#00E5FF]" /> Guaranteed Exact Model Match
              </li>
            </ul>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
