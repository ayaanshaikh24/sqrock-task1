import React, { useEffect } from 'react';
import { FaGem, FaTrophy, FaRocket, FaGlobe, FaShieldAlt } from 'react-icons/fa';

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About M Motorsport | LuxRide';
    window.scrollTo(0, 0);
  }, []);

  const timeline = [
    { year: '2018', title: 'FOUNDING IN BEVERLY HILLS', desc: 'Started with a modest private garage of 5 flagship supercars (Porsche 911 & Lamborghini Huracán).' },
    { year: '2021', title: 'GLOBAL FLEET EXPANSION', desc: 'Expanded across Miami, Dubai, and London, acquiring rare V12 hypercars and electric gran turismos.' },
    { year: '2024', title: 'WHITE-GLOVE VIP SERVICE', desc: 'Introduced 100% digital keyless authorization and doorstep private hangar delivery.' },
    { year: '2026', title: 'NEXT-GEN LUXURY MOBILITY', desc: 'Surpassed 20,000+ satisfied renters with a 500+ car global fleet footprint.' }
  ];

  const team = [
    {
      name: 'SEBASTIAN STERLING',
      role: 'FOUNDER & CEO',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      bio: 'Former motorsport driver and car collector with 15+ years in automotive engineering.'
    },
    {
      name: 'VICTORIA CHEN',
      role: 'CHIEF OPERATING OFFICER',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      bio: 'Pioneered white-glove concierge logistics and international VIP fleet operations.'
    },
    {
      name: 'JULIAN THORNE',
      role: 'HEAD OF FLEET OPERATIONS',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      bio: 'Master technician certified by Porsche Motorsport and Ferrari Maranello.'
    }
  ];

  return (
    <main className="min-h-screen bg-black pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="m-stripe-badge mx-auto" />
          <h1 className="text-4xl sm:text-6xl font-extrabold font-display text-white tracking-tight uppercase">
            AUTOMOTIVE PASSION & <span className="text-[#1c69d4]">PRECISION</span>
          </h1>
          <p className="text-[#bbbbbb] text-sm sm:text-base font-light leading-relaxed">
            LuxRide was created for drivers who demand more than just transportation. We bridge the gap between world-class supercar engineering and effortless luxury rental accessibility.
          </p>
        </div>

        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold font-display uppercase text-white">OUR HERITAGE & CRAFTSMANSHIP</h2>
            <p className="text-[#bbbbbb] text-xs font-light leading-relaxed">
              Founded in 2018 in Beverly Hills, LuxRide established a new benchmark for exotic car rentals. We eliminated non-transparent security deposits, excessive paperwork, and model substitution games.
            </p>
            <p className="text-[#bbbbbb] text-xs font-light leading-relaxed">
              When you reserve a Porsche 911 GT3 RS or Ferrari F8 Tributo with LuxRide, you are guaranteed that exact vehicle, pristine, ceramic coated, and prepped to factory performance standards.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="spec-cell">
                <div className="text-3xl font-black font-display text-white">500+</div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#7e7e7e]">PRISTINE FLEET CARS</div>
              </div>
              <div className="spec-cell">
                <div className="text-3xl font-black font-display text-[#1c69d4]">100%</div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#7e7e7e]">MODEL MATCH GUARANTEE</div>
              </div>
            </div>
          </div>

          <div className="relative border border-[#3c3c3c] h-[400px] bg-black">
            <img
              src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80"
              alt="LuxRide Fleet Garage"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold font-display uppercase text-white">MILESTONES & TIMELINE</h2>
            <p className="text-xs text-[#7e7e7e] font-light mt-1">The journey to becoming the world's premiere exotic car rental brand</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {timeline.map((item, idx) => (
              <div key={idx} className="bg-[#1a1a1a] p-6 border border-[#3c3c3c] space-y-3">
                <span className="text-2xl font-black font-display text-[#1c69d4] block">{item.year}</span>
                <h3 className="text-sm font-bold font-display uppercase text-white">{item.title}</h3>
                <p className="text-xs font-light text-[#bbbbbb] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold font-display uppercase text-white">EXECUTIVE LEADERSHIP</h2>
            <p className="text-xs text-[#7e7e7e] font-light mt-1">Driven by industry veterans passionate about performance</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="bg-[#1a1a1a] p-6 border border-[#3c3c3c] space-y-4 text-center group hover:border-white transition-colors duration-200">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto border border-[#1c69d4]"
                />
                <div>
                  <h3 className="text-lg font-bold font-display uppercase text-white">{member.name}</h3>
                  <p className="text-[10px] font-bold text-[#1c69d4] uppercase tracking-[1.5px]">{member.role}</p>
                </div>
                <p className="text-xs font-light text-[#bbbbbb] leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
