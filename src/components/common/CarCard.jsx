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
    <div className="group relative bg-[#1a1a1a] border border-[#3c3c3c] hover:border-white transition-colors duration-200 rounded-none flex flex-col h-full overflow-hidden">
      
      {/* Top Image Container */}
      <div className="relative h-56 w-full overflow-hidden bg-black">
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-black/40" />

        {/* Top M Tricolor Stripe Tag */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0066b1] via-[#1c69d4] to-[#e22718]" />

        {/* Category & Availability Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-[1.5px] bg-black/90 text-white border border-[#3c3c3c]">
            {car.category}
          </span>
          <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-[1.5px] border ${
            car.available
              ? 'bg-emerald-950/80 text-emerald-400 border-emerald-800'
              : 'bg-amber-950/80 text-amber-400 border-amber-800'
          }`}>
            {car.available ? 'AVAILABLE' : 'RESERVED'}
          </span>
        </div>

        {/* Floating Circle Action Buttons */}
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleCompare(car.id);
            }}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
              isCompared
                ? 'bg-[#1c69d4] text-white'
                : 'bg-black/70 text-[#bbbbbb] hover:text-white hover:bg-black'
            }`}
            title={isCompared ? 'Remove from Compare' : 'Add to Compare'}
          >
            <FaBalanceScale className="text-xs" />
          </button>

          <button
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(car.id);
            }}
            className="w-9 h-9 rounded-full bg-black/70 text-white hover:bg-black flex items-center justify-center transition-all"
            title={favorited ? 'Remove from Wishlist' : 'Save to Wishlist'}
          >
            {favorited ? (
              <FaHeart className="text-xs text-[#e22718]" />
            ) : (
              <FaRegHeart className="text-xs text-[#bbbbbb] hover:text-white" />
            )}
          </button>
        </div>

        {/* Year Label */}
        <div className="absolute bottom-3 left-3 text-[11px] font-mono tracking-wider text-[#bbbbbb]">
          {car.year} MODEL
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
        
        <div>
          {/* Brand & Model */}
          <div className="flex items-start justify-between gap-2 border-b border-[#262626] pb-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#1c69d4]">
                {car.brand}
              </span>
              <h3 className="text-2xl font-bold font-display text-white tracking-tight uppercase leading-none mt-1 group-hover:text-white">
                {car.model}
              </h3>
            </div>
            <div className="text-right shrink-0">
              <span className="text-2xl font-black font-display text-white">${car.pricePerDay}</span>
              <span className="text-[10px] text-[#7e7e7e] block uppercase tracking-wider -mt-1">/ DAY</span>
            </div>
          </div>

          {/* Rating */}
          <div className="mt-3">
            <RatingStars rating={car.rating} reviews={car.reviews} />
          </div>

          {/* Specs Grid Pills */}
          <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-[#262626]">
            <div className="flex items-center gap-2 text-xs text-[#bbbbbb] bg-[#0d0d0d] p-2 border border-[#262626]">
              <FaGasPump className="text-[#1c69d4] text-xs shrink-0" />
              <span className="truncate font-light text-[11px]">{car.fuel}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#bbbbbb] bg-[#0d0d0d] p-2 border border-[#262626]">
              <FaCogs className="text-[#0066b1] text-xs shrink-0" />
              <span className="truncate font-light text-[11px]">{car.transmission}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#bbbbbb] bg-[#0d0d0d] p-2 border border-[#262626]">
              <FaTachometerAlt className="text-[#e22718] text-xs shrink-0" />
              <span className="font-light text-[11px]">{car.horsepower} HP</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#bbbbbb] bg-[#0d0d0d] p-2 border border-[#262626]">
              <FaUserFriends className="text-[#1c69d4] text-xs shrink-0" />
              <span className="font-light text-[11px]">{car.seats} SEATS</span>
            </div>
          </div>
        </div>

        {/* Card Actions */}
        <div className="grid grid-cols-2 gap-2.5 pt-2">
          <Link
            to={`/cars/${car.id}`}
            className="w-full py-2.5 border border-[#3c3c3c] text-center font-bold text-xs uppercase tracking-[1.5px] text-white hover:bg-white hover:text-black transition-all flex items-center justify-center"
          >
            <span>DETAILS</span>
          </Link>

          <button
            onClick={() => navigate(`/booking?carId=${car.id}`)}
            className="w-full btn-bmw-filled py-2.5 text-center font-bold text-xs uppercase tracking-[1.5px] flex items-center justify-center gap-1.5"
          >
            <span>BOOK</span>
            <FaArrowRight className="text-[10px]" />
          </button>
        </div>

      </div>
    </div>
  );
}
