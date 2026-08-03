import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaHeadset, 
  FaShieldAlt, 
  FaTags, 
  FaCheckDouble, 
  FaConciergeBell, 
  FaMobileAlt 
} from 'react-icons/fa';

export default function WhyChooseUs() {
  const features = [
    {
      icon: FaConciergeBell,
      title: 'Premium VIP Service',
      desc: 'White-glove concierge, personal vehicle briefing, and doorstep delivery directly to your hotel or airport hangar.'
    },
    {
      icon: FaTags,
      title: 'Transparent Pricing',
      desc: 'No hidden fees, no surprise dropoff surcharges. What you see is exactly what you pay with all taxes included.'
    },
    {
      icon: FaHeadset,
      title: '24/7 Dedicated Support',
      desc: 'Our VIP concierge team is available round-the-clock via phone, WhatsApp, or email for instant assistance.'
    },
    {
      icon: FaCheckDouble,
      title: '100% Verified Fleet',
      desc: 'Every supercar is owned, maintained, and mechanically inspected directly by our certified technicians.'
    },
    {
      icon: FaShieldAlt,
      title: 'Comprehensive Insurance',
      desc: 'Zero stress. All rentals include zero-deductible premium insurance coverage and roadside rescue.'
    },
    {
      icon: FaMobileAlt,
      title: 'Seamless Digital Booking',
      desc: 'Book your dream vehicle in under 60 seconds with instant digital driver authorization.'
    }
  ];

  return (
    <section className="py-24 bg-[#080808] relative overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#7C4DFF] px-3.5 py-1.5 rounded-full bg-[#7C4DFF]/10 border border-[#7C4DFF]/30">
            WHY LUXRIDE
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            The Standard in <span className="text-gradient">Exotic Rentals</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Engineered from the ground up to give supercar enthusiasts an uncompromised experience.
          </p>
        </div>

        {/* 6 Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-card p-8 rounded-3xl border border-white/10 hover:border-[#00E5FF]/40 transition-all duration-300 group hover:-translate-y-1.5"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#00E5FF] text-xl mb-5 group-hover:bg-[#00E5FF] group-hover:text-black transition-colors">
                <feat.icon />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feat.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
