import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaCar, 
  FaPaperPlane, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaInstagram, 
  FaTwitter, 
  FaLinkedin, 
  FaYoutube,
  FaShieldAlt,
  FaArrowUp
} from 'react-icons/fa';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#080808] border-t border-white/10 pt-16 pb-8 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00E5FF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#7C4DFF]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00E5FF] to-[#7C4DFF] p-0.5 shadow-glow-cyan">
                <div className="w-full h-full bg-[#050505] rounded-[10px] flex items-center justify-center">
                  <FaCar className="text-[#00E5FF] text-lg" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-2xl tracking-wider text-white">
                  LUX<span className="text-[#00E5FF]">RIDE</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-gray-400 font-semibold -mt-1">
                  EXOTIC FLEET
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              The premiere global destination for luxury, supercar, and executive car rentals. Experience white-glove delivery, zero security hassle, and instant booking performance.
            </p>

            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: FaInstagram, label: 'Instagram', href: '#' },
                { icon: FaTwitter, label: 'Twitter', href: '#' },
                { icon: FaLinkedin, label: 'LinkedIn', href: '#' },
                { icon: FaYoutube, label: 'YouTube', href: '#' },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-gray-400 hover:text-[#00E5FF] hover:border-[#00E5FF]/40 transition-all hover:-translate-y-1"
                >
                  <social.icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:text-[#00E5FF] transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/cars" className="hover:text-[#00E5FF] transition-colors">Exotic Fleet</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#00E5FF] transition-colors">About LuxRide</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#00E5FF] transition-colors">Contact Concierge</Link>
              </li>
              <li>
                <Link to="/history" className="hover:text-[#00E5FF] transition-colors">My Reservations</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Categories</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/cars?category=Sports" className="hover:text-[#00E5FF] transition-colors">Supercars & Track</Link>
              </li>
              <li>
                <Link to="/cars?category=Electric" className="hover:text-[#00E5FF] transition-colors">Electric Hypercars</Link>
              </li>
              <li>
                <Link to="/cars?category=SUV" className="hover:text-[#00E5FF] transition-colors">Luxury SUVs</Link>
              </li>
              <li>
                <Link to="/cars?category=Convertible" className="hover:text-[#00E5FF] transition-colors">Open-Top Convertible</Link>
              </li>
              <li>
                <Link to="/cars?category=Luxury" className="hover:text-[#00E5FF] transition-colors">Chauffeur Sedans</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">VIP Club</h4>
            <p className="text-xs text-gray-400">
              Subscribe to get exclusive access to newly added hypercars and limited seasonal rates.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-[#111111] border border-white/10 rounded-xl py-2.5 px-3.5 pr-10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#00E5FF] transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg bg-[#00E5FF] text-black font-bold text-xs flex items-center justify-center hover:bg-cyan-300 transition-colors"
                >
                  <FaPaperPlane />
                </button>
              </div>
            </form>

            <div className="pt-2 space-y-1.5 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <FaPhoneAlt className="text-[#00E5FF]" /> <span>+1 (800) 555-LUXURY</span>
              </div>
              <div className="flex items-center gap-2">
                <FaEnvelope className="text-[#7C4DFF]" /> <span>vip@luxride.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <FaShieldAlt className="text-[#00E5FF]" />
            <span>© {new Date().getFullYear()} LuxRide International Inc. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Rental Agreement</a>
            
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl glass-card text-gray-300 hover:text-[#00E5FF] transition-all"
              title="Back to Top"
            >
              <FaArrowUp />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
