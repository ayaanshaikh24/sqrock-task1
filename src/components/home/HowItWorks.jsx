import React from 'react';
import { FaCar, FaCalendarCheck, FaKey } from 'react-icons/fa';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      icon: FaCar,
      title: 'SELECT MODEL',
      desc: 'Browse our catalog of 20+ exotic hypercars, filter by horsepower or powertrain, and lock in your model.'
    },
    {
      num: '02',
      icon: FaCalendarCheck,
      title: 'BOOK & VERIFY',
      desc: 'Select pickup & return dates, customize zero-deductible insurance add-ons, and confirm instantly.'
    },
    {
      num: '03',
      icon: FaKey,
      title: 'TAKEOVER & DRIVE',
      desc: 'Receive doorstep key handoff or meet your VIP chauffeur at the airport arrival hangar.'
    }
  ];

  return (
    <section className="py-24 bg-black border-b border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="m-stripe-badge mx-auto" />
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight uppercase">
            SIMPLE 3-STEP <span className="text-[#1c69d4]">PROCESS</span>
          </h2>
          <p className="text-[#bbbbbb] text-sm sm:text-base font-light">
            From digital reservation to cockpit takeover in less than 3 effortless steps.
          </p>
        </div>

        {/* 3 Step Workflow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-[#1a1a1a] p-8 border border-[#3c3c3c] hover:border-white transition-colors duration-200 relative text-left space-y-4"
            >
              {/* Step Badge */}
              <div className="px-3 py-1 bg-[#1c69d4] text-white font-extrabold text-[10px] uppercase tracking-[1.5px] inline-block">
                STEP {step.num}
              </div>

              <div className="w-12 h-12 bg-black border border-[#3c3c3c] flex items-center justify-center text-white text-xl">
                <step.icon />
              </div>

              <h3 className="text-2xl font-bold font-display text-white uppercase">{step.title}</h3>
              <p className="text-[#bbbbbb] text-xs font-light leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
