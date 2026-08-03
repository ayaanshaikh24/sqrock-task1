import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaTachometerAlt } from 'react-icons/fa';

export default function NotFoundPage() {
  useEffect(() => {
    document.title = '404 Off The Grid | BMW M LUXRIDE';
  }, []);

  return (
    <main className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-[#1a1a1a] p-10 sm:p-16 border border-[#3c3c3c] text-center space-y-6 max-w-xl w-full shadow-2xl relative overflow-hidden">
        
        {/* M Tricolor Top Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0066b1] via-[#1c69d4] to-[#e22718]" />

        <div className="w-20 h-20 bg-black border border-[#3c3c3c] mx-auto flex items-center justify-center text-[#1c69d4] text-3xl">
          <FaTachometerAlt />
        </div>

        <div className="space-y-2">
          <div className="text-6xl font-extrabold font-display text-white">404</div>
          <h1 className="text-2xl font-bold font-display uppercase tracking-tight text-white">OFF THE GRID</h1>
          <p className="text-xs font-light text-[#bbbbbb] leading-relaxed">
            The route or vehicle specification you are looking for has been moved, re-routed, or taken on a track lap.
          </p>
        </div>

        <div className="pt-4">
          <Link to="/" className="btn-bmw-filled text-xs">
            <FaHome className="text-xs" />
            <span>RETURN TO GARAGE</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
