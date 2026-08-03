import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHeart, FaArrowRight, FaTrash } from 'react-icons/fa';
import CarCard from '../components/common/CarCard';
import { useApp } from '../context/AppContext';

export default function FavoritesPage() {
  const { favorites, cars } = useApp();

  useEffect(() => {
    document.title = 'My Wishlist | LuxRide';
    window.scrollTo(0, 0);
  }, []);

  const favoriteCars = cars.filter(c => favorites.includes(c.id));

  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-rose-500 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30">
              SAVED VEHICLES
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-3">
              Your <span className="text-gradient">Dream Wishlist</span>
            </h1>
          </div>
          
          <div className="text-sm font-semibold text-gray-400">
            Saved Vehicles: <span className="text-[#00E5FF] font-bold">{favoriteCars.length}</span>
          </div>
        </div>

        {favoriteCars.length === 0 ? (
          <div className="glass-panel p-16 rounded-3xl border border-white/10 text-center space-y-5 max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto text-rose-500 text-2xl">
              <FaHeart />
            </div>
            <h2 className="text-2xl font-bold text-white">Your Wishlist is Empty</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Explore our exotic supercar fleet and click the heart icon on any vehicle to save it to your personal garage.
            </p>
            <Link
              to="/cars"
              className="btn-gradient px-8 py-3.5 rounded-xl font-extrabold text-sm text-black inline-flex items-center gap-2"
            >
              <span>Browse Fleet</span>
              <FaArrowRight className="text-xs" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {favoriteCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}

      </div>
    </main>
  );
}
