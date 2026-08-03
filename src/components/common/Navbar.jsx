import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaHeart, 
  FaHistory, 
  FaBars, 
  FaTimes, 
  FaBalanceScale,
  FaArrowRight
} from 'react-icons/fa';
import { useApp } from '../../context/AppContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { favorites, bookings, compareList } = useApp();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'EXOTIC FLEET', path: '/cars' },
    { name: 'ABOUT M', path: '/about' },
    { name: 'CONTACT', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-black transition-colors duration-200">
        {/* M Tricolor Top Signature Stripe (4px) */}
        <div className="m-stripe-divider" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 border-b border-[#262626]">
            
            {/* BMW M Brand Wordmark */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="flex items-center gap-1">
                {/* M Tricolor badge graphic */}
                <div className="w-1.5 h-6 bg-[#0066b1]" />
                <div className="w-1.5 h-6 bg-[#1c69d4]" />
                <div className="w-1.5 h-6 bg-[#e22718]" />
                <span className="font-extrabold text-2xl font-display tracking-tighter text-white ml-1">
                  M
                </span>
              </div>
              <div className="flex flex-col border-l border-[#3c3c3c] pl-3">
                <span className="font-black text-lg tracking-wider text-white font-display uppercase leading-none">
                  LUX<span className="text-white">RIDE</span>
                </span>
                <span className="text-[9px] uppercase tracking-[2px] text-[#bbbbbb] font-sans font-semibold mt-0.5">
                  MOTORSPORT FLEET
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xs font-bold uppercase tracking-[1.5px] transition-colors py-2 relative ${
                    isActive(link.path)
                      ? 'text-white'
                      : 'text-[#bbbbbb] hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              {compareList.length > 0 && (
                <button
                  onClick={() => navigate('/cars?compare=true')}
                  className="relative w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#3c3c3c] flex items-center justify-center text-[#bbbbbb] hover:text-white hover:border-white transition-all"
                  title="Compare Selected Cars"
                >
                  <FaBalanceScale className="text-xs" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#1c69d4] text-[9px] font-bold text-white flex items-center justify-center">
                    {compareList.length}
                  </span>
                </button>
              )}

              <Link
                to="/favorites"
                className="relative w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#3c3c3c] flex items-center justify-center text-[#bbbbbb] hover:text-white hover:border-white transition-all"
                title="Wishlist"
              >
                <FaHeart className={`text-xs ${favorites.length > 0 ? 'text-[#e22718]' : ''}`} />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#e22718] text-[9px] font-bold text-white flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>

              <Link
                to="/history"
                className="relative w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#3c3c3c] flex items-center justify-center text-[#bbbbbb] hover:text-white hover:border-white transition-all"
                title="Reservations"
              >
                <FaHistory className="text-xs" />
                {bookings.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#0066b1] text-[9px] font-bold text-white flex items-center justify-center">
                    {bookings.length}
                  </span>
                )}
              </Link>

              <Link to="/booking" className="btn-bmw">
                <span>BOOK VEHICLE</span>
                <FaArrowRight className="text-[10px]" />
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <div className="flex md:hidden items-center gap-3">
              <Link to="/favorites" className="p-2 text-[#bbbbbb] hover:text-white">
                <FaHeart className={`text-base ${favorites.length > 0 ? 'text-[#e22718]' : ''}`} />
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#3c3c3c] flex items-center justify-center text-white"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <FaTimes className="text-base" /> : <FaBars className="text-base" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[68px] left-0 right-0 z-30 bg-black border-b border-[#3c3c3c] md:hidden overflow-hidden"
          >
            <div className="m-stripe-divider" />
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-bold tracking-[1.5px] uppercase py-2.5 border-b border-[#262626] ${
                    isActive(link.path) ? 'text-white pl-2 border-l-2 border-l-white' : 'text-[#bbbbbb]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-4 flex flex-col gap-3">
                <Link to="/favorites" className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#bbbbbb] py-2">
                  <span>WISHLIST</span>
                  <span className="px-2 py-0.5 bg-[#e22718] text-white text-[10px]">{favorites.length}</span>
                </Link>
                <Link to="/history" className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#bbbbbb] py-2">
                  <span>RESERVATIONS</span>
                  <span className="px-2 py-0.5 bg-[#0066b1] text-white text-[10px]">{bookings.length}</span>
                </Link>
                <Link to="/booking" className="btn-bmw-filled text-center mt-2">
                  BOOK VEHICLE NOW
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
