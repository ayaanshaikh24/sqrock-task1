import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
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
  FaTimes
} from 'react-icons/fa';
import RatingStars from '../components/common/RatingStars';
import CarCard from '../components/common/CarCard';
import { useApp } from '../context/AppContext';

export default function CarDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cars, isFavorite, toggleFavorite, toggleCompare, compareList, addToRecentlyViewed } = useApp();

  const car = cars.find(c => c.id === id) || cars[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (car) {
      document.title = `${car.brand} ${car.model} | LUXRIDE`;
      window.scrollTo(0, 0);
      addToRecentlyViewed(car.id);
      setActiveImageIndex(0);
    }
  }, [id, car]);

  if (!car) {
    return (
      <main className="min-h-screen bg-black pt-28 pb-20 flex items-center justify-center p-4">
        <div className="bg-[#1a1a1a] p-12 border border-[#3c3c3c] text-center space-y-4 max-w-lg w-full">
          <div className="text-5xl text-[#7e7e7e]">🏎️</div>
          <h2 className="text-2xl font-bold font-display uppercase text-white">NO VEHICLES AVAILABLE</h2>
          <p className="text-xs font-light text-[#bbbbbb] leading-relaxed">
            The exotic fleet is currently empty or the selected vehicle is no longer listed in the garage catalog.
          </p>
          <Link to="/cars" className="btn-bmw-filled text-xs">
            <span>RETURN TO CATALOG</span>
          </Link>
        </div>
      </main>
    );
  }

  const favorited = isFavorite(car.id);
  const isCompared = compareList.includes(car.id);
  const galleryImages = car.gallery || [car.image];
  const relatedCars = cars.filter(c => c.id !== car.id && (c.category === car.category || c.brand === car.brand)).slice(0, 3);

  return (
    <main className="min-h-screen bg-black pt-28 pb-20">
      
      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 text-white text-2xl p-3 bg-[#1a1a1a] border border-[#3c3c3c]"
            >
              <FaTimes />
            </button>
            <img
              src={galleryImages[activeImageIndex]}
              alt={`${car.brand} ${car.model}`}
              className="max-w-full max-h-[85vh] object-contain border border-[#3c3c3c]"
            />
          </div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7e7e7e] mb-6">
          <Link to="/" className="hover:text-white">HOME</Link>
          <span>/</span>
          <Link to="/cars" className="hover:text-white">CATALOG</Link>
          <span>/</span>
          <span className="text-white">{car.brand} {car.model}</span>
        </div>

        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-[#262626] pb-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[1.5px] bg-[#1c69d4] text-white">
                {car.category}
              </span>
              <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[1.5px] border ${
                car.available ? 'bg-emerald-950 text-emerald-400 border-emerald-800' : 'bg-amber-950 text-amber-400 border-amber-800'
              }`}>
                {car.available ? 'AVAILABLE' : 'RESERVED'}
              </span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold font-display text-white tracking-tight uppercase mt-2">
              {car.brand} <span className="text-[#1c69d4]">{car.model}</span>
            </h1>
            <p className="text-xs text-[#bbbbbb] font-light mt-1">{car.year} MODEL YEAR • {car.engine}</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-4xl font-black font-display text-white">₹{car.pricePerDay?.toLocaleString('en-IN')}</div>
              <div className="text-[10px] text-[#7e7e7e] uppercase tracking-wider">/ DAY (TAXES INCLUDED)</div>
            </div>

            <button
              onClick={() => toggleFavorite(car.id)}
              className="w-11 h-11 bg-[#1a1a1a] border border-[#3c3c3c] flex items-center justify-center text-white hover:border-white"
              title="Save to Wishlist"
            >
              {favorited ? <FaHeart className="text-[#e22718] text-base" /> : <FaRegHeart className="text-base text-[#bbbbbb]" />}
            </button>

            <button
              onClick={() => toggleCompare(car.id)}
              className={`w-11 h-11 flex items-center justify-center transition-all ${
                isCompared ? 'bg-[#1c69d4] text-white' : 'bg-[#1a1a1a] border border-[#3c3c3c] text-[#bbbbbb] hover:text-white'
              }`}
              title="Add to Compare"
            >
              <FaBalanceScale className="text-base" />
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Left Gallery & Specs */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Gallery Main */}
            <div className="space-y-4">
              <div className="relative h-[380px] sm:h-[480px] w-full bg-black border border-[#3c3c3c] overflow-hidden group">
                <img
                  src={galleryImages[activeImageIndex]}
                  alt={`${car.brand} ${car.model}`}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setLightboxOpen(true)}
                  className="absolute bottom-4 right-4 p-3 bg-black/80 text-white border border-[#3c3c3c] hover:bg-black"
                >
                  <FaExpand />
                </button>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-4">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`h-24 overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx ? 'border-white' : 'border-[#3c3c3c] opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Spec Cell Technical Cards */}
            <div className="bg-[#1a1a1a] p-6 sm:p-8 border border-[#3c3c3c] space-y-4">
              <h3 className="text-xl font-bold font-display uppercase tracking-tight text-white mb-4">TELEMETRY & ENGINE SPECIFICATIONS</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="spec-cell text-center space-y-1">
                  <FaTachometerAlt className="text-[#1c69d4] text-xl mx-auto" />
                  <div className="text-2xl font-extrabold font-display text-white">{car.horsepower} HP</div>
                  <div className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">HORSEPOWER</div>
                </div>
                <div className="spec-cell text-center space-y-1">
                  <FaTachometerAlt className="text-[#e22718] text-xl mx-auto" />
                  <div className="text-2xl font-extrabold font-display text-white">{car.acceleration}</div>
                  <div className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">0-60 MPH</div>
                </div>
                <div className="spec-cell text-center space-y-1">
                  <FaGasPump className="text-[#1c69d4] text-xl mx-auto" />
                  <div className="text-2xl font-extrabold font-display text-white">{car.topSpeed} KM/H</div>
                  <div className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">TOP SPEED</div>
                </div>
                <div className="spec-cell text-center space-y-1">
                  <FaCogs className="text-[#0066b1] text-xl mx-auto" />
                  <div className="text-2xl font-extrabold font-display text-white">{car.seats} SEATS</div>
                  <div className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">CAPACITY</div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-[#1a1a1a] p-6 sm:p-8 border border-[#3c3c3c] space-y-3">
              <h3 className="text-xl font-bold font-display uppercase tracking-tight text-white">MOTORSPORT DESCRIPTION</h3>
              <p className="text-[#bbbbbb] text-xs font-light leading-relaxed">{car.description}</p>
            </div>

            {/* Features */}
            {car.features && (
              <div className="bg-[#1a1a1a] p-6 sm:p-8 border border-[#3c3c3c] space-y-4">
                <h3 className="text-xl font-bold font-display uppercase tracking-tight text-white">EQUIPPED AMENITIES</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {car.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs text-[#bbbbbb] font-light">
                      <FaCheckCircle className="text-[#1c69d4] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Instant Booking Bar */}
          <div className="lg:col-span-4">
            <div className="bg-[#1a1a1a] p-6 sm:p-8 border border-[#3c3c3c] sticky top-28 space-y-6 shadow-2xl">
              <div className="border-b border-[#262626] pb-4">
                <div className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#1c69d4]">DAILY RATE</div>
                <div className="text-4xl font-black font-display text-white mt-1">₹{car.pricePerDay?.toLocaleString('en-IN')}</div>
                <div className="text-xs text-[#bbbbbb] font-light mt-1">Includes 150 miles/day + VIP Insurance</div>
              </div>

              <div className="space-y-3 text-xs text-[#bbbbbb] font-light">
                <div className="flex items-center justify-between">
                  <span>POWERTRAIN:</span>
                  <span className="font-bold text-white">{car.fuel}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>TRANSMISSION:</span>
                  <span className="font-bold text-white">{car.transmission}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>MOTORSPORT RATING:</span>
                  <RatingStars rating={car.rating} reviews={car.reviews} />
                </div>
              </div>

              <button
                onClick={() => navigate(`/booking?carId=${car.id}`)}
                className="w-full btn-bmw-filled py-4 text-center justify-center text-xs font-bold uppercase tracking-[1.5px] flex items-center gap-2"
              >
                <span>RESERVE MODEL NOW</span>
                <FaArrowRight className="text-[10px]" />
              </button>

              <div className="p-4 bg-black border border-[#262626] text-[11px] text-[#bbbbbb] font-light space-y-2">
                <div className="flex items-center gap-2 text-white font-bold uppercase tracking-wider">
                  <FaShieldAlt className="text-[#1c69d4]" /> GUARANTEED EXACT MODEL
                </div>
                <p>Instant digital reservation stored in your browser. Cancel anytime up to 24h before pickup.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Related Vehicles */}
        {relatedCars.length > 0 && (
          <div className="mt-16 space-y-6 border-t border-[#262626] pt-12">
            <h3 className="text-2xl font-bold font-display uppercase tracking-tight text-white">SIMILAR HIGH-PERFORMANCE MODELS</h3>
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
