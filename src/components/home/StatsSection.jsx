import React from 'react';
import { motion } from 'framer-motion';
import { FaCar, FaUsers, FaMapMarkedAlt, FaAward } from 'react-icons/fa';

export default function StatsSection() {
  const stats = [
    {
      icon: FaCar,
      value: '500+',
      label: 'EXOTIC & M FLEET',
      color: 'text-[#1c69d4]',
    },
    {
      icon: FaUsers,
      value: '20K+',
      label: 'SATISFIED CLIENTS',
      color: 'text-[#0066b1]',
    },
    {
      icon: FaMapMarkedAlt,
      value: '100+',
      label: 'GLOBAL VIP HUBS',
      color: 'text-[#e22718]',
    },
    {
      icon: FaAward,
      value: '99.8%',
      label: '5-STAR MOTORSPORT RATING',
      color: 'text-white',
    }
  ];

  return (
    <section className="py-20 bg-black border-y border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="spec-cell text-center space-y-2 hover:border-white transition-colors duration-200"
            >
              <stat.icon className={`text-xl mx-auto mb-3 ${stat.color}`} />
              <div className="text-4xl sm:text-5xl font-extrabold font-display text-white tracking-tight">
                {stat.value}
              </div>
              <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb] pt-1">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
