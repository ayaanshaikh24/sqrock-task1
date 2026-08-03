import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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
    <section className="py-24 bg-black border-t border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-[#262626] pb-6">
          <div>
            <div className="m-stripe-badge mb-2" />
            <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight uppercase">
              PREMIER <span className="text-[#1c69d4]">M FLEET</span> COLLECTION
            </h2>
          </div>

          {/* Category Tabs (Text-only with 1.5px tracking & active 2px underline) */}
          <div className="flex items-center gap-6 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`text-xs font-bold uppercase tracking-[1.5px] py-2 relative whitespace-nowrap transition-colors ${
                  activeTab === cat
                    ? 'text-white'
                    : 'text-[#bbbbbb] hover:text-white'
                }`}
              >
                {cat}
                {activeTab === cat && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white" />
                )}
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
          <Link to="/cars" className="btn-bmw">
            <span>EXPLORE ALL 20+ VEHICLES</span>
            <FaArrowRight className="text-[10px]" />
          </Link>
        </div>

      </div>
    </section>
  );
}
