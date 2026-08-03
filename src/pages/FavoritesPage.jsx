import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaArrowRight } from 'react-icons/fa';
import CarCard from '../components/common/CarCard';
import { useApp } from '../context/AppContext';

export default function FavoritesPage() {
  const { favorites, cars } = useApp();

  useEffect(() => {
    document.title = 'Saved Vehicles | BMW M LUXRIDE';
    window.scrollTo(0, 0);
  }, []);

  const favoriteCars = cars.filter(c => favorites.includes(c.id));

  return (
    <main className="min-h-screen bg-black pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 border-b border-[#262626] pb-6">
          <div>
            <div className="m-stripe-badge mb-2" />
            <h1 className="text-4xl sm:text-6xl font-extrabold font-display text-white tracking-tight uppercase">
              SAVED <span className="text-[#1c69d4]">WISHLIST</span>
            </h1>
          </div>
          
          <div className="text-xs font-bold uppercase tracking-[1.5px] text-[#7e7e7e]">
            SAVED MODELS: <span className="text-white">{favoriteCars.length}</span>
          </div>
        </div>

        {favoriteCars.length === 0 ? (
          <div className="bg-[#1a1a1a] p-16 border border-[#3c3c3c] text-center space-y-5 max-w-xl mx-auto">
            <div className="w-14 h-14 bg-black border border-[#3c3c3c] flex items-center justify-center mx-auto text-[#e22718] text-xl">
              <FaHeart />
            </div>
            <h2 className="text-2xl font-bold font-display uppercase text-white">YOUR WISHLIST IS EMPTY</h2>
            <p className="text-xs font-light text-[#bbbbbb] leading-relaxed">
              Explore our exotic fleet catalog and click the heart icon on any model to save it to your personal garage.
            </p>
            <Link to="/cars" className="btn-bmw-filled text-xs">
              <span>BROWSE FLEET</span>
              <FaArrowRight className="text-[10px]" />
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
