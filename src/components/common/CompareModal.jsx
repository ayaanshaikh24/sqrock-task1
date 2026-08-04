import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaTrash } from 'react-icons/fa';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';

export default function CompareModal({ isOpen, onClose }) {
  const { compareList, cars, toggleCompare, clearCompare } = useApp();
  const navigate = useNavigate();

  if (!isOpen || compareList.length === 0) return null;

  const selectedCars = cars.filter(c => compareList.includes(c.id));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
        <div className="relative w-full max-w-5xl bg-black border border-[#3c3c3c] rounded-none p-6 shadow-2xl overflow-hidden">
          
          {/* M Tricolor Top Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0066b1] via-[#1c69d4] to-[#e22718]" />

          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#262626]">
            <div>
              <h2 className="text-2xl font-extrabold font-display uppercase tracking-tight text-white">VEHICLE SPECIFICATION COMPARISON</h2>
              <p className="text-xs text-[#bbbbbb] font-light">Comparing {selectedCars.length} selected high-performance models side-by-side</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={clearCompare}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#e22718]/10 border border-[#e22718]/40 text-[#e22718] text-xs font-bold uppercase tracking-wider"
              >
                <FaTrash className="text-xs" /> CLEAR ALL
              </button>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-[#1a1a1a] border border-[#3c3c3c] text-white flex items-center justify-center hover:border-white"
              >
                <FaTimes className="text-xs" />
              </button>
            </div>
          </div>

          {/* Comparison Spec Cells Table */}
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr>
                  <th className="p-3 text-[#7e7e7e] font-bold uppercase tracking-[1.5px] w-1/4">SPECIFICATION</th>
                  {selectedCars.map(car => (
                    <th key={car.id} className="p-3 text-center min-w-[200px]">
                      <div className="relative group bg-[#1a1a1a] p-3 border border-[#3c3c3c]">
                        <img
                          src={car.image}
                          alt={car.model}
                          className="w-full h-28 object-cover border border-[#262626] mb-2"
                        />
                        <button
                          onClick={() => toggleCompare(car.id)}
                          className="absolute top-2 right-2 p-1 bg-black text-[#7e7e7e] hover:text-white"
                        >
                          <FaTimes />
                        </button>
                        <div className="font-extrabold text-sm font-display uppercase text-white">{car.brand} {car.model}</div>
                        <div className="text-lg font-black font-display text-white mt-1">₹{car.pricePerDay?.toLocaleString('en-IN')} <span className="text-[10px] text-[#7e7e7e]">/DAY</span></div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#262626]">
                <tr className="bg-[#0d0d0d]">
                  <td className="p-3 font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">HORSEPOWER</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center font-extrabold font-display text-base text-white">
                      {car.horsepower} HP
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">0 - 60 MPH</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center font-extrabold font-display text-base text-[#1c69d4]">
                      {car.acceleration}
                    </td>
                  ))}
                </tr>
                <tr className="bg-[#0d0d0d]">
                  <td className="p-3 font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">TOP SPEED</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center font-extrabold font-display text-base text-white">
                      {car.topSpeed} KM/H
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">ENGINE / POWERTRAIN</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center text-[#bbbbbb] font-light">
                      {car.engine}
                    </td>
                  ))}
                </tr>
                <tr className="bg-[#0d0d0d]">
                  <td className="p-3 font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">TRANSMISSION</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center text-[#bbbbbb] font-light">
                      {car.transmission}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">FUEL TYPE</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center text-[#bbbbbb] font-light">
                      {car.fuel}
                    </td>
                  ))}
                </tr>
                <tr className="bg-[#0d0d0d]">
                  <td className="p-3 font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">SEATING CAPACITY</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center text-[#bbbbbb] font-light">
                      {car.seats} PASSENGERS
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">ACTION</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center">
                      <button
                        onClick={() => {
                          onClose();
                          navigate(`/booking?carId=${car.id}`);
                        }}
                        className="w-full btn-bmw-filled py-2 text-[11px]"
                      >
                        RESERVE MODEL
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </AnimatePresence>
  );
}
