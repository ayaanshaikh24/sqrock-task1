import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaTachometerAlt, 
  FaGasPump, 
  FaCogs, 
  FaUserFriends, 
  FaHeart, 
  FaRegHeart, 
  FaCheckCircle, 
  FaBalanceScale, 
  FaShieldAlt, 
  FaArrowRight, 
  FaExpand, 
  FaTimes,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';
import RatingStars from '../components/common/RatingStars';
import CarCard from '../components/common/CarCard';
import { useApp } from '../context/AppContext';

export default function CarDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cars, isFavorite, toggleFavorite, toggleCompare, compareList, addToRecentlyViewed, recentlyViewed } = useApp();

  const car = cars.find(c => c.id === id) || cars[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (car) {
      document.title = `${car.brand} ${car.model} | LuxRide`;
      window.scrollTo(0, 0);
      addToRecentlyViewed(car.id);
      setActiveImageIndex(0);
    }
  }, [id, car]);

  if (!car) return null;

  const favorited = isFavorite(car.id);
  const isCompared = compareList.includes(car.id);

  // Related cars by category or brand
  const relatedCars = cars.filter(c => c.id !== car.id && (c.category === car.category || c.brand === car.brand)).slice(0, 3);
  
  // Recently viewed objects
  const recentlyViewedCars = cars.filter(c => c.id !== car.id && recentlyViewed.includes(c.id)).slice(0, 3);

  const galleryImages = car.gallery || [car.image];

  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-20">
      
      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 text-white text-2xl p-3 glass-card rounded-full"
            >
              <FaTimes />
            </button>
            <img
              src={galleryImages[activeImageIndex]}
              alt={`${car.brand} ${car.model}`}
              className="max-w-full max-h-[85vh] object-contain rounded-2xl border border-white/10"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-6">
          <Link to="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <Link to="/cars" className="hover:text-white">Cars</Link>
          <span>/</span>
          <span className="text-[#00E5FF] font-semibold">{car.brand} {car.model}</span>
        </div>

        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/30 uppercase">
                {car.category}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                car.available ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' : 'bg-amber-500/20 text-amber-400 border-amber-500/40'
              }`}>
                {car.available ? 'Available' : 'Reserved'}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-2">
              {car.brand} <span className="text-gradient">{car.model}</span>
            </h1>
            <p className="text-sm text-gray-400 mt-1">{car.year} Model • {car.engine}</p>
          </div>

          {/* Price Header & Action buttons */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-3xl font-black text-white">${car.pricePerDay}</div>
              <div className="text-xs text-gray-400">/ day (Taxes included)</div>
            </div>

            <button
              onClick={() => toggleFavorite(car.id)}
              className="p-3.5 rounded-xl glass-card text-white hover:text-rose-500 transition-colors"
              title="Save to Wishlist"
            >
              {favorited ? <FaHeart className="text-rose-500 text-lg" /> : <FaRegHeart className="text-lg" />}
            </button>

            <button
              onClick={() => toggleCompare(car.id)}
              className={`p-3.5 rounded-xl transition-all ${
                isCompared ? 'bg-[#7C4DFF] text-white shadow-glow-purple' : 'glass-card text-gray-300 hover:text-white'
              }`}
              title="Add to Compare"
            >
              <FaBalanceScale className="text-lg" />
            </button>
          </div>
        </div>

        {/* Main Grid: Gallery Left + Specs & Booking Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Left Column: Gallery & Description */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Gallery Main Container */}
            <div className="space-y-4">
              <div className="relative h-[380px] sm:h-[480px] w-full rounded-3xl overflow-hidden glass-panel border border-white/10 group">
                <img
                  src={galleryImages[activeImageIndex]}
                  alt={`${car.brand} ${car.model}`}
                  className="w-full h-full object-cover transition-transform duration-500"
                />
                <button
                  onClick={() => setLightboxOpen(true)}
                  className="absolute bottom-4 right-4 p-3 rounded-xl bg-black/70 backdrop-blur-md text-white hover:bg-black/90 transition-all"
                  title="Full Screen View"
                >
                  <FaExpand />
                </button>
              </div>

              {/* Gallery Thumbnails */}
              <div className="grid grid-cols-4 gap-4">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`h-24 rounded-2xl overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx ? 'border-[#00E5FF] scale-105 shadow-glow-cyan' : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Performance Specs Grid Cards */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Engine & Performance Specs</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="glass-card p-4 rounded-2xl border border-white/10 text-center space-y-1">
                  <FaTachometerAlt className="text-[#00E5FF] text-xl mx-auto" />
                  <div className="text-lg font-extrabold text-white">{car.horsepower} HP</div>
                  <div className="text-[11px] text-gray-400 uppercase tracking-wider">Horsepower</div>
                </div>
                <div className="glass-card p-4 rounded-2xl border border-white/10 text-center space-y-1">
                  <FaTachometerAlt className="text-[#7C4DFF] text-xl mx-auto" />
                  <div className="text-lg font-extrabold text-white">{car.acceleration}</div>
                  <div className="text-[11px] text-gray-400 uppercase tracking-wider">0-60 MPH</div>
                </div>
                <div className="glass-card p-4 rounded-2xl border border-white/10 text-center space-y-1">
                  <FaGasPump className="text-[#00E5FF] text-xl mx-auto" />
                  <div className="text-lg font-extrabold text-white">{car.topSpeed} km/h</div>
                  <div className="text-[11px] text-gray-400 uppercase tracking-wider">Top Speed</div>
                </div>
                <div className="glass-card p-4 rounded-2xl border border-white/10 text-center space-y-1">
                  <FaCogs className="text-[#7C4DFF] text-xl mx-auto" />
                  <div className="text-lg font-extrabold text-white">{car.seats} Seats</div>
                  <div className="text-[11px] text-gray-400 uppercase tracking-wider">Capacity</div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-3">
              <h3 className="text-xl font-bold text-white">Vehicle Description</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{car.description}</p>
            </div>

            {/* Included VIP Features */}
            {car.features && (
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4">
                <h3 className="text-xl font-bold text-white">Equipped Features & Amenities</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {car.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-sm text-gray-200">
                      <FaCheckCircle className="text-[#00E5FF] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Instant Booking Card */}
          <div className="lg:col-span-4">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/15 shadow-2xl sticky top-28 space-y-6">
              <div className="border-b border-white/10 pb-4">
                <div className="text-xs uppercase tracking-widest text-[#00E5FF] font-bold">DAILY RATE</div>
                <div className="text-4xl font-extrabold text-white mt-1">${car.pricePerDay}</div>
                <div className="text-xs text-gray-400 mt-1">Includes 150 miles/day + VIP Insurance</div>
              </div>

              {/* Summary Perks */}
              <div className="space-y-3 text-xs text-gray-300">
                <div className="flex items-center justify-between">
                  <span>Engine Powertrain:</span>
                  <span className="font-bold text-white">{car.fuel}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Transmission:</span>
                  <span className="font-bold text-white">{car.transmission}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Rating:</span>
                  <RatingStars rating={car.rating} reviews={car.reviews} />
                </div>
              </div>

              {/* Book Now Button */}
              <button
                onClick={() => navigate(`/booking?carId=${car.id}`)}
                className="w-full btn-gradient py-4 rounded-xl font-extrabold text-sm text-black flex items-center justify-center gap-2 shadow-lg shadow-[#00E5FF]/25"
              >
                <span>Reserve This Vehicle</span>
                <FaArrowRight className="text-xs" />
              </button>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-gray-400 space-y-2">
                <div className="flex items-center gap-2 text-white font-bold">
                  <FaShieldAlt className="text-[#00E5FF]" /> Zero Paperwork Guarantee
                </div>
                <p>Instant booking confirmation stored directly in your browser. Cancel anytime up to 24h before pickup.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Related Vehicles Slider / Grid */}
        {relatedCars.length > 0 && (
          <div className="mt-16 space-y-6 border-t border-white/10 pt-12">
            <h3 className="text-2xl font-bold text-white">Similar Luxury Vehicles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedCars.map(rCar => (
                <CarCard key={rCar.id} car={rCar} />
              ))}
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
