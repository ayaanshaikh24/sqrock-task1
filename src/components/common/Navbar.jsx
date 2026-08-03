import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaCar, 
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
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Cars', path: '/cars' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'glass-nav py-3.5 shadow-2xl shadow-black/50' 
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00E5FF] to-[#7C4DFF] p-0.5 shadow-glow-cyan transition-transform duration-300 group-hover:scale-105">
                <div className="w-full h-full bg-[#050505] rounded-[10px] flex items-center justify-center">
                  <FaCar className="text-[#00E5FF] text-lg group-hover:rotate-12 transition-transform duration-300" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-2xl tracking-wider text-white font-sans">
                  LUX<span className="text-[#00E5FF]">RIDE</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-gray-400 font-semibold -mt-1">
                  EXOTIC FLEET
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-sm font-semibold tracking-wide transition-colors duration-200 py-1 ${
                    isActive(link.path)
                      ? 'text-[#00E5FF]'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00E5FF] to-[#7C4DFF] rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Desktop Action Icons & CTA */}
            <div className="hidden md:flex items-center gap-4">
              {/* Compare Quick Button */}
              {compareList.length > 0 && (
                <button
                  onClick={() => navigate('/cars?compare=true')}
                  className="relative p-2.5 rounded-xl glass-card text-gray-300 hover:text-[#00E5FF] transition-all hover:border-[#00E5FF]/40"
                  title="Compare Selected Cars"
                >
                  <FaBalanceScale className="text-base" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#7C4DFF] text-[10px] font-bold text-white flex items-center justify-center">
                    {compareList.length}
                  </span>
                </button>
              )}

              {/* Favorites Link */}
              <Link
                to="/favorites"
                className="relative p-2.5 rounded-xl glass-card text-gray-300 hover:text-[#00E5FF] transition-all hover:border-[#00E5FF]/40"
                title="Your Wishlist"
              >
                <FaHeart className={`text-base ${favorites.length > 0 ? 'text-rose-500' : ''}`} />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#00E5FF] text-[10px] font-bold text-black flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>

              {/* Booking History Link */}
              <Link
                to="/history"
                className="relative p-2.5 rounded-xl glass-card text-gray-300 hover:text-[#00E5FF] transition-all hover:border-[#00E5FF]/40"
                title="Booking History"
              >
                <FaHistory className="text-base" />
                {bookings.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#7C4DFF] text-[10px] font-bold text-white flex items-center justify-center">
                    {bookings.length}
                  </span>
                )}
              </Link>

              {/* Primary Book Now CTA */}
              <Link
                to="/booking"
                className="btn-gradient px-5 py-2.5 rounded-xl text-sm font-bold text-black flex items-center gap-2 tracking-wide"
              >
                <span>Book Now</span>
                <FaArrowRight className="text-xs" />
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex md:hidden items-center gap-3">
              <Link
                to="/favorites"
                className="relative p-2 text-gray-300 hover:text-white"
              >
                <FaHeart className={`text-lg ${favorites.length > 0 ? 'text-rose-500' : ''}`} />
                {favorites.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#00E5FF] text-[9px] font-bold text-black flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 rounded-xl glass-card text-gray-200 hover:text-white focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <FaTimes className="text-xl text-[#00E5FF]" /> : <FaBars className="text-xl" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed top-[70px] left-0 right-0 z-30 glass-nav border-b border-white/10 md:hidden overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-base font-semibold py-2 px-3 rounded-lg transition-colors ${
                    isActive(link.path)
                      ? 'bg-[#00E5FF]/10 text-[#00E5FF] border-l-2 border-[#00E5FF]'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <Link
                  to="/favorites"
                  className="flex items-center justify-between text-gray-300 hover:text-white py-2 px-3"
                >
                  <span className="flex items-center gap-2">
                    <FaHeart className="text-rose-500" /> Favorites / Wishlist
                  </span>
                  <span className="px-2 py-0.5 text-xs rounded-full bg-[#00E5FF]/20 text-[#00E5FF] font-bold">
                    {favorites.length}
                  </span>
                </Link>

                <Link
                  to="/history"
                  className="flex items-center justify-between text-gray-300 hover:text-white py-2 px-3"
                >
                  <span className="flex items-center gap-2">
                    <FaHistory className="text-[#7C4DFF]" /> My Bookings
                  </span>
                  <span className="px-2 py-0.5 text-xs rounded-full bg-[#7C4DFF]/20 text-[#7C4DFF] font-bold">
                    {bookings.length}
                  </span>
                </Link>

                <Link
                  to="/booking"
                  className="btn-gradient text-center py-3 rounded-xl font-bold text-black shadow-lg shadow-[#00E5FF]/20 mt-2"
                >
                  Book Your Hypercar
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
