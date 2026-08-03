import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCar, FaHome, FaTachometerAlt } from 'react-icons/fa';

export default function NotFoundPage() {
  useEffect(() => {
    document.title = '404 Page Not Found | LuxRide';
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-panel p-10 sm:p-16 rounded-3xl border border-white/10 text-center space-y-6 max-w-xl w-full shadow-2xl relative overflow-hidden"
      >
        <div className="w-24 h-24 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center mx-auto text-[#00E5FF] text-4xl shadow-glow-cyan">
          <FaTachometerAlt className="animate-pulse" />
        </div>

        <div className="space-y-2">
          <div className="text-6xl font-black text-gradient">404</div>
          <h1 className="text-2xl font-bold text-white">Off the Grid</h1>
          <p className="text-gray-400 text-sm leading-relaxed">
            The page or vehicle location you are looking for has been moved, re-routed, or taken on a track lap.
          </p>
        </div>

        <div className="pt-4">
          <Link
            to="/"
            className="btn-gradient px-8 py-3.5 rounded-xl font-extrabold text-sm text-black inline-flex items-center gap-2 shadow-lg shadow-[#00E5FF]/20"
          >
            <FaHome className="text-xs" />
            <span>Return to Supercar Garage</span>
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
