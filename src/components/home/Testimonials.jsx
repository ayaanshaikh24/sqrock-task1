import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaCheckCircle } from 'react-icons/fa';
import RatingStars from '../common/RatingStars';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      id: 1,
      name: 'Marcus Sterling',
      role: 'Tech Executive & Car Collector',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      carBooked: 'Porsche 911 GT3 RS',
      content: 'LuxRide delivered the GT3 RS straight to my private hanger in Malibu. The car was immaculately prepped, ceramic coated, and sounded unreal. Best supercar rental service period.',
      rating: 5.0
    },
    {
      id: 2,
      name: 'Elena Rostova',
      role: 'Fashion Designer',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
      carBooked: 'Lamborghini Huracán EVO',
      content: 'Rented the Huracán Spyder for a weekend drive through the coastal highway. Zero deposit friction and the concierge was on point 24/7. Will definitely book again next month!',
      rating: 5.0
    },
    {
      id: 3,
      name: 'David Vance',
      role: 'Venture Capitalist',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      carBooked: 'Rolls-Royce Ghost',
      content: 'Needed chauffeur-level luxury for executive client meetings. The Ghost Series II arrived 15 minutes early and was whisper quiet. True white-glove hospitality.',
      rating: 5.0
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const current = reviews[currentIndex];

  return (
    <section className="py-24 bg-[#080808] relative overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#00E5FF] px-3.5 py-1.5 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30">
            CLIENT REVIEWS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Trusted by <span className="text-gradient">Discerning Drivers</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            See what our VIP renters say about their LuxRide experience.
          </p>
        </div>

        {/* Testimonial Slider Card */}
        <div className="max-w-4xl mx-auto relative">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/15 shadow-2xl relative"
            >
              <FaQuoteLeft className="text-5xl text-[#00E5FF]/20 absolute top-8 right-8 pointer-events-none" />

              <div className="space-y-6">
                {/* Rating */}
                <RatingStars rating={current.rating} size="lg" />

                {/* Review Text */}
                <p className="text-lg sm:text-2xl font-medium text-gray-200 italic leading-relaxed">
                  "{current.content}"
                </p>

                {/* Author Info */}
                <div className="flex items-center justify-between pt-6 border-t border-white/10">
                  <div className="flex items-center gap-4">
                    <img
                      src={current.avatar}
                      alt={current.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-[#00E5FF]"
                    />
                    <div>
                      <h4 className="text-base font-bold text-white flex items-center gap-1.5">
                        <span>{current.name}</span>
                        <FaCheckCircle className="text-[#00E5FF] text-xs" title="Verified Renter" />
                      </h4>
                      <p className="text-xs text-gray-400">{current.role}</p>
                    </div>
                  </div>

                  <div className="hidden sm:block text-right">
                    <span className="text-xs text-gray-400 block">Rented Vehicle</span>
                    <span className="text-xs font-bold text-[#00E5FF]">{current.carBooked}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex items-center gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    currentIndex === idx
                      ? 'w-8 bg-[#00E5FF]'
                      : 'w-2.5 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to review ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="p-3 rounded-xl glass-card text-gray-300 hover:text-white hover:border-[#00E5FF]/40 transition-all"
                aria-label="Previous review"
              >
                <FaChevronLeft />
              </button>
              <button
                onClick={handleNext}
                className="p-3 rounded-xl glass-card text-gray-300 hover:text-white hover:border-[#00E5FF]/40 transition-all"
                aria-label="Next review"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
