import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import CarCard from '../common/CarCard';
import { useApp } from '../../context/AppContext';

export default function FeaturedSection() {
  const { cars } = useApp();
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'Sports', 'Electric', 'SUV', 'Convertible', 'Luxury'];

  const filteredCars = activeTab === 'All' 
    ? cars.slice(0, 6) 
    : cars.filter(c => c.category === activeTab).slice(0, 6);

  return (
    <section className="py-24 bg-[#080808] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#00E5FF] px-3.5 py-1.5 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30">
              FEATURED VEHICLES
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-3">
              Explore Our <span className="text-gradient">Premier Fleet</span>
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeTab === cat
                    ? 'btn-gradient text-black shadow-glow-cyan'
                    : 'glass-card text-gray-400 hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-16 text-center">
          <Link
            to="/cars"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl glass-card border border-[#00E5FF]/40 text-white font-bold text-sm hover:bg-[#00E5FF]/10 hover:border-[#00E5FF] transition-all hover:scale-105"
          >
            <span>View All 20+ Vehicles</span>
            <FaArrowRight className="text-xs text-[#00E5FF]" />
          </Link>
        </div>

      </div>
    </section>
  );
}
