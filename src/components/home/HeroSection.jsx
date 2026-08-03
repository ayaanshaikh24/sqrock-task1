import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSearch, FaChevronRight, FaShieldAlt, FaKey, FaClock } from 'react-icons/fa';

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
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 bg-black overflow-hidden">
      {/* Edge-to-Edge Full-Bleed Photography */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=2400&q=90"
          alt="BMW M High Performance Track Photography"
          className="w-full h-full object-cover object-center opacity-45 scale-105 filter brightness-90 saturate-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Display Title Column Left */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* M Tricolor Badge Accent */}
            <div className="inline-flex items-center gap-3">
              <div className="m-stripe-badge" />
              <span className="text-xs font-bold uppercase tracking-[2px] text-white">
                THE ULTIMATE EXOTIC FLEET
              </span>
            </div>

            {/* Display XL Headline */}
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black font-display text-white tracking-tight uppercase leading-[0.95]">
              TOO MUCH <br />
              <span className="text-[#1c69d4]">IS JUST</span> <br />
              ENOUGH.
            </h1>

            {/* Sub-headline */}
            <p className="text-[#bbbbbb] text-sm sm:text-base max-w-xl font-light leading-relaxed">
              Experience the sheer motorsport engineering of high-horsepower BMW M models and world-class hypercars. White-glove doorstep delivery, zero friction.
            </p>

            {/* Rectangular Industrial Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link to="/cars" className="btn-bmw-filled">
                <span>EXPLORE FLEET</span>
                <FaChevronRight className="text-[10px]" />
              </Link>

              <Link to="/booking" className="btn-bmw">
                <span>BOOK VEHICLE NOW</span>
              </Link>
            </div>

            {/* Key Engineering Trust Callouts */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#262626] max-w-lg">
              <div className="flex items-center gap-2.5 text-xs text-[#bbbbbb] font-light">
                <FaShieldAlt className="text-[#0066b1] text-xs shrink-0" />
                <span>Zero Deductible Insurance</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#bbbbbb] font-light">
                <FaKey className="text-[#1c69d4] text-xs shrink-0" />
                <span>Doorstep Key Handover</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#bbbbbb] font-light">
                <FaClock className="text-[#e22718] text-xs shrink-0" />
                <span>24/7 Motorsport Concierge</span>
              </div>
            </div>

          </motion.div>

          {/* Search Card Right Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <form 
              onSubmit={handleSearch}
              className="bg-[#1a1a1a] p-6 sm:p-8 border border-[#3c3c3c] space-y-5 rounded-none relative shadow-2xl"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0066b1] via-[#1c69d4] to-[#e22718]" />

              <div className="border-b border-[#262626] pb-4">
                <h3 className="text-xl font-bold font-display uppercase tracking-tight text-white">DISCOVER YOUR VEHICLE</h3>
                <p className="text-xs text-[#bbbbbb] font-light">Filter by performance specification or brand</p>
              </div>

              {/* Brand Selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">BRAND MANUFACTURER</label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full bg-black border border-[#3c3c3c] py-3 px-4 text-xs font-light text-white focus:outline-none focus:border-white"
                >
                  <option value="All">ALL BRANDS (BMW M, PORSCHE, FERRARI...)</option>
                  <option value="BMW">BMW M</option>
                  <option value="Porsche">PORSCHE</option>
                  <option value="Lamborghini">LAMBORGHINI</option>
                  <option value="Ferrari">FERRARI</option>
                  <option value="Tesla">TESLA</option>
                  <option value="Mercedes-Benz">MERCEDES-BENZ</option>
                  <option value="Rolls-Royce">ROLLS-ROYCE</option>
                  <option value="Aston Martin">ASTON MARTIN</option>
                  <option value="Bugatti">BUGATTI</option>
                </select>
              </div>

              {/* Category Selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">MODEL CATEGORY</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-black border border-[#3c3c3c] py-3 px-4 text-xs font-light text-white focus:outline-none focus:border-white"
                >
                  <option value="All">ALL CATEGORIES (SPORTS, ELECTRIC, SUV...)</option>
                  <option value="Sports">SPORTS COMPETITION</option>
                  <option value="Electric">ELECTRIC HYPERCAR</option>
                  <option value="SUV">EXOTIC SUV</option>
                  <option value="Convertible">OPEN-TOP CONVERTIBLE</option>
                  <option value="Luxury">CHAUFFEUR LUXURY</option>
                </select>
              </div>

              {/* Instant Search CTA */}
              <button
                type="submit"
                className="w-full btn-bmw-filled py-4 text-center justify-center font-bold text-xs uppercase tracking-[1.5px] flex items-center gap-2"
              >
                <FaSearch className="text-xs" />
                <span>SEARCH FLEET CATALOG</span>
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
