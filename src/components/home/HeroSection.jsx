import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSearch, FaChevronRight, FaPlay, FaShieldAlt, FaKey, FaClock } from 'react-icons/fa';

export default function HeroSection() {
  const navigate = useNavigate();
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleSearch = (e) => {
    e.preventDefault();
    let query = '/cars?';
    if (selectedBrand !== 'All') query += `brand=${selectedBrand}&`;
    if (selectedCategory !== 'All') query += `category=${selectedCategory}`;
    navigate(query);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-black">
      {/* Background Image Carousel / Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=2000&q=90"
          alt="Porsche 911 GT3 RS Luxury Hero"
          className="w-full h-full object-cover object-center opacity-40 scale-105 filter brightness-90 saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-black/80" />
        <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />
      </div>

      {/* Decorative Floating Glowing Orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#00E5FF]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#7C4DFF]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center md:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Content Left Column */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-[#00E5FF]/30 text-xs font-bold tracking-widest uppercase text-[#00E5FF] shadow-glow-cyan">
              <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
              <span>THE ULTIMATE EXOTIC FLEET IN 2026</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
              Rent Your <br />
              <span className="text-gradient">Dream Supercar</span> <br />
              Today.
            </h1>

            {/* Subheading */}
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
              Unleash adrenaline with our handpicked fleet of 20+ exotic hypercars, luxury SUVs, and executive sedans. Instant white-glove doorstep delivery, zero hassle.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <Link
                to="/cars"
                className="btn-gradient px-8 py-4 rounded-xl text-base font-bold text-black flex items-center gap-3 shadow-lg shadow-[#00E5FF]/25"
              >
                <span>Explore Cars</span>
                <FaChevronRight className="text-xs" />
              </Link>

              <Link
                to="/booking"
                className="px-8 py-4 rounded-xl glass-card text-base font-bold text-white border border-white/20 hover:border-[#00E5FF]/50 transition-all flex items-center gap-2"
              >
                <span>Book Now</span>
              </Link>
            </div>

            {/* Key Trust Signals */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg">
              <div className="flex items-center gap-2.5 text-xs text-gray-300">
                <FaShieldAlt className="text-[#00E5FF] text-base shrink-0" />
                <span>Full Comprehensive Insurance</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-gray-300">
                <FaKey className="text-[#7C4DFF] text-base shrink-0" />
                <span>Doorstep VIP Key Delivery</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-gray-300">
                <FaClock className="text-[#00E5FF] text-base shrink-0" />
                <span>24/7 Dedicated Concierge</span>
              </div>
            </div>

          </motion.div>

          {/* Quick Search Overlay Card Right Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <form 
              onSubmit={handleSearch}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/15 shadow-2xl space-y-5"
            >
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-bold text-white">Find Your Perfect Ride</h3>
                <p className="text-xs text-gray-400">Search top luxury brands and high-performance specs</p>
              </div>

              {/* Brand Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Brand</label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full bg-[#111111] border border-white/15 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#00E5FF] transition-colors"
                >
                  <option value="All">All Brands (Porsche, Ferrari, Tesla...)</option>
                  <option value="Porsche">Porsche</option>
                  <option value="Lamborghini">Lamborghini</option>
                  <option value="Ferrari">Ferrari</option>
                  <option value="Tesla">Tesla</option>
                  <option value="BMW">BMW</option>
                  <option value="Mercedes-Benz">Mercedes-Benz</option>
                  <option value="Rolls-Royce">Rolls-Royce</option>
                  <option value="Aston Martin">Aston Martin</option>
                  <option value="Bugatti">Bugatti</option>
                </select>
              </div>

              {/* Category Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-[#111111] border border-white/15 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#00E5FF] transition-colors"
                >
                  <option value="All">All Categories (Sports, Electric, SUV...)</option>
                  <option value="Sports">Sports Supercars</option>
                  <option value="Electric">Electric Hypercars</option>
                  <option value="SUV">Exotic SUVs</option>
                  <option value="Convertible">Convertibles</option>
                  <option value="Luxury">Chauffeur Luxury</option>
                </select>
              </div>

              {/* Instant Search CTA */}
              <button
                type="submit"
                className="w-full btn-gradient py-4 rounded-xl font-extrabold text-sm text-black flex items-center justify-center gap-2 shadow-lg shadow-[#00E5FF]/20"
              >
                <FaSearch className="text-sm" />
                <span>Search Vehicles Now</span>
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
