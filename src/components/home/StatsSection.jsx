import React from 'react';
import { motion } from 'framer-motion';
import { FaCar, FaUsers, FaMapMarkedAlt, FaAward } from 'react-icons/fa';

export default function StatsSection() {
  const stats = [
    {
      icon: FaCar,
      value: '500+',
      label: 'Exotic & Luxury Fleet',
      color: 'text-[#00E5FF]',
      border: 'border-[#00E5FF]/30',
      glow: 'shadow-glow-cyan'
    },
    {
      icon: FaUsers,
      value: '20K+',
      label: 'Satisfied Global Clients',
      color: 'text-[#7C4DFF]',
      border: 'border-[#7C4DFF]/30',
      glow: 'shadow-glow-purple'
    },
    {
      icon: FaMapMarkedAlt,
      value: '100+',
      label: 'Worldwide VIP Hubs',
      color: 'text-[#00E5FF]',
      border: 'border-[#00E5FF]/30',
      glow: 'shadow-glow-cyan'
    },
    {
      icon: FaAward,
      value: '99.8%',
      label: '5-Star Service Rating',
      color: 'text-amber-400',
      border: 'border-amber-500/30',
      glow: 'shadow-none'
    }
  ];

  return (
    <section className="py-20 bg-[#050505] relative overflow-hidden border-y border-white/5">
      {/* Glow background */}
      <div className="absolute inset-0 bg-gradient-glow pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`glass-panel p-6 sm:p-8 rounded-3xl border ${stat.border} text-center space-y-3 hover:scale-105 transition-transform duration-300`}
            >
              <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto ${stat.color}`}>
                <stat.icon className="text-xl" />
              </div>
              <div className={`text-3xl sm:text-5xl font-black text-white ${stat.color}`}>
                {stat.value}
              </div>
              <p className="text-xs sm:text-sm font-medium text-gray-400 uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
