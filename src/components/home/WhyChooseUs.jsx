import React from 'react';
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
      title: 'WHITE-GLOVE VIP CONCIERGE',
      desc: 'Personal vehicle telemetry briefing and doorstep delivery directly to your hotel suite or private airport hangar.'
    },
    {
      icon: FaTags,
      title: 'TRANSPARENT FACTORY RATES',
      desc: 'No non-transparent security holds or surprise dropoff surcharges. All pricing is fully inclusive of taxes and insurance.'
    },
    {
      icon: FaHeadset,
      title: '24/7 MOTORSPORT SUPPORT',
      desc: 'Our dedicated VIP concierge team is on standby 24/7 for immediate roadside or trackside assistance.'
    },
    {
      icon: FaCheckDouble,
      title: '100% VERIFIED FLEET',
      desc: 'Every vehicle is owned, detailed, and mechanically calibrated directly by certified master technicians.'
    },
    {
      icon: FaShieldAlt,
      title: 'COMPREHENSIVE INSURANCE',
      desc: 'Zero-deductible full coverage included with every reservation for complete driving peace of mind.'
    },
    {
      icon: FaMobileAlt,
      title: 'INSTANT DIGITAL AUTHORIZATION',
      desc: 'Complete key assignment and driver authorization in under 60 seconds with zero paper friction.'
    }
  ];

  return (
    <section className="py-24 bg-black border-b border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="m-stripe-badge mx-auto" />
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight uppercase">
            THE STANDARD IN <span className="text-[#1c69d4]">M PERFORMANCE</span>
          </h2>
          <p className="text-[#bbbbbb] text-sm sm:text-base font-light">
            Engineered from the ground up to deliver uncompromised automotive precision.
          </p>
        </div>

        {/* 6 Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="bg-[#1a1a1a] p-8 border border-[#3c3c3c] hover:border-white transition-colors duration-200 space-y-3"
            >
              <div className="w-10 h-10 bg-black border border-[#3c3c3c] flex items-center justify-center text-[#1c69d4] text-base mb-4">
                <feat.icon />
              </div>
              <h3 className="text-xl font-bold font-display text-white uppercase">{feat.title}</h3>
              <p className="text-[#bbbbbb] text-xs font-light leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
