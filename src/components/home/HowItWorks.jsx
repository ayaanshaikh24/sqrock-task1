import React from 'react';
import { motion } from 'framer-motion';
import { FaCar, FaCalendarCheck, FaKey, FaArrowRight } from 'react-icons/fa';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      icon: FaCar,
      title: 'Choose Your Car',
      desc: 'Browse our catalog of 20+ exotic hypercars, filter by brand or horsepower, and select your ideal vehicle.'
    },
    {
      num: '02',
      icon: FaCalendarCheck,
      title: 'Book Online',
      desc: 'Select pickup & return dates, customize insurance add-ons, and confirm instantly with zero paperwork.'
    },
    {
      num: '03',
      icon: FaKey,
      title: 'Drive Away',
      desc: 'Receive doorstep key handoff or meet your VIP chauffeur at the airport. Start your unforgettable journey.'
    }
  ];

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#00E5FF] px-3.5 py-1.5 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30">
            SIMPLE 3-STEP PROCESS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            How <span className="text-gradient">LuxRide Works</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            From digital reservation to the open road in less than 3 effortless steps.
          </p>
        </div>

        {/* 3 Step Workflow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative glass-card p-8 rounded-3xl border border-white/10 text-center space-y-4 hover:border-[#00E5FF]/40 transition-all duration-300 group"
            >
              {/* Step Badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7C4DFF] text-black font-extrabold text-xs shadow-glow-cyan">
                STEP {step.num}
              </div>

              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-[#00E5FF] text-2xl mt-2 group-hover:scale-110 transition-transform">
                <step.icon />
              </div>

              <h3 className="text-2xl font-bold text-white">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
