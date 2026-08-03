import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaQuestionCircle } from 'react-icons/fa';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'WHAT ARE THE AGE REQUIREMENTS FOR HIGH-HORSEPOWER M MODELS?',
      a: 'Primary drivers must be at least 21 years old for standard luxury sedans and 25 years old for high-horsepower supercars (e.g. 911 GT3 RS, Huracán EVO, F8 Tributo) with a valid driver’s license.'
    },
    {
      q: 'IS COMPREHENSIVE INSURANCE COVERAGE INCLUDED IN THE DAILY RATE?',
      a: 'Yes! All LuxRide reservations include comprehensive liability insurance. Optional zero-deductible full coverage can be added during online checkout.'
    },
    {
      q: 'DO YOU OFFER DOORSTEP DELIVERY TO AIRPORTS OR PRIVATE HANGARS?',
      a: 'Absolutely. We offer white-glove doorstep vehicle delivery directly to your hotel suite, private residence, or airport arrival hangar.'
    },
    {
      q: 'WHAT DOCUMENTATION IS REQUIRED FOR VEHICLE RESERVATION?',
      a: 'You will need a valid driver’s license (or International Driving Permit for overseas guests), passport/ID verification, and a credit card under your name.'
    },
    {
      q: 'WHAT IS THE INCLUDED DAILY MILEAGE LIMIT?',
      a: 'Our standard daily rental includes 150 free miles per day. Additional mileage packages or unlimited mileage options can be selected on the booking page.'
    },
    {
      q: 'CAN I REQUEST A PROFESSIONAL CHAUFFEUR INSTEAD OF DRIVING MYSELF?',
      a: 'Yes! We offer professional uniformed chauffeurs for our executive sedans and luxury SUVs (Rolls-Royce Ghost, Maybach S 680, Range Rover SV).'
    }
  ];

  return (
    <section className="py-24 bg-black border-b border-[#262626]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="m-stripe-badge mx-auto" />
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight uppercase">
            FREQUENTLY ASKED <span className="text-[#1c69d4]">QUESTIONS</span>
          </h2>
          <p className="text-[#bbbbbb] text-sm sm:text-base font-light">
            Everything you need to know prior to takeover.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#1a1a1a] border border-[#3c3c3c] overflow-hidden transition-colors duration-200"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold font-display text-base text-white hover:text-[#1c69d4] transition-colors uppercase tracking-tight"
                >
                  <span className="flex items-center gap-3">
                    <FaQuestionCircle className="text-[#1c69d4] shrink-0 text-sm" />
                    <span>{faq.q}</span>
                  </span>
                  <FaChevronDown
                    className={`text-xs text-[#7e7e7e] transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-white' : ''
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
                      className="px-6 pb-6 text-xs text-[#bbbbbb] font-light leading-relaxed border-t border-[#262626] pt-4"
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
