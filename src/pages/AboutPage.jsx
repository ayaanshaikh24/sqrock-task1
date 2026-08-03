import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGem, FaTrophy, FaRocket, FaGlobe, FaShieldAlt, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About LuxRide | Exotic Car Rental';
    window.scrollTo(0, 0);
  }, []);

  const timeline = [
    { year: '2018', title: 'Founding in Beverly Hills', desc: 'Started with a modest private garage of 5 flagship supercars (Porsche 911 & Lamborghini Huracán).' },
    { year: '2021', title: 'Global Fleet Expansion', desc: 'Expanded across Miami, Dubai, and London, acquiring rare V12 hypercars and electric gran turismos.' },
    { year: '2024', title: 'White-Glove VIP Service', desc: 'Introduced 100% digital keyless authorization and doorstep private hangar delivery.' },
    { year: '2026', title: 'Next-Gen Luxury Mobility', desc: 'Surpassed 20,000+ satisfied renters with a 500+ car global fleet footprint.' }
  ];

  const team = [
    {
      name: 'Sebastian Sterling',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      bio: 'Former motorsport driver and car collector with 15+ years in automotive engineering.'
    },
    {
      name: 'Victoria Chen',
      role: 'Chief Operating Officer',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      bio: 'Pioneered white-glove concierge logistics and international VIP fleet operations.'
    },
    {
      name: 'Julian Thorne',
      role: 'Head of Fleet Operations',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      bio: 'Master technician certified by Porsche Motorsport and Ferrari Maranello.'
    }
  ];

  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Hero Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#00E5FF] px-3.5 py-1.5 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30">
            THE LUXRIDE HERITAGE
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Driven by <span className="text-gradient">Automotive Passion</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            LuxRide was created for drivers who demand more than just transportation. We bridge the gap between world-class supercar engineering and effortless luxury rental accessibility.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold text-white">Our Story & Craftsmanship</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Founded in 2018 in Beverly Hills, LuxRide established a new benchmark for exotic car rentals. We eliminated non-transparent security deposits, excessive paperwork, and model substitution games.
            </p>
            <p className="text-gray-300 text-sm leading-relaxed">
              When you book a Porsche 911 GT3 RS or Ferrari F8 Tributo with LuxRide, you are guaranteed that exact vehicle, pristine, ceramic coated, and prepped to factory performance standards.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="glass-card p-4 rounded-2xl border border-white/10">
                <div className="text-2xl font-black text-[#00E5FF]">500+</div>
                <div className="text-xs text-gray-400">Pristine Fleet Cars</div>
              </div>
              <div className="glass-card p-4 rounded-2xl border border-white/10">
                <div className="text-2xl font-black text-[#7C4DFF]">100%</div>
                <div className="text-xs text-gray-400">Guaranteed Model Match</div>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden glass-panel border border-white/10 h-[400px]">
            <img
              src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80"
              alt="LuxRide Fleet Garage"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold text-white">Our Milestones</h2>
            <p className="text-xs text-gray-400 mt-2">The journey to becoming the world's premiere luxury car rental brand</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-card p-6 rounded-2xl border border-white/10 relative space-y-3"
              >
                <span className="text-2xl font-black text-[#00E5FF] block">{item.year}</span>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Meet the Team */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold text-white">Executive Leadership</h2>
            <p className="text-xs text-gray-400 mt-2">Driven by industry veterans passionate about performance</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="glass-card p-6 rounded-3xl border border-white/10 space-y-4 text-center group hover:border-[#00E5FF]/40 transition-all">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto border-2 border-[#00E5FF] group-hover:scale-105 transition-transform"
                />
                <div>
                  <h3 className="text-xl font-bold text-white">{member.name}</h3>
                  <p className="text-xs font-bold text-[#00E5FF] uppercase tracking-wider">{member.role}</p>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
