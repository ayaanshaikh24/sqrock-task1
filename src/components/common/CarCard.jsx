import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaGasPump, 
  FaCogs, 
  FaUserFriends, 
  FaTachometerAlt, 
  FaHeart, 
  FaRegHeart,
  FaBalanceScale,
  FaArrowRight
} from 'react-icons/fa';
import RatingStars from './RatingStars';
import { useApp } from '../../context/AppContext';

export default function CarCard({ car }) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite, compareList, toggleCompare } = useApp();

  const favorited = isFavorite(car.id);
  const isCompared = compareList.includes(car.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      className="group relative rounded-2xl bg-[#111111] border border-white/10 hover:border-[#00E5FF]/40 transition-all duration-300 hover:shadow-glow-cyan overflow-hidden flex flex-col h-full"
    >
      {/* Top Image Container */}
      <div className="relative h-56 w-full overflow-hidden bg-black/40">
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/30" />

        {/* Category & Availability Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-[#00E5FF] border border-[#00E5FF]/30">
            {car.category}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider backdrop-blur-md border ${
            car.available
              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
              : 'bg-amber-500/20 text-amber-400 border-amber-500/40'
          }`}>
            {car.available ? 'Available' : 'Reserved'}
          </span>
        </div>

        {/* Favorite & Compare Action Overlay */}
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleCompare(car.id);
            }}
            className={`p-2 rounded-xl backdrop-blur-md transition-all ${
              isCompared
                ? 'bg-[#7C4DFF] text-white shadow-glow-purple'
                : 'bg-black/60 text-gray-300 hover:text-white hover:bg-black/80'
            }`}
            title={isCompared ? 'Remove from Compare' : 'Add to Compare'}
          >
            <FaBalanceScale className="text-sm" />
          </button>

          <button
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(car.id);
            }}
            className="p-2 rounded-xl bg-black/60 backdrop-blur-md text-white hover:bg-black/80 transition-all"
            title={favorited ? 'Remove from Wishlist' : 'Save to Wishlist'}
          >
            {favorited ? (
              <FaHeart className="text-sm text-rose-500 animate-pulse" />
            ) : (
              <FaRegHeart className="text-sm text-gray-300 hover:text-rose-400" />
            )}
          </button>
        </div>

        {/* Year badge */}
        <div className="absolute bottom-3 left-3 text-xs font-semibold text-gray-300">
          {car.year} Model
        </div>
      </div>

      {/* Content Container */}
      <div className="p-5 flex flex-col flex-grow justify-between space-y-4">
        
        <div>
          {/* Brand & Model */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs uppercase font-extrabold tracking-widest text-[#00E5FF]">
                {car.brand}
              </p>
              <h3 className="text-xl font-bold text-white group-hover:text-[#00E5FF] transition-colors leading-tight">
                {car.model}
              </h3>
            </div>
            <div className="text-right shrink-0">
              <span className="text-2xl font-extrabold text-white">${car.pricePerDay}</span>
              <span className="text-xs text-gray-400 block -mt-1">/ day</span>
            </div>
          </div>

          {/* Rating */}
          <div className="mt-2">
            <RatingStars rating={car.rating} reviews={car.reviews} />
          </div>

          {/* Specs Grid Pills */}
          <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs text-gray-300 bg-white/5 py-1.5 px-2.5 rounded-lg">
              <FaGasPump className="text-[#00E5FF] text-xs" />
              <span className="truncate">{car.fuel}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-300 bg-white/5 py-1.5 px-2.5 rounded-lg">
              <FaCogs className="text-[#7C4DFF] text-xs" />
              <span className="truncate">{car.transmission}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-300 bg-white/5 py-1.5 px-2.5 rounded-lg">
              <FaTachometerAlt className="text-[#00E5FF] text-xs" />
              <span>{car.horsepower} HP</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-300 bg-white/5 py-1.5 px-2.5 rounded-lg">
              <FaUserFriends className="text-[#7C4DFF] text-xs" />
              <span>{car.seats} Seats</span>
            </div>
          </div>
        </div>

        {/* Card Actions */}
        <div className="grid grid-cols-2 gap-2.5 pt-2">
          <Link
            to={`/cars/${car.id}`}
            className="w-full py-2.5 px-3 rounded-xl border border-white/15 text-center font-semibold text-xs text-gray-200 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center gap-1.5"
          >
            <span>Details</span>
          </Link>

          <button
            onClick={() => navigate(`/booking?carId=${car.id}`)}
            className="w-full btn-gradient py-2.5 px-3 rounded-xl text-center font-bold text-xs text-black flex items-center justify-center gap-1.5"
          >
            <span>Book Now</span>
            <FaArrowRight className="text-[10px]" />
          </button>
        </div>

      </div>
    </motion.div>
  );
}
