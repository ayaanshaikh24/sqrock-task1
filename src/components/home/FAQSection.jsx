import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaQuestionCircle } from 'react-icons/fa';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'What are the age requirements for renting a supercar?',
      a: 'Primary drivers must be at least 21 years old for standard luxury sedans and 25 years old for high-horsepower supercars (e.g. GT3 RS, Huracán EVO, F8 Tributo) with a valid driver’s license.'
    },
    {
      q: 'Is full insurance coverage included in the daily rental rate?',
      a: 'Yes! All LuxRide reservations include comprehensive liability insurance. Optional premium zero-deductible coverage can be added during online checkout.'
    },
    {
      q: 'Do you offer doorstep delivery to airports or private residences?',
      a: 'Absolutely. We offer white-glove doorstep vehicle delivery directly to your hotel, private residence, or airport arrival terminal across all our operating cities.'
    },
    {
      q: 'What documentation is required to book a car?',
      a: 'You will need a valid driver’s license (or International Driving Permit for overseas guests), passport/ID verification, and a credit card under your name.'
    },
    {
      q: 'What is the daily mileage limit?',
      a: 'Our standard daily rental includes 150 free miles per day. Additional mileage packages or unlimited mileage options can be selected on the booking page.'
    },
    {
      q: 'Can I request a professional chauffeur instead of driving myself?',
      a: 'Yes! We offer professional uniformed chauffeurs for our executive sedans and luxury SUVs (Rolls-Royce Ghost, Maybach S 680, Range Rover SV).'
    }
  ];

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-b border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#7C4DFF] px-3.5 py-1.5 rounded-full bg-[#7C4DFF]/10 border border-[#7C4DFF]/30">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Got Questions? <span className="text-gradient">We Have Answers.</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Everything you need to know before stepping behind the wheel.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="glass-card rounded-2xl border border-white/10 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-base text-white hover:text-[#00E5FF] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <FaQuestionCircle className="text-[#00E5FF] shrink-0 text-lg" />
                    <span>{faq.q}</span>
                  </span>
                  <FaChevronDown
                    className={`text-sm text-gray-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-[#00E5FF]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6 text-sm text-gray-300 leading-relaxed border-t border-white/5 pt-4"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
