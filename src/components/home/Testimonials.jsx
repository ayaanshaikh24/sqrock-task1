import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaCheckCircle } from 'react-icons/fa';
import RatingStars from '../common/RatingStars';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      id: 1,
      name: 'MARCUS STERLING',
      role: 'TECH EXECUTIVE & M COLLECTOR',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      carBooked: 'PORSCHE 911 GT3 RS',
      content: 'LuxRide delivered the GT3 RS straight to my private hangar in Malibu. The car was immaculately prepped, ceramic coated, and sounded unreal. Best supercar rental service period.',
      rating: 5.0
    },
    {
      id: 2,
      name: 'ELENA ROSTOVA',
      role: 'AUTOMOTIVE DESIGNER',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
      carBooked: 'LAMBORGHINI HURACÁN EVO',
      content: 'Rented the Huracán Spyder for a weekend drive through the coastal highway. Zero deposit friction and the concierge was on point 24/7. Will definitely book again.',
      rating: 5.0
    },
    {
      id: 3,
      name: 'DAVID VANCE',
      role: 'VENTURE CAPITALIST',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      carBooked: 'ROLLS-ROYCE GHOST',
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
    <section className="py-24 bg-black border-b border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="m-stripe-badge mx-auto" />
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight uppercase">
            CLIENT <span className="text-[#1c69d4]">TESTIMONIALS</span>
          </h2>
          <p className="text-[#bbbbbb] text-sm sm:text-base font-light">
            Verified feedback from discerning drivers and motorsport enthusiasts.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
              className="bg-[#1a1a1a] p-8 sm:p-12 border border-[#3c3c3c] relative space-y-6"
            >
              <FaQuoteLeft className="text-5xl text-[#262626] absolute top-8 right-8 pointer-events-none" />

              <div className="space-y-6">
                <RatingStars rating={current.rating} size="lg" />

                <p className="text-base sm:text-xl font-light text-white leading-relaxed italic">
                  "{current.content}"
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-[#262626]">
                  <div className="flex items-center gap-4">
                    <img
                      src={current.avatar}
                      alt={current.name}
                      className="w-12 h-12 rounded-full object-cover border border-[#1c69d4]"
                    />
                    <div>
                      <h4 className="text-base font-bold font-display text-white flex items-center gap-1.5 uppercase">
                        <span>{current.name}</span>
                        <FaCheckCircle className="text-[#1c69d4] text-xs" />
                      </h4>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#7e7e7e]">{current.role}</p>
                    </div>
                  </div>

                  <div className="hidden sm:block text-right">
                    <span className="text-[10px] text-[#7e7e7e] uppercase font-bold tracking-wider block">RENTED MODEL</span>
                    <span className="text-xs font-bold text-[#1c69d4] uppercase">{current.carBooked}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls: Circular Icon Buttons */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex items-center gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 transition-all ${
                    currentIndex === idx ? 'w-8 bg-white' : 'w-2 bg-[#3c3c3c]'
                  }`}
                  aria-label={`Review ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-[#3c3c3c] text-white flex items-center justify-center hover:border-white transition-all"
                aria-label="Previous"
              >
                <FaChevronLeft className="text-xs" />
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-[#3c3c3c] text-white flex items-center justify-center hover:border-white transition-all"
                aria-label="Next"
              >
                <FaChevronRight className="text-xs" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
